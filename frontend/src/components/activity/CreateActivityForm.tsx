import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Clock, RotateCcw } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { PRESET_ICONS, IconMap, ACTIVITY_DEFAULT_ICONS } from "~/utils/icons";

import { Button } from "~/components/ui/button";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "~/components/ui/select";
import { Checkbox } from "~/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "~/components/ui/popover";
import { cn } from "~/lib/utils";

import { Switch } from "~/components/ui/switch";
import {
    useCreateActivityMutation,
    useGetActivityQuery,
    useUpdateActivityMutation,
} from "~/store/api/activityApi";
import { useGenerateTimetableMutation } from "~/store/api/timetableApi";
// import { useToast } from "~/store/hooks"; // We'll implement a simple toast hook later or use alert for now if missing

// Enums matching backend
const activityTypes = [
    "Classes",
    "Studying",
    "Coding",
    "Gaming",
    "Exercise",
    "Shower",
    "GettingReady",
    "Movies",
    "Custom",
] as const;

const daysOfWeek = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
] as const;

const PRESET_COLORS = [
    "#F87171", // Red
    "#FB923C", // Orange
    "#FACC15", // Yellow
    "#4ADE80", // Green
    "#2DD4BF", // Teal
    "#38BDF8", // Sky
    "#818CF8", // Indigo
    "#A78BFA", // Violet
    "#F472B6", // Pink
    "#94A3B8", // Slate
];

// Schema
const formSchema = z
    .object({
        name: z.string().min(1, "Name is required").max(100),
        activityType: z.enum(activityTypes),
        energyRequired: z.enum(["High", "Medium", "Low"]),
        isFixed: z.boolean(),
        repeatDays: z.array(z.string()).refine((value) => value.length > 0, {
            message: "Select at least one day.",
        }),
        color: z.string().optional(),
        icon: z.string().optional(),
        // For Fixed Activities
        fixedSchedules: z
            .array(
                z.object({
                    dayOfWeek: z.string(),
                    startTime: z
                        .string()
                        .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "HH:mm format"),
                    endTime: z
                        .string()
                        .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "HH:mm format"),
                }),
            )
            .optional(),
        // For Flexible Activities
        flexibleConfig: z
            .object({
                priority: z.enum(["High", "Medium", "Low"]),
                minimumDuration: z.coerce.number().min(15).max(480),
            })
            .optional(),
    })
    .superRefine((data, ctx) => {
        if (data.isFixed) {
            if (!data.fixedSchedules || data.fixedSchedules.length === 0) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: "Schedule is required for fixed activities",
                    path: ["fixedSchedules"],
                });
            } else {
                // Validate time ranges
                data.fixedSchedules.forEach((schedule, index) => {
                    if (schedule.startTime >= schedule.endTime) {
                        ctx.addIssue({
                            code: z.ZodIssueCode.custom,
                            message: "End time must be after start time",
                            path: ["fixedSchedules", index, "endTime"],
                        });
                    }
                });
            }
        } else {
            // Flexible
            if (!data.flexibleConfig) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: "Flexible configuration is required",
                    path: ["flexibleConfig"],
                });
            }
        }
    });

type FormValues = z.infer<typeof formSchema>;

const defaultValues: Partial<FormValues> = {
    name: "",
    activityType: "Studying",
    energyRequired: "Medium",
    isFixed: false,
    repeatDays: [],
    fixedSchedules: [],
    color: PRESET_COLORS[Math.floor(Math.random() * PRESET_COLORS.length)],
    icon: "Book",
    flexibleConfig: {
        priority: "Medium",
        minimumDuration: 60,
    },
};

export function CreateActivityForm() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const editId = searchParams.get("editId");
    const isEdit = Boolean(editId);

    const { data: activityData, isLoading: loadingActivity } = useGetActivityQuery(
        editId || "",
        { skip: !editId },
    );

    const [createActivity, { isLoading }] = useCreateActivityMutation();
    const [updateActivity, { isLoading: isUpdating }] = useUpdateActivityMutation();
    const [generateTimetable] = useGenerateTimetableMutation();

    const form = useForm<FormValues>({
        // @ts-ignore
        resolver: zodResolver(formSchema),
        defaultValues,
        mode: "onChange",
    });

    const isFixed = form.watch("isFixed");
    const repeatDays = form.watch("repeatDays");
    const activityType = form.watch("activityType");

    useEffect(() => {
        if (!isEdit || !activityData?.activity) return;
        const a = activityData.activity;
        const mapped: FormValues = {
            name: a.name,
            activityType: a.activityType as any,
            energyRequired: a.energyRequired as any,
            isFixed: a.isFixed,
            repeatDays: a.repeatDays as any,
            color: a.color || defaultValues.color,
            icon: a.icon || defaultValues.icon,
            fixedSchedules: a.isFixed
                ? a.fixedSchedules?.map((s) => ({
                      dayOfWeek: s.dayOfWeek as any,
                      startTime: s.startTime,
                      endTime: s.endTime,
                  })) || []
                : [],
            flexibleConfig: !a.isFixed
                ? a.flexibleConfig
                    ? {
                          priority: a.flexibleConfig.priority as any,
                          minimumDuration: a.flexibleConfig.minimumDuration,
                      }
                    : {
                          priority: "Medium",
                          minimumDuration: 60,
                      }
                : undefined,
        };

        form.reset(mapped);
    }, [isEdit, activityData, form]);

    // Auto-select icon on type change
    useEffect(() => {
        const defaultIcon = ACTIVITY_DEFAULT_ICONS[activityType];
        if (defaultIcon) {
            form.setValue("icon", defaultIcon);
        }
    }, [activityType, form]);

    // Handle updating fixed schedules when days change
    useEffect(() => {
        if (!isFixed) return;

        const currentSchedules = form.getValues("fixedSchedules") || [];
        const newSchedules = repeatDays.map((day) => {
            const existing = currentSchedules.find((s) => s.dayOfWeek === day);
            return existing || { dayOfWeek: day, startTime: "09:00", endTime: "10:00" };
        });

        // Only update if length or days changed to avoid infinite loops or losing time data
        // For simplicity, we just sync them up here. A better approach might be more granular.
        form.setValue("fixedSchedules", newSchedules);
    }, [repeatDays, isFixed, form]);

    async function onSubmit(data: FormValues) {
        try {
        const payload = {
            ...data,
            activityType: data.activityType as any,
            repeatDays: data.repeatDays as any,
            energyRequired: data.energyRequired as any,
            color: data.color,
            icon: data.icon,
            fixedSchedules: data.isFixed
                ? data.fixedSchedules?.map((s) => ({
                      ...s,
                      dayOfWeek: s.dayOfWeek as any,
                  }))
                : undefined,
            flexibleConfig: !data.isFixed
                ? {
                      ...data.flexibleConfig!,
                      priority: data.flexibleConfig!.priority as any,
                  }
                : undefined,
        };

        if (isEdit && editId) {
            await updateActivity({ id: editId, data: payload }).unwrap();
        } else {
            await createActivity(payload).unwrap();
        }

            try {
                // Auto-regenerate timetable
                await generateTimetable().unwrap();
            } catch (genError) {
                console.error("Failed to auto-regenerate timetable:", genError);
                // We don't block navigation on generation failure, but maybe alert user?
            }

            navigate("/dashboard");
        } catch (error) {
            console.error("Failed to create activity", error);
            // In a real app, use useToast here
            alert("Failed to create activity: " + JSON.stringify(error));
        }
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit as any)} className="space-y-8">
                {/* Basic Info Section */}
                <div className="space-y-4">
                    <h3 className="text-lg font-medium">Basic Information</h3>
                    <FormField
                        control={form.control as any}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Activity Name</FormLabel>
                                <FormControl>
                                    <Input
                                        placeholder="e.g. Data Analysis Class"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* Row 1: Type and Icon */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                            control={form.control as any}
                            name="activityType"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Type</FormLabel>
                                    <Select
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                    >
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select type" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {activityTypes.map((type) => (
                                                <SelectItem key={type} value={type}>
                                                    {type}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control as any}
                            name="icon"
                            render={({ field }) => {
                                const SelectedIcon = field.value
                                    ? IconMap[field.value]
                                    : null;
                                return (
                                    <FormItem className="flex flex-col">
                                        <FormLabel>Icon</FormLabel>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <FormControl>
                                                    <Button
                                                        variant="outline"
                                                        role="combobox"
                                                        className={cn(
                                                            "w-full justify-between pl-3 font-normal",
                                                            !field.value &&
                                                                "text-muted-foreground",
                                                        )}
                                                    >
                                                        {field.value ? (
                                                            <div className="flex items-center gap-2">
                                                                {SelectedIcon && (
                                                                    <SelectedIcon className="h-4 w-4" />
                                                                )}
                                                                {field.value}
                                                            </div>
                                                        ) : (
                                                            "Select icon"
                                                        )}
                                                    </Button>
                                                </FormControl>
                                            </PopoverTrigger>
                                            <PopoverContent
                                                className="w-[340px] p-2"
                                                align="start"
                                            >
                                                <div className="grid grid-cols-5 gap-2 max-h-[200px] overflow-y-auto custom-scrollbar">
                                                    {PRESET_ICONS.map((iconName) => {
                                                        const Icon = IconMap[iconName];
                                                        const isSelected =
                                                            field.value === iconName;
                                                        return (
                                                            <div
                                                                key={iconName}
                                                                className={cn(
                                                                    "flex flex-col items-center justify-center gap-1 p-2 rounded-md cursor-pointer transition-colors hover:bg-accent hover:text-accent-foreground",
                                                                    isSelected &&
                                                                        "bg-primary text-primary-foreground hover:bg-primary/90",
                                                                )}
                                                                onClick={() =>
                                                                    field.onChange(
                                                                        iconName,
                                                                    )
                                                                }
                                                                title={iconName}
                                                            >
                                                                <Icon className="h-5 w-5" />
                                                                <span className="text-[10px] truncate w-full text-center">
                                                                    {iconName}
                                                                </span>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </PopoverContent>
                                        </Popover>
                                        <FormMessage />
                                    </FormItem>
                                );
                            }}
                        />
                    </div>

                    {/* Row 2: Energy and Color */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                            control={form.control as any}
                            name="energyRequired"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Energy Level</FormLabel>
                                    <Select
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                    >
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select energy" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="High">High</SelectItem>
                                            <SelectItem value="Medium">Medium</SelectItem>
                                            <SelectItem value="Low">Low</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control as any}
                            name="color"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Color Code</FormLabel>
                                    <FormControl>
                                        <div className="flex flex-wrap gap-2 mt-2 h-10 items-center">
                                            {PRESET_COLORS.map((color) => (
                                                <div
                                                    key={color}
                                                    className={`w-6 h-6 rounded-full cursor-pointer transition-all ${
                                                        field.value === color
                                                            ? "ring-2 ring-offset-2 ring-black scale-110"
                                                            : "hover:scale-105"
                                                    }`}
                                                    style={{ backgroundColor: color }}
                                                    onClick={() => field.onChange(color)}
                                                    title={color}
                                                />
                                            ))}
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </div>

                {/* Schedule Type Section */}
                <div className="space-y-4 border-t pt-4">
                    <FormField
                        control={form.control as any}
                        name="isFixed"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4 shadow-sm">
                                <div className="space-y-0.5">
                                    <FormLabel className="text-base">
                                        Fixed Schedule?
                                    </FormLabel>
                                    <FormDescription>
                                        Enable this if the activity happens at specific
                                        times (e.g., classes). Disable for flexible
                                        activities (e.g., studying, gym).
                                    </FormDescription>
                                </div>
                                <FormControl>
                                    <Switch
                                        checked={field.value}
                                        onCheckedChange={field.onChange}
                                    />
                                </FormControl>
                            </FormItem>
                        )}
                    />
                </div>

                {/* Days Section */}
                <div className="space-y-4">
                    <h3 className="text-base font-medium">Days of Week</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {daysOfWeek.map((day) => (
                            <FormField
                                key={day}
                                control={form.control as any}
                                name="repeatDays"
                                render={({ field }) => {
                                    return (
                                        <FormItem
                                            key={day}
                                            className="flex flex-row items-start space-x-3 space-y-0"
                                        >
                                            <FormControl>
                                                <Checkbox
                                                    checked={field.value?.includes(day)}
                                                    onCheckedChange={(checked) => {
                                                        return checked
                                                            ? field.onChange([
                                                                  ...field.value,
                                                                  day,
                                                              ])
                                                            : field.onChange(
                                                                  field.value?.filter(
                                                                      (value: string) =>
                                                                          value !== day,
                                                                  ),
                                                              );
                                                    }}
                                                />
                                            </FormControl>
                                            <FormLabel className="font-normal cursor-pointer">
                                                {day}
                                            </FormLabel>
                                        </FormItem>
                                    );
                                }}
                            />
                        ))}
                    </div>
                    {form.formState.errors.repeatDays && (
                        <p className="text-[0.8rem] font-medium text-destructive">
                            {form.formState.errors.repeatDays.message}
                        </p>
                    )}
                </div>

                {/* Dynamic Schedule/Config Section */}
                {repeatDays.length > 0 && (
                    <div className="space-y-4 border-t pt-4 animate-in fade-in slide-in-from-top-4">
                        {isFixed ? (
                            <div className="space-y-4">
                                <h3 className="text-lg font-medium flex items-center gap-2">
                                    <Clock className="w-5 h-5" />
                                    Time Slots
                                </h3>
                                <div className="grid gap-4">
                                    {repeatDays.map((day, index) => (
                                        <div
                                            key={day}
                                            className="flex flex-col md:flex-row gap-4 items-end border p-3 rounded-md"
                                        >
                                            <div className="w-24 font-medium pt-2">
                                                {day}
                                            </div>
                                            <FormField
                                                control={form.control as any}
                                                name={`fixedSchedules.${index}.startTime`}
                                                render={({ field }) => (
                                                    <FormItem className="flex-1">
                                                        <FormLabel className="text-xs">
                                                            Start Time
                                                        </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type="time"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control as any}
                                                name={`fixedSchedules.${index}.endTime`}
                                                render={({ field }) => (
                                                    <FormItem className="flex-1">
                                                        <FormLabel className="text-xs">
                                                            End Time
                                                        </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type="time"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <h3 className="text-lg font-medium flex items-center gap-2">
                                    <RotateCcw className="w-5 h-5" />
                                    Flexibility Configuration
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField
                                        control={form.control as any}
                                        name="flexibleConfig.priority"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Priority</FormLabel>
                                                <Select
                                                    onValueChange={field.onChange}
                                                    defaultValue={field.value}
                                                >
                                                    <FormControl>
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Select priority" />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="High">
                                                            High (Must do)
                                                        </SelectItem>
                                                        <SelectItem value="Medium">
                                                            Medium (Should do)
                                                        </SelectItem>
                                                        <SelectItem value="Low">
                                                            Low (If time permits)
                                                        </SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <FormDescription>
                                                    Higher priority tasks get scheduled
                                                    first.
                                                </FormDescription>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control as any}
                                        name="flexibleConfig.minimumDuration"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Minimum Duration per Session (min)
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        type="number"
                                                        min={15}
                                                        step={15}
                                                        {...field}
                                                        onChange={(e) =>
                                                            field.onChange(
                                                                +e.target.value,
                                                            )
                                                        }
                                                    />
                                                </FormControl>
                                                <FormDescription>
                                                    Minimum time block to allocate at
                                                    once.
                                                </FormDescription>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                )}

                <div className="flex justify-end gap-4 pt-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => navigate("/dashboard")}
                    >
                        Cancel
                    </Button>
                    <Button type="submit" disabled={isLoading || isUpdating || loadingActivity}>
                        {isEdit
                            ? isUpdating || loadingActivity
                                ? "Saving..."
                                : "Save Changes"
                            : isLoading
                                ? "Creating..."
                                : "Create Activity"}
                    </Button>
                </div>
            </form>
        </Form>
    );
}

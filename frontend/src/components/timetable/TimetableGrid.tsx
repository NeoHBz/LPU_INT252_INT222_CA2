// import { SEED_DATA } from "~/utils/seedData";
import { getActivityColor } from "~/utils/visuals";
import { Plus, RefreshCcw } from "lucide-react";

import { useSeedActivitiesMutation } from "~/store/api/activityApi";
import {
    useGetCurrentTimetableQuery,
    useGenerateTimetableMutation,
} from "~/store/api/timetableApi";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { parse, differenceInMinutes, setHours, setMinutes, format } from "date-fns";
import { Loader2, Zap } from "lucide-react";

import { cn } from "~/lib/utils";
import { Button } from "~/components/ui/button";
import { Badge } from "~/components/ui/badge";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "~/components/ui/card";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "~/components/ui/tooltip";
import type { TimetableSlot } from "~/types/timetable";

const START_HOUR = 6; // 6 AM
const END_HOUR = 23; // 11 PM
const SLOT_HEIGHT = 60; // Pixels per hour
const TOTAL_HOURS = END_HOUR - START_HOUR + 1;

const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
];

// Helpers to position slots
const getSlotPosition = (startTimeStr: string, endTimeStr: string) => {
    const start = parse(startTimeStr, "HH:mm", new Date());
    const end = parse(endTimeStr, "HH:mm", new Date());

    const startMinutes = differenceInMinutes(
        start,
        setMinutes(setHours(new Date(), START_HOUR), 0),
    );
    const duration = differenceInMinutes(end, start);

    const top = (startMinutes / 60) * SLOT_HEIGHT;
    const height = (duration / 60) * SLOT_HEIGHT;

    return { top, height };
};

import { IconMap } from "~/utils/icons";

const ActivitySlot = ({
    slot,
    isToday,
    isCurrent,
}: {
    slot: TimetableSlot;
    isToday: boolean;
    isCurrent: boolean;
}) => {
    const { top, height } = getSlotPosition(slot.startTime, slot.endTime);
    const activityColor = slot.activity?.color;
    const Icon = slot.activity?.icon ? IconMap[slot.activity.icon] : null;

    // Energy Level Logic
    const energy = slot.activity?.energyRequired;
    const EnergyIcon = Zap;
    let energyColor = "text-red-500 fill-red-500"; // Default High

    if (energy === "Low") {
        energyColor = "text-green-500 fill-green-500";
    } else if (energy === "Medium") {
        energyColor = "text-yellow-500 fill-yellow-500";
    }

    const defaultColorClass = getActivityColor(
        slot.activity?.activityType,
        slot.isLocked,
    );

    const isCompact = height <= 25; // 15 mins is 15px, plus some padding buffer

    return (
        <TooltipProvider>
            <Tooltip delayDuration={0}>
                <TooltipTrigger asChild>
                    <div
                        className={cn(
                            "absolute w-[95%] left-[2.5%] rounded-md border text-xs overflow-hidden transition-all hover:z-10 hover:shadow-md cursor-pointer",
                            !activityColor && defaultColorClass,
                            isCompact ? "px-1 flex items-center" : "px-2 py-1",
                            isToday && "shadow-inner",
                            isCurrent &&
                                "ring-2 ring-emerald-500/80 shadow-lg animate-[pulse_1.8s_ease-in-out_infinite]",
                        )}
                        style={{
                            top: `${top}px`,
                            height: `${height}px`,
                            backgroundColor: activityColor ? activityColor : undefined,
                            borderColor: activityColor ? "rgba(0,0,0,0.1)" : undefined,
                            color: activityColor ? "#1e293b" : undefined, // slate-800
                            boxShadow: isCurrent
                                ? "0 10px 30px -12px rgba(16, 185, 129, 0.6)"
                                : undefined,
                        }}
                    >
                        {isCompact ? (
                            // COMPACT LAYOUT (15 min)
                            <div className="flex items-center w-full gap-1.5 min-w-0">
                                {Icon && <Icon className="w-3 h-3 flex-shrink-0" />}
                                <span className="truncate font-semibold text-[10px] leading-none pt-0.5">
                                    {slot.activity?.name || "Activity"}
                                </span>
                                {energy && (
                                    <EnergyIcon
                                        className={cn(
                                            "w-2.5 h-2.5 ml-auto flex-shrink-0",
                                            energyColor,
                                        )}
                                    />
                                )}
                            </div>
                        ) : (
                            // STANDARD LAYOUT
                            <>
                                <div className="font-semibold truncate leading-tight flex items-center gap-1 justify-between">
                                    <div className="flex items-center gap-1 truncate">
                                        {Icon && <Icon className="w-3 h-3" />}
                                        {slot.activity?.name || "Activity"}
                                    </div>
                                    {energy && (
                                        <span>
                                            <EnergyIcon
                                                className={cn(
                                                    "w-3 h-3 min-w-3",
                                                    energyColor,
                                                )}
                                            />
                                        </span>
                                    )}
                                </div>
                                {height > 35 && (
                                    <div className="opacity-75 truncate text-[10px] mt-0.5">
                                        {slot.startTime} - {slot.endTime}
                                    </div>
                                )}
                                {height > 50 &&
                                    slot.activity?.activityType &&
                                    !slot.isLocked && (
                                        <Badge
                                            variant="outline"
                                            className="mt-1 h-4 px-1 text-[9px] border-black/10 bg-white/50 text-black/50 backdrop-blur-sm"
                                        >
                                            {slot.activity.activityType}
                                        </Badge>
                                    )}
                            </>
                        )}

                        {slot.isLocked && (
                            <div
                                className={cn(
                                    "absolute opacity-50",
                                    isCompact ? "right-0.5 top-0.5" : "top-1 right-1",
                                )}
                            >
                                <div className="h-1.5 w-1.5 rounded-full bg-slate-500" />
                            </div>
                        )}
                    </div>
                </TooltipTrigger>
                <TooltipContent>
                    <div className="text-sm font-semibold">{slot.activity?.name}</div>
                    {slot.activity?.description && (
                        <div className="text-xs text-muted-foreground">
                            {slot.activity.description}
                        </div>
                    )}
                    <div className="text-xs text-muted-foreground mt-0.5">
                        <Badge variant="outline" className="text-[10px] px-1 py-0 h-4">
                            {slot.activity?.activityType}
                        </Badge>
                    </div>
                    <div className="text-xs mt-1">
                        {slot.startTime} - {slot.endTime}
                    </div>
                    {energy && <div className="text-xs mt-0.5">{energy} Energy</div>}
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
};

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "~/components/ui/alert-dialog";

export function TimetableGrid() {
    const { data: timetableData, error } = useGetCurrentTimetableQuery();
    const [generateTimetable, { isLoading: isGenerating }] =
        useGenerateTimetableMutation();
    // const [createActivity] = useCreateActivityMutation();
    const [showSuccessDialog, setShowSuccessDialog] = useState(false);
    const [addedCount, setAddedCount] = useState(0);

    const navigate = useNavigate();

    const [seedActivities, { isLoading: isSeeding }] = useSeedActivitiesMutation();
    const [now, setNow] = useState(new Date());
    const [showPopulateConfirm, setShowPopulateConfirm] = useState(false);

    useEffect(() => {
        const id = setInterval(() => setNow(new Date()), 30_000);
        return () => clearInterval(id);
    }, []);

    const handlePopulate = async () => {
        try {
            await seedActivities().unwrap();
            await generateTimetable().unwrap();
            setAddedCount(20); // Approximate count or response.count
            setShowSuccessDialog(true);
        } catch (error) {
            console.error("Failed to seed and generate:", error);
        }
    };

    const slotsByDay = useMemo(() => {
        // ... existing memo logic
        if (!timetableData?.timetable?.slots) return {};

        // Sort slots by time first
        const sortedSlots = [...timetableData.timetable.slots].sort((a, b) =>
            a.startTime.localeCompare(b.startTime),
        );

        const acc: Record<string, TimetableSlot[]> = {};
        days.forEach((day) => (acc[day] = []));

        // Merge contiguous slots
        sortedSlots.forEach((slot) => {
            const daySlots = acc[slot.dayOfWeek];
            if (daySlots) {
                const lastSlot = daySlots[daySlots.length - 1];

                // If same activity and adjacent times
                const isContiguous =
                    lastSlot &&
                    lastSlot.activityId === slot.activityId &&
                    lastSlot.endTime === slot.startTime;

                // Only merge if we aren't crossing a full hour boundary (e.g. don't merge 09:45-10:00 with 10:00-10:15)
                // This keeps the user's desired "1 hour separate entries" while combining 15m chunks within an hour.
                const crossesHourBoundary = lastSlot?.endTime.endsWith(":00");

                if (isContiguous && !crossesHourBoundary) {
                    // Merge into last slot (just visually update end time)
                    daySlots[daySlots.length - 1] = {
                        ...lastSlot,
                        endTime: slot.endTime,
                    };
                } else {
                    daySlots.push(slot);
                }
            }
        });

        return acc;
    }, [timetableData]);

    const todayLabel = format(now, "EEEE");
    const startOfGrid = setMinutes(setHours(now, START_HOUR), 0);
    const endOfGrid = setMinutes(setHours(now, START_HOUR + TOTAL_HOURS), 0);
    const minutesFromStart = differenceInMinutes(now, startOfGrid);
    const totalMinutes = differenceInMinutes(endOfGrid, startOfGrid);
    const showNowLine = minutesFromStart >= 0 && minutesFromStart <= totalMinutes;
    const nowLineTop = (minutesFromStart / 60) * SLOT_HEIGHT;

    const isSlotCurrent = (slot: TimetableSlot) => {
        if (slot.dayOfWeek !== todayLabel) return false;
        const start = parse(slot.startTime, "HH:mm", now);
        const end = parse(slot.endTime, "HH:mm", now);
        return now >= start && now <= end;
    };

    return (
        <Card className="w-full">
            <CardHeader className="flex flex-row items-center justify-between">
                <div className="space-y-1">
                    <CardTitle>Timetable</CardTitle>
                    <CardDescription>
                        {timetableData?.timetable
                            ? "Your weekly schedule at a glance."
                            : "Generate a timetable to get started."}
                    </CardDescription>
                </div>
                <div className="flex gap-2">
                    {(!timetableData?.timetable ||
                        timetableData.timetable.slots.length === 0) && (
                        <Button
                            variant="outline"
                            onClick={() => setShowPopulateConfirm(true)}
                            disabled={isGenerating || isSeeding}
                        >
                            {isSeeding && (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            )}
                            Populate Data
                        </Button>
                    )}

                    <Button variant="outline" onClick={() => navigate("/activities/new")}>
                        <Plus className="h-4" />
                        Add Activity
                    </Button>

                    {!timetableData?.timetable ? (
                        <Button
                            onClick={() => generateTimetable()}
                            disabled={isGenerating}
                        >
                            {isGenerating && (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            )}
                            Generate New Timetable
                        </Button>
                    ) : (
                        <Button
                            variant="outline"
                            onClick={() => generateTimetable()}
                            disabled={isGenerating}
                        >
                            {isGenerating ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <RefreshCcw />
                            )}
                            Regenerate
                        </Button>
                    )}
                </div>
            </CardHeader>

            <CardContent>
                {error ? (
                    <div className="text-center py-10">
                        <p className="text-muted-foreground mb-4">
                            You haven't generated a timetable yet.
                        </p>
                        <Button
                            onClick={() => generateTimetable()}
                            disabled={isGenerating}
                        >
                            {isGenerating
                                ? "Generating..."
                                : "Generate My First Timetable"}
                        </Button>
                    </div>
                ) : (
                    <div className="border rounded-md overflow-x-auto">
                        <div className="min-w-[800px]">
                            {/* Header Row */}
                            <div className="grid grid-cols-8 border-b sticky top-0 bg-background z-20 shadow-sm">
                                <div className="p-3 border-r text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                    Time
                                </div>
                                {days.map((day) => (
                                    <div
                                        key={day}
                                        className={cn(
                                            "p-3 border-r last:border-r-0 text-center text-sm font-semibold",
                                            day === todayLabel &&
                                                "bg-emerald-900/5 text-emerald-800 border-emerald-200",
                                        )}
                                    >
                                        {day.slice(0, 3)}
                                    </div>
                                ))}
                            </div>

                            {/* Grid Body */}
                            <div className="relative grid grid-cols-8 bg-muted/5 mt-1">
                                {/* Time Column Background */}
                                <div className="col-span-1 border-r bg-background/50">
                                    {Array.from({ length: TOTAL_HOURS }).map((_, i) => {
                                        const hour = START_HOUR + i;
                                        return (
                                            <div
                                                key={hour}
                                                className="h-[60px] border-b border-muted/30 text-xs text-muted-foreground p-1 text-right pr-3 relative mt-1"
                                            >
                                                <span className="-top-2.5 relative bg-background/50 px-1 rounded font-variant-numeric: tabular-nums">
                                                    {hour}:00
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>

                                {showNowLine && (
                                    <div
                                        className="pointer-events-none absolute left-0 right-0 z-20"
                                        style={{ top: nowLineTop }}
                                    >
                                        <div className="h-px bg-emerald-500/80" />
                                        <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/40 -mt-[5px] ml-[calc(12.5%_-_4px)]" />
                                    </div>
                                )}

                                {/* Days Columns */}
                                {days.map((day) => (
                                    <div
                                        key={day}
                                        className={
                                            "col-span-1 border-r border-muted/30 last:border-r-0 relative bg-background" +
                                            (day === todayLabel
                                                ? " bg-emerald-900/5 ring-1 ring-inset ring-emerald-200/70"
                                                : "")
                                        }
                                    >
                                        {/* Hour grid lines */}
                                        {Array.from({ length: TOTAL_HOURS }).map(
                                            (_, i) => (
                                                <div
                                                    key={i}
                                                    className="h-[60px] border-b border-dashed border-muted/40 w-full"
                                                />
                                            ),
                                        )}

                                        {/* Events */}
                                        {slotsByDay[day]?.map((slot) => (
                                            <ActivitySlot
                                                key={slot.id}
                                                slot={slot}
                                                isToday={day === todayLabel}
                                                isCurrent={isSlotCurrent(slot)}
                                            />
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </CardContent>

            <AlertDialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>
                            Data Populated & Timetable Generated!
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                            Successfully added {addedCount} sample activities and
                            regenerated your timetable.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogAction onClick={() => setShowSuccessDialog(false)}>
                            Awesome!
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            <AlertDialog open={showPopulateConfirm} onOpenChange={setShowPopulateConfirm}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Populate demo data?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will insert sample activities and regenerate your timetable. Existing activities remain; new demo data may be added alongside.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogAction
                            onClick={async () => {
                                setShowPopulateConfirm(false);
                                await handlePopulate();
                            }}
                        >
                            Yes, populate
                        </AlertDialogAction>
                        <AlertDialogCancel onClick={() => setShowPopulateConfirm(false)}>
                            Cancel
                        </AlertDialogCancel>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </Card>
    );
}

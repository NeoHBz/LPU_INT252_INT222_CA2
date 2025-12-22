import { useNavigate } from "react-router-dom";
import { Calendar, Clock, Trash2, Zap } from "lucide-react";
import { IconMap } from "~/utils/icons";

import { TimetableGrid } from "~/components/timetable/TimetableGrid";
import {
    useGetUserActivitiesQuery,
    useDeleteActivityMutation,
    useDeleteAllActivitiesMutation,
} from "~/store/api/activityApi";
import { useGenerateTimetableMutation } from "~/store/api/timetableApi";
import { useAppDispatch, useAppSelector } from "~/store/hooks";
import { clearCredentials } from "~/store/slices/authSlice";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "~/components/ui/alert-dialog";
import type { Activity } from "~/types/activity";

export function DashboardPage() {
    const user = useAppSelector((state) => state.auth.user);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { data: userData, isLoading } = useGetUserActivitiesQuery();
    const [deleteActivity] = useDeleteActivityMutation();
    const [deleteAllActivities] = useDeleteAllActivitiesMutation();
    const [generateTimetable] = useGenerateTimetableMutation();

    // Access the activities array from the response data structure { activities: [...] }
    const activities = userData?.activities || [];

    const handleLogout = async () => {
        dispatch(clearCredentials());
        navigate("/login");
    };

    const handleDelete = async (id: string) => {
        try {
            await deleteActivity(id).unwrap();
            await generateTimetable().unwrap();
        } catch (error) {
            console.error("Failed to delete activity:", error);
        }
    };

    const getEnergyColor = (energy: string) => {
        switch (energy) {
            case "High":
                return "text-red-600";
            case "Medium":
                return "text-yellow-600";
            case "Low":
                return "text-green-600";
            default:
                return "text-gray-600";
        }
    };

    return (
        <div className="min-h-screen bg-background p-8">
            <div className="w-full mx-auto space-y-8">
                {/* Header */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="text-2xl font-bold">
                                Dashboard
                            </CardTitle>
                            <p className="text-sm text-muted-foreground mt-1">
                                Welcome back, {user?.name}
                            </p>
                        </div>
                        <Button
                            onClick={handleLogout}
                            variant="outline"
                            size="lg"
                            className="text-red-400 hover:text-red-600 border-red-400 hover:border-red-600"
                        >
                            Logout
                        </Button>
                    </CardHeader>
                </Card>

                {/* Timetable Section */}
                <section>
                    <TimetableGrid />
                </section>

                {/* Activities List Section */}
                <section className="space-y-4">
                    <div className="flex justify-between items-center">
                        <h2 className="text-2xl font-bold tracking-tight">
                            Your Activities
                        </h2>
                        <div className="flex gap-2">
                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                                        title="Delete All Activities"
                                        disabled={activities.length === 0}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>
                                            Delete All Activities?
                                        </AlertDialogTitle>
                                        <AlertDialogDescription>
                                            This will permanently delete ALL your
                                            activities and clear your timetable. This
                                            action cannot be undone.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction
                                            onClick={async () => {
                                                try {
                                                    await deleteAllActivities().unwrap();
                                                    await generateTimetable().unwrap();
                                                } catch (error) {
                                                    console.error(
                                                        "Failed to delete all activities:",
                                                        error,
                                                    );
                                                }
                                            }}
                                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                        >
                                            Delete All
                                        </AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                            <Button onClick={() => navigate("/activities/new")}>
                                + Add Activity
                            </Button>
                        </div>
                    </div>

                    <Card>
                        <CardHeader className="sr-only">
                            <CardTitle>My Activities</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6">
                            {isLoading ? (
                                <p className="text-muted-foreground">
                                    Loading activities...
                                </p>
                            ) : activities.length === 0 ? (
                                <div className="text-center py-8">
                                    <p className="text-muted-foreground mb-4">
                                        No activities yet. Create your first activity to
                                        get started!
                                    </p>
                                    <Button onClick={() => navigate("/activities/new")}>
                                        Create Activity
                                    </Button>
                                </div>
                            ) : (
                                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                    {activities.map((activity: Activity) => (
                                        <Card
                                            key={activity.id}
                                            className="overflow-hidden"
                                        >
                                            <div className="p-4 space-y-3">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex items-start gap-3 overflow-hidden">
                                                        {activity.icon &&
                                                            IconMap[activity.icon] &&
                                                            (() => {
                                                                const Icon =
                                                                    IconMap[
                                                                        activity.icon!
                                                                    ];
                                                                return (
                                                                    <Icon className="h-5 w-5 mt-1 text-muted-foreground flex-shrink-0" />
                                                                );
                                                            })()}
                                                        <div className="overflow-hidden">
                                                            <h3 className="font-semibold truncate">
                                                                {activity.name}
                                                            </h3>
                                                            <div className="flex flex-wrap gap-2 mt-2">
                                                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary font-medium">
                                                                    {
                                                                        activity.activityType
                                                                    }
                                                                </span>
                                                                <span
                                                                    className={`text-[10px] flex items-center gap-1 font-medium ${getEnergyColor(
                                                                        activity.energyRequired,
                                                                    )}`}
                                                                >
                                                                    <Zap className="h-3 w-3" />
                                                                    {
                                                                        activity.energyRequired
                                                                    }
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <AlertDialog>
                                                        <AlertDialogTrigger asChild>
                                                            <Button
                                                                variant="ghost"
                                                                size="icon"
                                                                className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </Button>
                                                        </AlertDialogTrigger>
                                                        <AlertDialogContent>
                                                            <AlertDialogHeader>
                                                                <AlertDialogTitle>
                                                                    Are you absolutely
                                                                    sure?
                                                                </AlertDialogTitle>
                                                                <AlertDialogDescription>
                                                                    This action cannot be
                                                                    undone. This will
                                                                    permanently delete the
                                                                    activity "
                                                                    {activity.name}" and
                                                                    remove it from any
                                                                    future timetables.
                                                                </AlertDialogDescription>
                                                            </AlertDialogHeader>
                                                            <AlertDialogFooter>
                                                                <AlertDialogCancel>
                                                                    Cancel
                                                                </AlertDialogCancel>
                                                                <AlertDialogAction
                                                                    onClick={() =>
                                                                        handleDelete(
                                                                            activity.id,
                                                                        )
                                                                    }
                                                                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                                                >
                                                                    Delete
                                                                </AlertDialogAction>
                                                            </AlertDialogFooter>
                                                        </AlertDialogContent>
                                                    </AlertDialog>
                                                </div>

                                                <div className="text-xs text-muted-foreground space-y-1">
                                                    <div className="flex items-center gap-1.5">
                                                        <Calendar className="h-3 w-3" />
                                                        <span className="truncate">
                                                            {activity.repeatDays.join(
                                                                ", ",
                                                            )}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-1.5">
                                                        <Clock className="h-3 w-3" />
                                                        {activity.isFixed ? (
                                                            "Fixed Schedule"
                                                        ) : (
                                                            <span>
                                                                Flexible (
                                                                {
                                                                    activity
                                                                        .flexibleConfig
                                                                        ?.priority
                                                                }
                                                                ,{" "}
                                                                {
                                                                    activity
                                                                        .flexibleConfig
                                                                        ?.minimumDuration
                                                                }
                                                                m)
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </Card>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </section>
            </div>
        </div>
    );
}

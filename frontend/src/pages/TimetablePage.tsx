import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TimetableGrid } from "~/components/timetable/TimetableGrid";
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
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Badge } from "~/components/ui/badge";
import { Trash2, Pencil } from "lucide-react";
import {
    useGetUserActivitiesQuery,
    useDeleteActivityMutation,
    useDeleteAllActivitiesMutation,
} from "~/store/api/activityApi";

export function TimetablePage() {
    const navigate = useNavigate();
    const { data: activitiesData, isLoading: loadingActivities } =
        useGetUserActivitiesQuery();
    const [deleteActivity] = useDeleteActivityMutation();
    const [deleteAllActivities] = useDeleteAllActivitiesMutation();
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [showDeleteAllConfirm, setShowDeleteAllConfirm] = useState(false);

    const handleDelete = async (id: string) => {
        try {
            setDeletingId(id);
            await deleteActivity(id).unwrap();
        } finally {
            setDeletingId(null);
        }
    };

    const handleDeleteAll = async () => {
        await deleteAllActivities().unwrap();
        setShowDeleteAllConfirm(false);
    };

    return (
        <div className="space-y-6 m-4">
            <TimetableGrid />

            <Card>
                <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                        <CardTitle>Your Activities</CardTitle>
                        <CardDescription>
                            Manage what feeds the timetable.
                        </CardDescription>
                    </div>
                    <div className="flex gap-2">
                        <Button
                            variant="destructive"
                            onClick={() => setShowDeleteAllConfirm(true)}
                            disabled={
                                loadingActivities ||
                                (activitiesData?.activities?.length ?? 0) === 0
                            }
                        >
                            Delete All
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    {loadingActivities ? (
                        <p className="text-sm text-muted-foreground">
                            Loading activities…
                        </p>
                    ) : !activitiesData?.activities?.length ? (
                        <p className="text-sm text-muted-foreground">
                            No activities yet.
                        </p>
                    ) : (
                        <div className="grid gap-4 md:grid-cols-3">
                            {activitiesData.activities.map((activity) => (
                                <div
                                    key={activity.id}
                                    className="rounded-lg border p-4 space-y-2"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="space-y-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <span className="font-semibold truncate">
                                                    {activity.name}
                                                </span>
                                            </div>
                                            {activity.description && (
                                                <p className="text-xs text-muted-foreground line-clamp-2">
                                                    {activity.description}
                                                </p>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() =>
                                                    navigate(
                                                        `/activities/new?editId=${activity.id}`,
                                                    )
                                                }
                                                aria-label={`Edit ${activity.name}`}
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => handleDelete(activity.id)}
                                                disabled={deletingId === activity.id}
                                                aria-label={`Delete ${activity.name}`}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                    <div className="text-xs text-muted-foreground flex flex-wrap gap-2">
                                        {activity.energyRequired && (
                                            <div>
                                                <Badge variant="outline">
                                                    {activity.activityType}
                                                </Badge>
                                                <Badge
                                                    variant="secondary"
                                                    className="text-[11px]"
                                                >
                                                    {activity.energyRequired} energy
                                                </Badge>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            <AlertDialog
                open={showDeleteAllConfirm}
                onOpenChange={setShowDeleteAllConfirm}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete all activities?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will remove every activity. Timetable generation will
                            have no data until you add new activities.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogAction onClick={handleDeleteAll}>
                            Delete all
                        </AlertDialogAction>
                        <AlertDialogCancel onClick={() => setShowDeleteAllConfirm(false)}>
                            Cancel
                        </AlertDialogCancel>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}

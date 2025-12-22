import { useNavigate } from "react-router-dom";
import { Calendar, Clock, Plus, Sparkles } from "lucide-react";

import { Button } from "~/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card";
import { useGetUserActivitiesQuery } from "~/store/api/activityApi";
import { useGetCurrentTimetableQuery } from "~/store/api/timetableApi";
import { Badge } from "~/components/ui/badge";

export function HomePage() {
  const navigate = useNavigate();
  const { data: activitiesData, isLoading: loadingActivities } = useGetUserActivitiesQuery();
  const { data: timetableData, isLoading: loadingTimetable } = useGetCurrentTimetableQuery();

  const activityCount = activitiesData?.activities?.length ?? 0;
  const hasTimetable = !!timetableData?.timetable;
  const nextSlot = timetableData?.timetable?.slots?.[0];

  return (
    <div className="space-y-6 m-4">
      <div className="rounded-2xl bg-gradient-to-br from-emerald-500 via-cyan-500 to-sky-500 text-white p-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm">
              <Sparkles className="h-4 w-4" />
              <span>Welcome back</span>
            </div>
            <h1 className="text-3xl font-bold">Your week at a glance</h1>
            <p className="text-white/90 max-w-xl">
              Review today’s schedule, jump into your timetable, or add a new activity. Everything is just a tap away.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" onClick={() => navigate("/app/timetable")}>View Timetable</Button>
              <Button variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20" onClick={() => navigate("/activities/new")}>
                <Plus className="h-4 w-4 mr-2" />
                Add Activity
              </Button>
            </div>
          </div>
          <div className="rounded-xl bg-white/15 p-4 min-w-[220px] space-y-2">
            <div className="text-xs uppercase text-white/70">Quick stats</div>
            <div className="flex items-center justify-between text-sm">
              <span>Activities</span>
              <span className="font-semibold">{loadingActivities ? "—" : activityCount}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span>Timetable</span>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                {loadingTimetable ? "Checking" : hasTimetable ? "Active" : "Not generated"}
              </Badge>
            </div>
            <div className="flex items-center gap-2 text-xs text-white/80">
              <Clock className="h-4 w-4" />
              {hasTimetable && nextSlot ? `${nextSlot.dayOfWeek} ${nextSlot.startTime}` : "No upcoming slots"}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Today</CardTitle>
            <CardDescription>Preview what’s scheduled.</CardDescription>
          </CardHeader>
          <CardContent>
            {loadingTimetable ? (
              <p className="text-sm text-muted-foreground">Loading timetable…</p>
            ) : hasTimetable && timetableData?.timetable?.slots?.length ? (
              <div className="space-y-3">
                {timetableData.timetable.slots.slice(0, 4).map((slot) => (
                  <div key={slot.id} className="flex items-center justify-between rounded-lg border p-3">
                    <div>
                      <p className="font-semibold">{slot.activity?.name ?? "Activity"}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {slot.startTime} - {slot.endTime}
                      </p>
                    </div>
                    <Badge variant="secondary">{slot.dayOfWeek}</Badge>
                  </div>
                ))}
                {timetableData.timetable.slots.length > 4 && (
                  <Button variant="link" className="px-0" onClick={() => navigate("/app/timetable")}>See full timetable</Button>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">No timetable yet.</p>
                <Button onClick={() => navigate("/app/timetable")}>
                  <Calendar className="h-4 w-4 mr-2" /> Generate timetable
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Activities</CardTitle>
            <CardDescription>Manage what goes into your schedule.</CardDescription>
          </CardHeader>
          <CardContent>
            {loadingActivities ? (
              <p className="text-sm text-muted-foreground">Loading activities…</p>
            ) : activityCount === 0 ? (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">No activities yet.</p>
                <Button onClick={() => navigate("/activities/new")}>Add your first activity</Button>
              </div>
            ) : (
              <div className="space-y-2">
                {activitiesData?.activities?.slice(0, 5).map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between rounded-lg border p-3 text-sm">
                    <span className="font-medium truncate">{activity.name}</span>
                    <Badge variant="outline">{activity.activityType}</Badge>
                  </div>
                ))}
                {activityCount > 5 && (
                  <p className="text-xs text-muted-foreground">+{activityCount - 5} more activities</p>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

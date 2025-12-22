import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, Clock, Plus, Sparkles } from "lucide-react";
import {
  addDays,
  format,
  formatDistanceToNow,
  getDay,
  set,
} from "date-fns";

import { Button } from "~/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card";
import { useGetUserActivitiesQuery } from "~/store/api/activityApi";
import { useGetCurrentTimetableQuery } from "~/store/api/timetableApi";
import { Badge } from "~/components/ui/badge";
import type { TimetableSlot } from "~/types/timetable";

export function HomePage() {
  const navigate = useNavigate();
  const { data: activitiesData, isLoading: loadingActivities } = useGetUserActivitiesQuery();
  const { data: timetableData, isLoading: loadingTimetable } = useGetCurrentTimetableQuery();

  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);

  const activityCount = activitiesData?.activities?.length ?? 0;
  const hasTimetable = !!timetableData?.timetable;

  const gradientStyle = {
    backgroundSize: "200% 200%",
    animation: "gradientShift 14s ease-in-out infinite",
  } as const;

  const dayIndexMap: Record<string, number> = {
    Sunday: 0,
    Monday: 1,
    Tuesday: 2,
    Wednesday: 3,
    Thursday: 4,
    Friday: 5,
    Saturday: 6,
  };

  const todayLabel = format(now, "EEEE");
  const todayIndex = getDay(now);
  const midnightToday = set(now, { hours: 0, minutes: 0, seconds: 0, milliseconds: 0 });

  const toDateOnDayOffset = (dayOffset: number, timeStr: string) => {
    const [hours, minutes] = timeStr.split(":").map(Number);
    return set(addDays(midnightToday, dayOffset), {
      hours,
      minutes,
      seconds: 0,
      milliseconds: 0,
    });
  };

  const { todaySlots, nextSlotInfo, currentSlot } = useMemo<{
    todaySlots: TimetableSlot[];
    nextSlotInfo: { slot: TimetableSlot; startsAt: Date; diffMs: number } | null;
    currentSlot: TimetableSlot | null;
  }>(() => {
    const slots = timetableData?.timetable?.slots ?? [];

    const todaysRaw = slots
      .filter((slot) => slot.dayOfWeek === todayLabel)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));

    // Merge contiguous same-activity slots for a cleaner Today view
    const todays: TimetableSlot[] = [];
    todaysRaw.forEach((slot) => {
      const last = todays[todays.length - 1];
      const isContiguous =
        last &&
        last.activityId === slot.activityId &&
        last.endTime === slot.startTime;

      if (isContiguous) {
        todays[todays.length - 1] = { ...last, endTime: slot.endTime };
      } else {
        todays.push(slot);
      }
    });

    let next: { slot: TimetableSlot; startsAt: Date; diffMs: number } | null = null;
    let active: TimetableSlot | null = null;

    slots.forEach((slot) => {
      const slotDayIndex = dayIndexMap[slot.dayOfWeek];
      if (slotDayIndex === undefined) return;

      const dayOffset = (slotDayIndex - todayIndex + 7) % 7;
      const start = toDateOnDayOffset(dayOffset, slot.startTime);
      const end = toDateOnDayOffset(dayOffset, slot.endTime);

      const isCurrent = dayOffset === 0 && now >= start && now <= end;
      if (isCurrent) {
        active = slot;
      }

      // If today's slot already ended, consider the same slot next week.
      const adjustedStart = dayOffset === 0 && now > end ? addDays(start, 7) : start;
      const diffMs = adjustedStart.getTime() - now.getTime();

      if (diffMs >= 0 && (!next || diffMs < next.diffMs)) {
        next = { slot, startsAt: adjustedStart, diffMs };
      }
    });

    if (!next && slots.length) {
      const earliest = [...slots].sort((a, b) => {
        const aIdx = dayIndexMap[a.dayOfWeek] ?? 0;
        const bIdx = dayIndexMap[b.dayOfWeek] ?? 0;
        if (aIdx === bIdx) return a.startTime.localeCompare(b.startTime);
        return aIdx - bIdx;
      })[0];

      const earliestOffset = (dayIndexMap[earliest.dayOfWeek] - todayIndex + 7) % 7 || 7;
      const startsAt = toDateOnDayOffset(earliestOffset, earliest.startTime);
      next = { slot: earliest, startsAt, diffMs: startsAt.getTime() - now.getTime() };
    }

    return { todaySlots: todays, nextSlotInfo: next, currentSlot: active };
  }, [timetableData?.timetable?.slots, todayLabel, todayIndex, now]);

  return (
    <div className="space-y-6 m-4">
      <div
        className="rounded-2xl bg-gradient-to-br from-[#696eff] via-[#bf0fff] to-[#f8acff] text-white p-6 shadow-xl"
        style={gradientStyle}
      >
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
            <div className="rounded-lg bg-black/10 px-3 py-2 text-xs text-white/90 space-y-1 border border-white/10">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span className="uppercase tracking-wide text-[11px] text-white/70">Next activity</span>
              </div>
              {loadingTimetable ? (
                <p className="text-white/80">Checking…</p>
              ) : currentSlot ? (
                <div className="space-y-0.5">
                  <p className="font-semibold leading-tight">
                    Now • {currentSlot.activity?.name ?? "Activity"}
                  </p>
                  <p className="text-white/80">
                    Ends at {currentSlot.endTime}
                  </p>
                </div>
              ) : nextSlotInfo ? (
                <div className="space-y-0.5">
                  <p className="font-semibold leading-tight">
                    {nextSlotInfo.slot.activity?.name ?? "Activity"}
                  </p>
                  <p className="text-white/80">
                    {format(nextSlotInfo.startsAt, "EEE HH:mm")} • {formatDistanceToNow(nextSlotInfo.startsAt, { addSuffix: true })}
                  </p>
                </div>
              ) : (
                <p className="text-white/80">No upcoming slots</p>
              )}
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
            ) : hasTimetable && todaySlots.length ? (
              <div className="space-y-3">
                {todaySlots.map((slot) => {
                  const isCurrent = slot.id === currentSlot?.id;
                  return (
                    <div
                      key={slot.id}
                      className={
                        "flex items-center justify-between rounded-lg border p-3 transition-colors" +
                        (isCurrent
                          ? " bg-emerald-50/60 border-emerald-200"
                          : " hover:bg-muted/40")
                      }
                    >
                      <div>
                        <p className="font-semibold flex items-center gap-2">
                          {slot.activity?.name ?? "Activity"}
                          {isCurrent && (
                            <Badge variant="outline" className="text-[11px] border-emerald-300 text-emerald-700 bg-white">
                              Live now
                            </Badge>
                          )}
                        </p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {slot.startTime} - {slot.endTime}
                        </p>
                      </div>
                      <Badge variant="secondary">{slot.dayOfWeek}</Badge>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">No timetable yet.</p>
                <Button onClick={() => navigate("/app/timetable")}>
                  <Calendar className="h-4 w-4 mr-2" /> Generate timetable
                </Button>
              </div>
            )}
            {hasTimetable && !loadingTimetable && todaySlots.length === 0 && (
              <p className="text-xs text-muted-foreground mt-3">No slots scheduled for today.</p>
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
      <style>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  );
}

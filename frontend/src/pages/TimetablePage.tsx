import { useNavigate } from "react-router-dom";
import { Plus, RefreshCcw } from "lucide-react";

import { TimetableGrid } from "~/components/timetable/TimetableGrid";
import { Button } from "~/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "~/components/ui/card";
import { useGenerateTimetableMutation } from "~/store/api/timetableApi";

export function TimetablePage() {
  const navigate = useNavigate();
  const [generateTimetable, { isLoading }] = useGenerateTimetableMutation();

  return (
    <div className="space-y-4 m-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="space-y-1">
            <CardTitle>Timetable</CardTitle>
            <CardDescription>Your current weekly plan.</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => generateTimetable()} disabled={isLoading}>
              <RefreshCcw className="h-4 w-4 mr-2" />
              {isLoading ? "Generating" : "Regenerate"}
            </Button>
            <Button onClick={() => navigate("/activities/new")}> 
              <Plus className="h-4 w-4 mr-2" />
              Add Activity
            </Button>
          </div>
        </CardHeader>
      </Card>

      <TimetableGrid />
    </div>
  );
}

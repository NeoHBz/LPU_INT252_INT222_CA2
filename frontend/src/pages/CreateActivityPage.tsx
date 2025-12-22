import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { CreateActivityForm } from "~/components/activity/CreateActivityForm";

export function CreateActivityPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isEdit = Boolean(searchParams.get("editId"));

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-2xl mx-auto space-y-4">
        <Button 
            variant="ghost" 
            onClick={() => navigate("/dashboard")}
            className="pl-0 gap-2 hover:bg-transparent hover:text-primary"
        >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
        </Button>

        <Card>
          <CardHeader>
            <CardTitle>{isEdit ? "Edit Activity" : "Create Activity"}</CardTitle>
            <CardDescription>
                {isEdit
                  ? "Update this activity and regenerate your timetable."
                  : "Add a new activity to your timetable. It can be fixed (like classes) or flexible (like studying)."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CreateActivityForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

import { useNavigate } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "~/store/hooks";
import { clearCredentials } from "~/store/slices/authSlice";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";

export function DashboardPage() {
  const user = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(clearCredentials());
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Dashboard</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">Welcome back,</p>
            <p className="text-2xl font-bold">{user?.name}</p>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
          </div>
          <Button onClick={handleLogout} variant="outline">
            Logout
          </Button>
          <div className="pt-4 border-t">
            <p className="text-muted-foreground">
              🎉 Authentication is working! Next up: Activity Management
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

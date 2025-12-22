import { useEffect } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LogOut, Settings, Table2, Home as HomeIcon } from "lucide-react";

import { Button } from "~/components/ui/button";
import { Card } from "~/components/ui/card";
import { useGetCurrentUserQuery } from "~/store/api/authApi";
import { useAppDispatch, useAppSelector } from "~/store/hooks";
import { clearCredentials, setUser } from "~/store/slices/authSlice";
import { cn } from "~/lib/utils";

export function AppLayout() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const token = useAppSelector((state) => state.auth.token);
  const user = useAppSelector((state) => state.auth.user);

  const { data, isFetching } = useGetCurrentUserQuery(undefined, {
    skip: !token,
  });

  useEffect(() => {
    if (data?.user) {
      dispatch(setUser(data.user));
    }
  }, [data, dispatch]);

  const handleLogout = () => {
    dispatch(clearCredentials());
    navigate("/login");
  };

  const navItems = [
    { to: "/app/home", label: "Home", icon: HomeIcon },
    { to: "/app/timetable", label: "Timetable", icon: Table2 },
    { to: "/app/settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900">
      <header className="sticky top-0 z-30 backdrop-blur bg-white/80 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 text-white grid place-items-center font-bold">
              {user?.name ? user.name.charAt(0).toUpperCase() : "?"}
            </div>
            <div>
              <p className="text-sm text-slate-500">Logged in as</p>
              <p className="font-semibold text-slate-900">
                {user?.name || "Loading..."}
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-2">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium transition",
                    isActive
                      ? "bg-slate-900 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100",
                  )
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 text-slate-600 hover:text-slate-900"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>

        {/* mobile nav */}
        <div className="md:hidden border-t border-slate-200">
          <div className="flex items-center justify-between px-2 py-2">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  cn(
                    "flex flex-col items-center justify-center flex-1 py-2 text-xs font-medium",
                    isActive
                      ? "text-slate-900"
                      : "text-slate-500 hover:text-slate-900",
                  )
                }
              >
                <Icon className="h-5 w-5" />
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Card className="border-0 shadow-none">
          <div className="p-0 md:p-2">
            {isFetching ? <div className="text-sm text-slate-500">Syncing profile...</div> : null}
            <Outlet />
          </div>
        </Card>
      </main>
    </div>
  );
}

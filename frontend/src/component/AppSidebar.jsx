import {
  LayoutDashboard,
  CheckSquare,
  MessageSquare,
  CreditCard,
  BarChart3,
  LogOut,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import useAuthStore from "../store/useAuthStore";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const navItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "My Tasks", url: "/tasks", icon: CheckSquare },
  { title: "Team Chat", url: "/chat", icon: MessageSquare },
  { title: "Billing & Plan", url: "/billing", icon: CreditCard },
  { title: "Analytics", url: "/analytics", icon: BarChart3 },
];

export function AppSidebar() {
  const { user, logout } = useAuthStore();
  const location = useLocation();
  const initials = user?.name ? user.name.charAt(0).toUpperCase() : "U";

  return (
    <Sidebar className="border-r border-slate-800 bg-slate-900 text-slate-200">
      {/* Top Brand Logo */}
      <SidebarHeader className="border-b border-slate-800 bg-slate-900 p-4">
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold tracking-tight text-indigo-400">
            TaskFlow SaaS
          </span>
          <Badge variant="outline" className="text-xs uppercase border-indigo-500/50 bg-indigo-500/10 text-indigo-300">
            {user?.plan || "free"}
          </Badge>
        </div>
      </SidebarHeader>

      {/* Navigation Links */}
      <SidebarContent className="bg-slate-900 px-2 py-3">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider text-slate-400 px-2 mb-1">
            Workspace
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {navItems.map((item) => {
                const isActive = location.pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className={`w-full rounded-lg px-3 py-2.5 transition-colors ${
                        isActive
                          ? "!bg-indigo-600 !text-white font-medium"
                          : "text-slate-300 hover:!bg-slate-800 hover:!text-white"
                      }`}
                    >
                      <Link to={item.url} className="flex items-center gap-3">
                        <item.icon className="w-4 h-4 shrink-0" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Bottom User Info & Logout */}
      <SidebarFooter className="border-t border-slate-800 bg-slate-900 p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-indigo-600 text-white text-xs font-semibold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="truncate">
              <p className="text-sm font-medium text-white truncate">
                {user?.name || "User"}
              </p>
              <p className="text-xs text-slate-400 capitalize">
                {user?.role || "member"}
              </p>
            </div>
          </div>
          <button
            onClick={logout}
            title="Logout"
            className="p-2 text-slate-400 hover:text-red-400 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
import { Link, useNavigate, Outlet, useLocation } from "react-router-dom";
import {
    Users,
    Heart,
    FileText,
    Settings,
    LogOut,
    LayoutDashboard,
    Calendar,
    MapPin
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";

export const AdminLayout = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        navigate("/login");
    };

    const navItems = [
        { title: "Dashboard", icon: LayoutDashboard, url: "/admin" },
        { title: "Volunteers", icon: Users, url: "/admin/volunteers" },
        { title: "Donations", icon: Heart, url: "/admin/donations" },
        { title: "Events", icon: Calendar, url: "/admin/events" },
        { title: "Trips", icon: MapPin, url: "/admin/trips" },
        { title: "Applications", icon: FileText, url: "/admin/applications" },
        { title: "Settings", icon: Settings, url: "/admin/settings" },
    ];

    return (
        <SidebarProvider>
            <div className="flex h-screen w-full bg-background overflow-hidden relative">
                <Sidebar className="border-r border-border">
                    <SidebarContent>
                        <div className="p-6">
                            <h1 className="font-display text-xl font-bold bg-gradient-to-r from-primary to-saffron bg-clip-text text-transparent">
                                Artwindow Admin
                            </h1>
                        </div>
                        <SidebarGroup>
                            <SidebarGroupLabel>Menu</SidebarGroupLabel>
                            <SidebarGroupContent>
                                <SidebarMenu>
                                    {navItems.map((item) => (
                                        <SidebarMenuItem key={item.title}>
                                            <SidebarMenuButton
                                                asChild
                                                isActive={location.pathname === item.url || (item.url !== "/admin" && location.pathname.startsWith(item.url))}
                                            >
                                                <Link to={item.url} className="flex items-center gap-3">
                                                    <item.icon className="w-5 h-5" />
                                                    <span>{item.title}</span>
                                                </Link>
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>
                                    ))}
                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>
                    </SidebarContent>
                    <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border bg-background">
                        <Button
                            variant="ghost"
                            className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
                            onClick={handleLogout}
                        >
                            <LogOut className="w-5 h-5 mr-3" />
                            Logout
                        </Button>
                    </div>
                </Sidebar>

                <main className="flex-1 overflow-y-auto w-full">
                    <div className="p-4 border-b border-border flex items-center gap-4">
                        <SidebarTrigger />
                        <h2 className="font-semibold text-lg capitalize">
                            {location.pathname.split("/").pop() === "admin" ? "Dashboard" : location.pathname.split("/").pop()}
                        </h2>
                    </div>

                    <div className="p-6 md:p-10">
                        <Outlet />
                    </div>
                </main>
            </div>
        </SidebarProvider>
    );
};

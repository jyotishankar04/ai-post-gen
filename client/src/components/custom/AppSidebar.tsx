"use client"

import {
    LayoutDashboard,
    BarChart,
    FileText,
    BookOpen,
    Settings,
    CreditCard,
    LogOut,
    PenTool,
    ChevronDown,
    User,
    Menu,
    X,
    Zap,
    Moon,
    Sun,
    ChevronRight,
    ChevronLeft
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { useLocation, useNavigate } from "react-router-dom"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useState } from "react"
import { useTheme } from "../ThemeProvider"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useAuthStore } from "@/store/auth.store"
import { useLogout } from "@/hooks/useAuth"

const navItems = [
    { title: "Dashboard", icon: LayoutDashboard, path: "/app" },
    { title: "Analytics", icon: BarChart, path: "/app/analytics" },
    { title: "Content", icon: FileText, path: "/app/content" },
    { title: "Templates", icon: BookOpen, path: "/app/templates" }
]

export function AppSidebar() {
    const navigate = useNavigate()
    const [isMobileOpen, setIsMobileOpen] = useState(false)
    const location = useLocation()
    const { setTheme, theme } = useTheme()
    const [isCollapsed, setIsCollapsed] = useState(false)
    const  { user } = useAuthStore()
    const  logout =  useLogout()
    return (
        <>
            {/* Mobile menu button */}
            <Button
                variant="ghost"
                size="icon"
                className="md:hidden fixed top-4 left-4 z-50"
                onClick={() => setIsMobileOpen(!isMobileOpen)}
            >
                {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>

            {/* Sidebar */}
            <div className={`
                ${isCollapsed ? "w-16" : "w-64"}
                fixed md:relative
                inset-y-0 left-0 bg-background/50 backdrop-blur-xl
                border-r bg-${theme === "dark" ? "dark" : "light"}
                p-4
                transform ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
                md:translate-x-0
                transition-all duration-300 ease-in-out
                z-40 flex flex-col h-screen
            `}>
                {/* Logo/Branding and Toggle Button */}
                <div className="flex items-center justify-between p-2">
                    {!isCollapsed && <h1 className="text-xl font-bold">Qwikish</h1>}
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className="hidden md:flex"
                    >
                        {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                    </Button>
                </div>

                {/* Main Navigation */}
                <nav className="flex-1 mt-4">
                    {/* Create Post Button */}
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button
                                    onClick={() => navigate("/app/create")}
                                    className={`w-full gap-2 ${isCollapsed ? "px-2" : ""}`}
                                    size={isCollapsed ? "icon" : "default"}
                                >
                                    <PenTool className="h-4 w-4" />
                                    {!isCollapsed && "Create Post"}
                                </Button>
                            </TooltipTrigger>
                            {isCollapsed && (
                                <TooltipContent side="right">
                                    <p>Create Post</p>
                                </TooltipContent>
                            )}
                        </Tooltip>
                    </TooltipProvider>

                    <ul className="space-y-1 pt-4">
                        {navItems.map((item) => (
                            <li key={item.path}>
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <Button
                                                variant="ghost"
                                                className={`w-full justify-start gap-2 ${isCollapsed ? "px-2" : ""} ${location.pathname === item.path ? "bg-primary/50 text-primary-foreground" : ""}`}
                                                onClick={() => {
                                                    navigate(item.path)
                                                    setIsMobileOpen(false)
                                                }}
                                                size={isCollapsed ? "icon" : "default"}
                                            >
                                                <item.icon className="h-4 w-4" />
                                                {!isCollapsed && item.title}
                                            </Button>
                                        </TooltipTrigger>
                                        {isCollapsed && (
                                            <TooltipContent side="right">
                                                <p>{item.title}</p>
                                            </TooltipContent>
                                        )}
                                    </Tooltip>
                                </TooltipProvider>
                            </li>
                        ))}
                    </ul>

                    <Separator className="my-4" />

                    {/* Account Section */}
                    <div className="space-y-1">
                        {[
                            { path: "/settings", icon: Settings, label: "Settings" },
                            { path: "/app/billing", icon: CreditCard, label: "Billing" },
                            { path: "/app/integrations", icon: Zap, label: "Integrations" },
                        ].map(({ path, icon: Icon, label }) => (
                            <TooltipProvider key={path}>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button
                                            variant="ghost"
                                            className={`w-full justify-start gap-2 ${isCollapsed ? "px-2" : ""} ${location.pathname === path ? "bg-primary/50 text-primary-foreground" : ""}`}
                                            onClick={() => {
                                                navigate(path)
                                                setIsMobileOpen(false)
                                            }}
                                            size={isCollapsed ? "icon" : "default"}
                                        >
                                            <Icon className="h-4 w-4" />
                                            {!isCollapsed && label}
                                        </Button>
                                    </TooltipTrigger>
                                    {isCollapsed && (
                                        <TooltipContent side="right">
                                            <p>{label}</p>
                                        </TooltipContent>
                                    )}
                                </Tooltip>
                            </TooltipProvider>
                        ))}
                    </div>
                </nav>

                {/* User Profile Dropdown */}
                <div className="mt-auto">
                    {isCollapsed ? (
                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="w-full"
                                        onClick={() => navigate("/profile")}
                                    >
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src={user?.imageUrl} />
                                            <AvatarFallback>{user?.name.substring(0, 1)}</AvatarFallback>
                                        </Avatar>
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent side="right">
                                    <p>{user?.name}</p>
                                    <p className="text-xs text-muted-foreground">{user?.email}</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    ) : (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="w-full justify-between p-2">
                                    <div className="flex items-center gap-2">
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src="/placeholder-user.jpg" />
                                            <AvatarFallback>{user?.name.substring(0, 1)}</AvatarFallback>
                                        </Avatar>
                                        <div className="text-left">
                                            <p className="font-medium">{user?.name}</p>
                                            <p className="text-xs text-muted-foreground">{user?.email.substring(0, 20)}...</p>
                                        </div>
                                    </div>
                                    <ChevronDown className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-56" align="end">
                                <DropdownMenuItem onClick={() => navigate("/profile")}>
                                    <User className="mr-2 h-4 w-4" />
                                    <span>Profile</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => navigate("/settings")}>
                                    <Settings className="mr-2 h-4 w-4" />
                                    <span>Settings</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
                                    {theme === "dark" ? <Sun className="mr-2 h-4 w-4" /> : <Moon className="mr-2 h-4 w-4" />}
                                    <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={async() => {
                                    await logout.mutateAsync()
                                }}>
                                    <LogOut className="mr-2 h-4 w-4" />
                                    <span>Log Out</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    )}
                </div>
            </div>
        </>
    )
}
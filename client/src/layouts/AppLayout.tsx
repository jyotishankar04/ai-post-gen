import { Outlet, useNavigate } from "react-router-dom"
import { useSessionCheck } from "../hooks/useSessionCheck"
import { useAuthStore } from "../store/auth.store"
import { useEffect } from "react"
import Spinner from "../components/custom/LoadingSpinner"
import { AppSidebar } from "../components/custom/AppSidebar" // Adjust the import path as needed
import { SidebarProvider } from "@/components/ui/sidebar"

const AppLayout = () => {
    const { isLoading } = useAuthStore()
    const { isError } = useSessionCheck()
    const navigate = useNavigate()
    useEffect(() => {
        if (isError) {
            navigate('/auth/login')
        }
    }, [isError, navigate])

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <Spinner />
            </div>
        )
    }

    return (
        <SidebarProvider className="min-h-screen w-full">
            <div className="min-h-screen bg-background w-full flex">
                <AppSidebar />
                <main className="flex-1 mx-auto max-h-screen overflow-auto py-2 px-4">
                    <Outlet />
                </main>
            </div>
        </SidebarProvider>
    )
}

export default AppLayout
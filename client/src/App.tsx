import { Route, Routes, Navigate } from "react-router-dom"
import LoginPage from "./pages/LoginPage"
import SignUpPage from "./pages/SigninPage"
import AuthLayout from "./layouts/AuthLayout"
import Dashboard from "./pages/DashboardPage"
import AppLayout from "./layouts/AppLayout"
import { useAuthStore } from "./store/auth.store"
import LandingPage from "./pages/LandingPage"
import AnalyticsPage from "./pages/AnalyticsPage"
import ContentPage from "./pages/ContentPage"
import TemplatesPage from "./pages/TemplatesPage"
import IntegrationPage from "./pages/IntegrationsPage"
import CreatePostPage from "./pages/CreatePostPage"
import EditorPage from "./pages/EditorPage"

const App = () => {
  const { isAuthenticated } = useAuthStore()

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="signup" element={<SignUpPage />} />
      </Route>
      <Route
        path="/app"
        element={
          isAuthenticated ? <AppLayout /> : <Navigate to="/auth/login" replace />
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="content" element={<ContentPage />} />
        <Route path="templates" element={<TemplatesPage />} />
        <Route path="integrations" element={<IntegrationPage />} />
        <Route path="billing" element={<Dashboard />} />
        <Route path="settings" element={<Dashboard />} />
        
        <Route path="create" element={<CreatePostPage />} />
        <Route path="create/:id" element={<EditorPage/>} />

      </Route>
      <Route path="*" element={<Navigate to="/app" replace />} />
    </Routes>
  )
}

export default App
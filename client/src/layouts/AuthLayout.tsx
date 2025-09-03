import { Rocket, Users } from "lucide-react";
import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="min-h-screen w-full flex">
      {/* Left Panel - Branding/Visual */}
      <div className="hidden lg:flex flex-col items-center justify-center w-1/2 bg-gradient-to-br from-primary/10 to-primary/30 p-12">
        <div className="max-w-md space-y-6">
          {/* <Icons. className="h-12 w-12 text-primary" /> */}
          <h2 className="text-3xl font-bold tracking-tight text-primary">
            Welcome to Our Platform
          </h2>
          <p className="text-lg text-muted-foreground">
            Join thousands of happy users managing their workflows efficiently.
          </p>
          <div className="flex space-x-4 pt-4">
            <div className="flex flex-col items-center">
              <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mb-2">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <span className="text-sm text-muted-foreground">10,000+ Users</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mb-2">
                <Rocket className="h-6 w-6 text-primary" />
              </div>
              <span className="text-sm text-muted-foreground">99.9% Uptime</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Auth Content */}
      <div className="w-full lg:w-1/2 bg-muted- flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, Home, Search, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full p-12 text-center border-border/50">
        {/* Icon */}
        <div className="mb-6 flex justify-center">
          <div className="relative">
            <Heart className="h-24 w-24 text-primary/20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-6xl font-bold text-primary">404</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <h1 className="text-3xl font-bold mb-3">Page Not Found</h1>
        <p className="text-lg text-muted-foreground mb-2">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <p className="text-sm text-muted-foreground mb-8">
          Path: <code className="bg-muted px-2 py-1 rounded">{location.pathname}</code>
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="default" size="lg" asChild>
            <Link to="/">
              <Home className="mr-2 h-5 w-5" />
              Go Home
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link to="/dashboard">
              <Search className="mr-2 h-5 w-5" />
              Dashboard
            </Link>
          </Button>
        </div>

        {/* Additional Help */}
        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground mb-4">
            If you believe this is an error, please contact support or try one of these:
          </p>
          <div className="flex flex-wrap gap-2 justify-center text-sm">
            <Button variant="ghost" size="sm" onClick={() => window.history.back()}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Go Back
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/auth">Sign In</Link>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/onboarding">Start Onboarding</Link>
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default NotFound;

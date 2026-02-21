import { ShieldOff, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Link, useNavigate } from "react-router";

const AccessDisabled = () => {
  const navigate = useNavigate();
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-16">
      <Card className="w-full max-w-md">
        <CardContent className="pt-6">
          <div className="text-center">
            {/* Icon with animated background */}
            <div className="relative mb-6 flex justify-center">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-24 w-24 animate-pulse rounded-full bg-destructive/10"></div>
              </div>
              <div className="relative rounded-full bg-destructive/10 p-4">
                <ShieldOff className="h-12 w-12 text-destructive" />
              </div>
            </div>

            {/* Title */}
            <h2 className="mb-2 text-2xl font-semibold text-foreground">
              Access Disabled
            </h2>

            {/* Description */}
            <p className="mb-6 text-muted-foreground">
              This page is currently disabled and cannot be accessed at this
              time.
            </p>

            {/* Alert with additional info */}
            <Alert className="mb-6 border-destructive/50 text-left">
              <Lock className="h-4 w-4 text-destructive" />
              <AlertDescription className="text-sm">
                This feature has been temporarily disabled. Please contact your
                administrator if you believe this is an error.
              </AlertDescription>
            </Alert>

            {/* Action buttons */}
            <div className="flex flex-col gap-3">
              <Button
                variant="default"
                className="w-full"
                onClick={() => navigate(-1)}
              >
                Go Back
              </Button>
              <Button variant="outline" className="w-full" asChild>
                <Link to="/">Return to Home</Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AccessDisabled;

import { Link, useRouteError } from "react-router";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Bug,
  FileQuestion,
  HomeIcon,
  Server,
  AlertTriangle,
} from "lucide-react";
import React from "react";

interface RouteError {
  status?: number;
  statusText?: string;
  message?: string;
  stack?: string;
  // Allow other properties, as useRouteError can return various types
  [key: string]: unknown;
}

interface ErrorDetails {
  title: string;
  description: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  colorClass: string; // Renamed 'color' to 'colorClass' to avoid confusion with actual CSS color
}

const ErrorPage = () => {
  const error = useRouteError() as RouteError;

  // Function to determine error type and details
  const getErrorDetails = (): ErrorDetails => {
    if (error.status === 404) {
      return {
        title: "404 - Page Not Found",
        description:
          "The page you're looking for doesn't exist or has been moved.",
        icon: FileQuestion,
        colorClass: "text-primary", // Using semantic color from global.css
      };
    } else if (error.status && error.status >= 500) {
      return {
        title: `${error.status} - Server Error`,
        description:
          "There was a problem with the server. Please try again later.",
        icon: Server,
        colorClass: "text-destructive", // Using semantic color from global.css
      };
    } else if (error instanceof Error) {
      return {
        title: "Application Error",
        description: "An unexpected error occurred in the application.",
        icon: Bug,
        colorClass: "text-yellow-500", // Using a direct yellow for warning/error, not in global.css
      };
    } else {
      return {
        title: "Unexpected Error",
        description: "Something went wrong. Please try again.",
        icon: AlertTriangle,
        colorClass: "text-destructive", // Using semantic color from global.css
      };
    }
  };

  const errorDetails = getErrorDetails();
  const IconComponent = errorDetails.icon;

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4 md:p-8">
      {" "}
      {/* Use bg-background */}
      <Card className="w-full max-w-2xl">
        {" "}
        {/* Removed dark mode specific classes, Card handles them */}
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted p-3">
            {" "}
            {/* Use bg-muted */}
            <IconComponent className={`h-8 w-8 ${errorDetails.colorClass}`} />
          </div>
          <CardTitle className="text-2xl font-bold">
            {" "}
            {/* Removed dark:text-white */}
            {errorDetails.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            {" "}
            {/* Removed dark mode specific classes, Alert handles them */}
            <AlertTitle>Error Details</AlertTitle>{" "}
            {/* Removed dark:text-white */}
            <AlertDescription>
              {" "}
              {/* Removed dark:text-gray-300 */}
              {errorDetails.description}
            </AlertDescription>
          </Alert>
          {/* Show technical details for developers if available */}
          {(error.statusText || error.message || error.stack) && (
            <div className="max-h-48 overflow-auto rounded-lg bg-muted p-4 font-mono text-sm text-muted-foreground">
              {" "}
              {/* Use bg-muted and text-muted-foreground */}
              {error.statusText && (
                <p className="mb-2">Status: {error.statusText}</p>
              )}
              {error.message && (
                <p className="mb-2">Message: {error.message}</p>
              )}
              {error.stack && (
                <details className="cursor-pointer">
                  <summary className="text-muted-foreground hover:text-foreground">
                    {" "}
                    {/* Use text-muted-foreground and hover:text-foreground */}
                    Stack Trace
                  </summary>
                  <pre className="mt-2 whitespace-pre-wrap text-xs text-foreground">
                    {" "}
                    {/* Use text-foreground */}
                    {error.stack}
                  </pre>
                </details>
              )}
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-center gap-4">
          <Button
            variant="outline"
            onClick={() => window.location.reload()}
            className="flex items-center gap-2" // Removed dark mode specific classes, Button handles them
          >
            <AlertTriangle className="h-4 w-4" />
            Try Again
          </Button>
          <Button asChild variant="default" className="flex items-center gap-2">
            <Link to="/">
              <HomeIcon className="h-4 w-4" />
              Back to Dashboard
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default ErrorPage;

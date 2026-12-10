"use client";

import { Toaster } from "sonner";

export function AppToaster() {
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast:
            "border border-border bg-background text-foreground shadow-lg rounded-xl",
          description: "text-muted-foreground",
        },
      }}
    />
  );
}

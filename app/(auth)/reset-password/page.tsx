import { Suspense } from "react";
import ResetPasswordClient from "./ResetPasswordClient";
import { Spinner } from "@/components/ui/spinner";

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[40vh] w-full">
          <div className="flex flex-col items-center gap-3">
            <Spinner className="size-6 text-muted-foreground" />
            <p className="font-mono text-xs text-muted-foreground">Loading...</p>
          </div>
        </div>
      }
    >
      <ResetPasswordClient />
    </Suspense>
  );
}

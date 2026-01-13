"use client";

import { useEffect } from "react";

export default function ErrorHandler() {
  useEffect(() => {
    // Intercept Next.js error overlay
    const originalError = window.Error;
    
    // Override Error constructor to catch AbortError
    (window as any).Error = function(message?: string, options?: any) {
      if (
        message?.includes("aborted") ||
        message?.includes("signal is aborted") ||
        options?.cause?.name === "AbortError"
      ) {
        const err = new originalError();
        err.name = "SilentAbortError";
        return err;
      }
      return new originalError(message, options);
    };

    // Global error handler
    const handleError = (event: ErrorEvent) => {
      const error = event.error;
      const message = event.message || error?.message || "";
      
      if (
        error?.name === "AbortError" ||
        message.includes("aborted") ||
        message.includes("signal is aborted") ||
        error?.message?.includes("signal is aborted")
      ) {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        return false;
      }
    };

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason;
      const message = typeof reason === "string" 
        ? reason 
        : reason?.message || "";
      
      if (
        reason?.name === "AbortError" ||
        message.includes("aborted") ||
        message.includes("signal is aborted") ||
        reason?.message?.includes("signal is aborted")
      ) {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        return false;
      }
    };

    // Override console.error
    const originalConsoleError = console.error;
    console.error = (...args: any[]) => {
      const firstArg = args[0];
      const message = typeof firstArg === "string" 
        ? firstArg 
        : firstArg?.message || "";
      
      if (
        firstArg?.name === "AbortError" ||
        message.includes("aborted") ||
        message.includes("signal is aborted")
      ) {
        return;
      }
      originalConsoleError.apply(console, args);
    };

    // Add listeners
    window.addEventListener("error", handleError, true);
    window.addEventListener("unhandledrejection", handleUnhandledRejection, true);

    // Intercept Next.js error overlay
    if (typeof window !== 'undefined') {
      const originalOnError = window.onerror;
      window.onerror = (message, source, lineno, colno, error) => {
        if (
          error?.name === "AbortError" ||
          (typeof message === "string" && message.includes("aborted")) ||
          error?.message?.includes("signal is aborted")
        ) {
          return true;
        }
        if (originalOnError) {
          return originalOnError.call(window, message, source, lineno, colno, error);
        }
        return false;
      };
    }

    return () => {
      window.removeEventListener("error", handleError, true);
      window.removeEventListener("unhandledrejection", handleUnhandledRejection, true);
      console.error = originalConsoleError;
      (window as any).Error = originalError;
      if (typeof window !== 'undefined' && window.onerror) {
        window.onerror = null;
      }
    };
  }, []);

  return null;
}

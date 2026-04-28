"use client";

import React from "react";
import * as ToastPrimitive from "@radix-ui/react-toast";
import { cn } from "@/lib/utils";
import { X, AlertCircle, Info, CheckCircle2 } from "lucide-react";

export const ToastProvider = ToastPrimitive.Provider;
export const ToastViewport = React.forwardRef<
  React.ElementRef<typeof ToastPrimitive.Viewport>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitive.Viewport>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Viewport
    ref={ref}
    className={cn(
      "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
      className
    )}
    {...props}
  />
));
ToastViewport.displayName = ToastPrimitive.Viewport.displayName;

export const Toast = React.forwardRef<
  React.ElementRef<typeof ToastPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitive.Root> & {
    variant?: "default" | "destructive" | "success";
    title?: string;
    description?: string;
  }
>(({ className, variant = "default", title, description, children, ...props }, ref) => {
  return (
    <ToastPrimitive.Root
      ref={ref}
      className={cn(
        "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-xl border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
        variant === "default" && "bg-card border-card-border",
        variant === "destructive" && "bg-danger/20 border-danger/50 text-foreground",
        variant === "success" && "bg-emerald-500/20 border-emerald-500/50 text-foreground",
        className
      )}
      {...props}
    >
      <div className="flex gap-4">
        {variant === "destructive" && <AlertCircle className="w-6 h-6 text-danger shrink-0" />}
        {variant === "success" && <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />}
        {variant === "default" && <Info className="w-6 h-6 text-primary shrink-0" />}
        
        <div className="grid gap-1">
          {title && <ToastPrimitive.Title className="text-sm font-bold uppercase tracking-widest">{title}</ToastPrimitive.Title>}
          {description && (
            <ToastPrimitive.Description className="text-xs opacity-90 line-clamp-2 font-mono">
              {description}
            </ToastPrimitive.Description>
          )}
        </div>
      </div>
      <ToastPrimitive.Close className="absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100">
        <X className="h-4 w-4" />
      </ToastPrimitive.Close>
    </ToastPrimitive.Root>
  );
});
Toast.displayName = ToastPrimitive.Root.displayName;

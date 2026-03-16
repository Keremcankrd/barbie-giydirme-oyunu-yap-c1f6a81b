import * as React from "react"
import * as ToastPrimitives from "@radix-ui/react-toast"
// B004 FIX: dangerouslySetInnerHTML TAMAMEN YASAKLANDI.
// Tüm içerikler React'in kendi güvenli escape mekanizmasından geçer. DOMPurify gereksinimini ortadan kaldırır.

export const ToastTitle = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Title>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Title>
>(({ className, children, ...props }, ref) => (
  <ToastPrimitives.Title
    ref={ref}
    className="text-sm font-semibold"
    {...props}
  >
    {children}
  </ToastPrimitives.Title>
))
ToastTitle.displayName = ToastPrimitives.Title.displayName

export const ToastDescription = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Description>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Description>
>(({ className, children, ...props }, ref) => (
  <ToastPrimitives.Description
    ref={ref}
    className="text-sm opacity-90"
    {...props}
  >
    {children} 
  </ToastPrimitives.Description>
))
ToastDescription.displayName = ToastPrimitives.Description.displayName

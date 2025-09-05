"use client"

import { Button } from "@/components/ui/button"

interface ClientButtonProps {
  children: React.ReactNode
  onClick?: () => void
  className?: string
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
}

export function ClientButton({ children, onClick, className, variant = "default", size = "default" }: ClientButtonProps) {
  return (
    <Button 
      onClick={onClick}
      className={className}
      variant={variant}
      size={size}
    >
      {children}
    </Button>
  )
}
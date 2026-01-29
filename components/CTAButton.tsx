"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { LucideIcon } from "lucide-react"

interface CTAButtonProps {
  children: React.ReactNode
  variant?: "default" | "outline"
  icon?: LucideIcon
  onClick?: () => void
}

export function CTAButton({ children, variant = "default", icon: Icon, onClick }: CTAButtonProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Button 
        size="lg" 
        variant={variant}
        onClick={onClick}
        className="font-semibold"
      >
        {children}
        {Icon && <Icon className="ml-2 w-5 h-5" />}
      </Button>
    </motion.div>
  )
}

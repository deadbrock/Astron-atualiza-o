"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { LucideIcon } from "lucide-react"

interface ObjectiveCardProps {
  title: string
  description: string
  icon: LucideIcon
  delay?: number
}

export function ObjectiveCard({ title, description, icon: Icon, delay = 0 }: ObjectiveCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ scale: 1.05 }}
    >
      <Card className="h-full hover:shadow-xl hover:shadow-accent/20 transition-all duration-300 border-2 hover:border-accent/50 bg-gradient-to-br from-white via-purple-50/30 to-white">
        <CardContent className="pt-8 pb-8">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center shadow-lg ring-4 ring-accent/10">
              <Icon className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-xl font-bold text-foreground">{title}</h3>
            <p className="text-muted-foreground leading-relaxed">{description}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { LucideIcon } from "lucide-react"

interface FeatureCardProps {
  title: string
  description: string
  benefit: string
  icon: LucideIcon
  delay?: number
}

export function FeatureCard({ title, description, benefit, icon: Icon, delay = 0 }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -8, scale: 1.02 }}
    >
      <Card className="h-full hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 border-2 hover:border-primary/50 bg-gradient-to-br from-white to-gray-50/50">
        <CardHeader>
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 shadow-lg">
            <Icon className="w-7 h-7 text-white" />
          </div>
          <CardTitle className="text-xl">{title}</CardTitle>
          <CardDescription className="text-base">{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border-t border-primary/20 pt-4 bg-gradient-to-r from-primary/5 to-accent/5 -mx-6 px-6 pb-6 -mb-6 rounded-b-lg">
            <p className="text-sm font-medium text-foreground">
              <span className="text-primary font-bold">✓ Benefício:</span> {benefit}
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

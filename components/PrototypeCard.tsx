"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

interface PrototypeCardProps {
  title: string
  description: string
  elements: string[]
  delay?: number
}

export function PrototypeCard({ title, description, elements, delay = 0 }: PrototypeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02 }}
    >
      <Card className="h-full border-2 hover:border-secondary/50 hover:shadow-xl hover:shadow-secondary/20 transition-all duration-300 bg-gradient-to-br from-white to-cyan-50/30">
        <CardHeader>
          <CardTitle className="text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">{title}</CardTitle>
          <CardDescription className="font-medium">{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-gradient-to-br from-violet-100/50 via-purple-100/50 to-cyan-100/50 rounded-xl p-6 border-2 border-dashed border-primary/40 min-h-[200px] flex flex-col justify-center shadow-inner">
            <div className="space-y-3">
              {elements.map((element, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: delay + (index * 0.1) }}
                  className="bg-white backdrop-blur-sm rounded-lg p-3 shadow-md border border-primary/20 hover:shadow-lg transition-shadow"
                >
                  <p className="text-sm font-medium text-foreground flex items-start">
                    <span className="text-primary mr-2">▸</span>
                    {element}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-4 text-center italic bg-gradient-to-r from-transparent via-purple-100 to-transparent py-2 rounded">
            Visão conceitual - interface real será desenvolvida
          </p>
        </CardContent>
      </Card>
    </motion.div>
  )
}

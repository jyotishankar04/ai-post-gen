"use client"

import { motion } from "motion/react"
import { Sparkles, Code, Palette, TrendingUp } from "lucide-react"

export function FloatingElements() {
    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
            {/* Floating sparkles */}
            <motion.div
                className="absolute top-20 left-10 text-primary/20"
                animate={{
                    y: [0, -20, 0],
                    rotate: [0, 180, 360],
                }}
                transition={{
                    duration: 6,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                }}
            >
                <Sparkles className="h-6 w-6" />
            </motion.div>

            <motion.div
                className="absolute top-40 right-20 text-chart-1/20"
                animate={{
                    y: [0, 15, 0],
                    x: [0, 10, 0],
                }}
                transition={{
                    duration: 8,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                    delay: 1,
                }}
            >
                <Code className="h-8 w-8" />
            </motion.div>

            <motion.div
                className="absolute bottom-40 left-20 text-chart-2/20"
                animate={{
                    y: [0, -25, 0],
                    rotate: [0, -180, -360],
                }}
                transition={{
                    duration: 10,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                    delay: 2,
                }}
            >
                <Palette className="h-7 w-7" />
            </motion.div>

            <motion.div
                className="absolute bottom-20 right-10 text-chart-3/20"
                animate={{
                    y: [0, 20, 0],
                    x: [0, -15, 0],
                }}
                transition={{
                    duration: 7,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                    delay: 3,
                }}
            >
                <TrendingUp className="h-6 w-6" />
            </motion.div>

            {/* Gradient orbs */}
            <motion.div
                className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 8,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                }}
            />

            <motion.div
                className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-chart-2/5 rounded-full blur-3xl"
                animate={{
                    scale: [1.2, 1, 1.2],
                    opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                    duration: 12,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                    delay: 2,
                }}
            />
        </div>
    )
}

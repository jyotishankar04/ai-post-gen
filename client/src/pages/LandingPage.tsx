"use client"

import { motion } from "motion/react"
import {
    ArrowRight,
    Check,
    Code,
    Palette,
    TrendingUp,
    Zap,
    Users,
    Calendar,
    BarChart3,
    Shield,
    Sparkles,
    Target,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FloatingElements } from "@/components/custom/FloatingElements"
import { ScrollProgress } from "@/components/custom/ScrollProgress"
import { Link } from "react-router-dom"

export default function LandingPage() {
    return (
        <div className="flex min-h-screen justify-center">
            <div className="min-h-screen bg-background w-full max-w-6xl ">
                <ScrollProgress />
                <FloatingElements />
                {/* Navigation */}
                <motion.nav
                    className="border-b rounded-b-2xl px-4 border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-1 z-50"
                    initial={{ y: -100 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="container flex h-16 items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                                <Sparkles className="h-4 w-4 text-primary-foreground" />
                            </div>
                            <span className="text-xl font-bold">PostCraft AI</span>
                        </div>
                        <div className="hidden md:flex items-center space-x-6">
                            <a href="#features" className="text-sm font-medium hover:text-primary transition-colors">
                                Features
                            </a>
                            <a href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">
                                Pricing
                            </a>
                            <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">
                                About
                            </a>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Link to={"/auth/login"}>
                                <Button variant="ghost" size="sm">
                                    Sign In
                                </Button>
                            </Link>
                            <Link to={"/app"}>
                                <Button size="sm">Get Started</Button>
                            </Link>
                        </div>
                    </div>
                </motion.nav>

                {/* Hero Section */}
                <section className="py-20 md:py-32  overflow-hidden">
                    <div className="container">
                        <div className="mx-auto max-w-4xl text-center">
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                                <Badge variant="secondary" className="mb-6">
                                    <Zap className="mr-1 h-3 w-3" />
                                    AI-Powered Content Generation
                                </Badge>
                            </motion.div>

                            <motion.h1
                                className="text-4xl md:text-6xl font-bold tracking-tight mb-6"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                            >
                                Create Professional Social Posts That{" "}
                                <motion.span
                                    className="text-primary"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.8, delay: 0.8 }}
                                >
                                    Actually Convert
                                </motion.span>
                            </motion.h1>

                            <motion.p
                                className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                            >
                                Stop struggling with generic content. PostCraft AI generates niche-specific social media posts tailored
                                for developers, designers, and marketers that engage your professional audience.
                            </motion.p>

                            <motion.div
                                className="flex flex-col sm:flex-row gap-4 justify-center"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.6 }}
                            >
                                <Link to="/app">
                                    <Button size="lg" className="text-lg px-8 group">
                                        Start Creating for Free
                                        <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </Link>
                                <Button
                                    size="lg"
                                    variant="outline"
                                    className="text-lg px-8 bg-transparent hover:bg-muted/50 transition-colors"
                                >
                                    Watch Demo
                                </Button>
                            </motion.div>

                            <motion.p
                                className="text-sm text-muted-foreground mt-4"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.6, delay: 0.8 }}
                            >
                                No credit card required • 5 free posts to start
                            </motion.p>
                        </div>
                    </div>
                </section>

                {/* Persona Cards */}
                <section className="py-16">
                    <div className="container">
                        <motion.div
                            className="text-center mb-12"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl font-bold mb-4">Built for Your Professional Identity</h2>
                            <p className="text-muted-foreground max-w-2xl mx-auto">
                                Each persona gets specialized templates and AI models trained on what actually works in your industry.
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    icon: Code,
                                    title: "Developers",
                                    description: "Technical content that showcases your expertise without the corporate fluff",
                                    color: "chart-1",
                                    items: [
                                        "Project breakdowns & case studies",
                                        "Learning journey reflections",
                                        "Technical tips & solutions",
                                        "Industry opinion pieces",
                                    ],
                                    delay: 0,
                                },
                                {
                                    icon: Palette,
                                    title: "Designers",
                                    description: "Visual storytelling that highlights your creative process and strategic thinking",
                                    color: "chart-2",
                                    items: [
                                        "Portfolio case studies",
                                        "Behind-the-scenes process",
                                        "Design trend analysis",
                                        "UX writing insights",
                                    ],
                                    delay: 0.2,
                                },
                                {
                                    icon: TrendingUp,
                                    title: "Marketers",
                                    description: "Data-driven content with strategic insights that establish thought leadership",
                                    color: "chart-3",
                                    items: [
                                        "Data-driven insights",
                                        "Campaign case studies",
                                        "Strategic how-to guides",
                                        "Industry trend analysis",
                                    ],
                                    delay: 0.4,
                                },
                            ].map((persona) => (
                                <motion.div
                                    key={persona.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: persona.delay }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                                >
                                    <Card className="relative overflow-hidden h-full hover:shadow-lg transition-shadow duration-300">
                                        <CardHeader>
                                            <div className="flex items-center space-x-3">
                                                <motion.div
                                                    className={`flex h-10 w-10 items-center justify-center rounded-lg bg-${persona.color}/10`}
                                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                                    transition={{ duration: 0.2 }}
                                                >
                                                    <persona.icon className={`h-5 w-5 text-${persona.color}`} />
                                                </motion.div>
                                                <CardTitle>{persona.title}</CardTitle>
                                            </div>
                                            <CardDescription>{persona.description}</CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <ul className="space-y-2 text-sm">
                                                {persona.items.map((item, itemIndex) => (
                                                    <motion.li
                                                        key={item}
                                                        className="flex items-center"
                                                        initial={{ opacity: 0, x: -10 }}
                                                        whileInView={{ opacity: 1, x: 0 }}
                                                        transition={{ duration: 0.3, delay: persona.delay + itemIndex * 0.1 }}
                                                        viewport={{ once: true }}
                                                    >
                                                        <Check className={`mr-2 h-4 w-4 text-${persona.color}`} />
                                                        {item}
                                                    </motion.li>
                                                ))}
                                            </ul>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="py-20">
                    <div className="container">
                        <motion.div
                            className="text-center mb-16"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl font-bold mb-4">Everything You Need to Create Engaging Content</h2>
                            <p className="text-muted-foreground max-w-2xl mx-auto">
                                From AI-powered generation to multi-platform scheduling, PostCraft AI handles the entire content workflow.
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[
                                {
                                    icon: Target,
                                    title: "Niche-Specific Templates",
                                    description:
                                        "Pre-engineered prompts that understand your industry's language and what resonates with your audience.",
                                },
                                {
                                    icon: Sparkles,
                                    title: "Multi-Model AI Engine",
                                    description:
                                        "Routes your content to the best AI model for the job - GPT-4o for code, Claude for creative writing.",
                                },
                                {
                                    icon: Users,
                                    title: "Multi-Platform Publishing",
                                    description: "Publish to LinkedIn, Twitter, Instagram, and Threads with platform-optimized formatting.",
                                },
                                {
                                    icon: Calendar,
                                    title: "Smart Scheduling",
                                    description: "Schedule posts across platforms with optimal timing suggestions based on your audience.",
                                },
                                {
                                    icon: BarChart3,
                                    title: "Performance Analytics",
                                    description:
                                        "Track engagement, identify top-performing content, and optimize your strategy with detailed insights.",
                                },
                                {
                                    icon: Shield,
                                    title: "Enterprise Security",
                                    description:
                                        "Bank-level encryption, secure token management, and compliance with data protection regulations.",
                                },
                            ].map((feature, index) => (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -5 }}
                                >
                                    <Card className="h-full hover:shadow-md transition-shadow duration-300">
                                        <CardHeader>
                                            <motion.div whileHover={{ scale: 1.1, rotate: 5 }} transition={{ duration: 0.2 }}>
                                                <feature.icon className="h-8 w-8 text-primary mb-2" />
                                            </motion.div>
                                            <CardTitle>{feature.title}</CardTitle>
                                            <CardDescription>{feature.description}</CardDescription>
                                        </CardHeader>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Pricing Section */}
                <section id="pricing" className="py-20 ">
                    <div className="container">
                        <motion.div
                            className="text-center mb-16"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl font-bold mb-4">Simple, Transparent Pricing</h2>
                            <p className="text-muted-foreground max-w-2xl mx-auto">
                                Start free and scale as you grow. No hidden fees, no surprises.
                            </p>
                        </motion.div>

                        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                            {[
                                {
                                    name: "Free",
                                    price: "$0",
                                    description: "Perfect for getting started",
                                    features: [
                                        "5 AI-generated posts/month",
                                        "1 connected social profile",
                                        "Basic template library",
                                        "Standard AI model",
                                    ],
                                    buttonText: "Get Started Free",
                                    buttonVariant: "outline" as const,
                                    popular: false,
                                    delay: 0,
                                },
                                {
                                    name: "Pro",
                                    price: "$29",
                                    description: "For individual professionals",
                                    features: [
                                        "100 AI-generated posts/month",
                                        "5 connected social profiles",
                                        "Full template library",
                                        "Premium AI models",
                                        "Advanced editing tools",
                                        "Analytics dashboard",
                                    ],
                                    buttonText: "Start Pro Trial",
                                    buttonVariant: "default" as const,
                                    popular: true,
                                    delay: 0.2,
                                },
                                {
                                    name: "Team",
                                    price: "$99",
                                    description: "For teams and agencies",
                                    features: [
                                        "Unlimited posts",
                                        "Unlimited profiles",
                                        "5 team members",
                                        "Collaboration workflows",
                                        "Advanced analytics",
                                        "Priority support",
                                    ],
                                    buttonText: "Contact Sales",
                                    buttonVariant: "outline" as const,
                                    popular: false,
                                    delay: 0.4,
                                },
                            ].map((plan) => (
                                <motion.div
                                    key={plan.name}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: plan.delay }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -8, scale: 1.02 }}
                                >
                                    <Card
                                        className={`relative h-full transition-all duration-300 ${plan.popular ? "border-primary shadow-lg" : "hover:shadow-md"}`}
                                    >
                                        {plan.popular && (
                                            <motion.div
                                                className="absolute -top-3 left-1/2 transform -translate-x-1/2"
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                whileInView={{ opacity: 1, scale: 1 }}
                                                transition={{ duration: 0.5, delay: plan.delay + 0.3 }}
                                                viewport={{ once: true }}
                                            >
                                                <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                                            </motion.div>
                                        )}
                                        <CardHeader>
                                            <CardTitle className="text-xl">{plan.name}</CardTitle>
                                            <div className="text-3xl font-bold">
                                                {plan.price}
                                                <span className="text-sm font-normal text-muted-foreground">/month</span>
                                            </div>
                                            <CardDescription>{plan.description}</CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <ul className="space-y-3">
                                                {plan.features.map((feature, featureIndex) => (
                                                    <motion.li
                                                        key={feature}
                                                        className="flex items-center"
                                                        initial={{ opacity: 0, x: -10 }}
                                                        whileInView={{ opacity: 1, x: 0 }}
                                                        transition={{ duration: 0.3, delay: plan.delay + featureIndex * 0.1 }}
                                                        viewport={{ once: true }}
                                                    >
                                                        <Check className="mr-2 h-4 w-4 text-primary" />
                                                        {feature}
                                                    </motion.li>
                                                ))}
                                            </ul>
                                            <Button
                                                className={`w-full ${plan.buttonVariant === "outline" ? "bg-transparent" : ""} group`}
                                                variant={plan.buttonVariant}
                                            >
                                                {plan.buttonText}
                                                {plan.buttonVariant === "default" && (
                                                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                                )}
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20">
                    <div className="container">
                        <motion.div
                            className="mx-auto max-w-3xl text-center"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Social Media Presence?</h2>
                            <p className="text-xl text-muted-foreground mb-8">
                                Join thousands of professionals who've already elevated their content game with PostCraft AI.
                            </p>
                            <motion.div
                                className="flex flex-col sm:flex-row gap-4 justify-center"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                                viewport={{ once: true }}
                            >
                                <Button size="lg" className="text-lg px-8 group">
                                    Start Your Free Trial
                                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </Button>
                                <Button
                                    size="lg"
                                    variant="outline"
                                    className="text-lg px-8 bg-transparent hover:bg-muted/50 transition-all duration-300"
                                >
                                    Schedule Link Demo
                                </Button>
                            </motion.div>
                            <motion.p
                                className="text-sm text-muted-foreground mt-6"
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ duration: 0.6, delay: 0.5 }}
                                viewport={{ once: true }}
                            >
                                No credit card required • Setup in under 2 minutes • Cancel anytime
                            </motion.p>
                        </motion.div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="border-t rounded-t-2xl border-border/40 p-6 bg-muted/30">
                    <div className="container">
                        <div className="grid md:grid-cols-4 gap-8">
                            <div>
                                <div className="flex items-center space-x-2 mb-4">
                                    <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary">
                                        <Sparkles className="h-3 w-3 text-primary-foreground" />
                                    </div>
                                    <span className="font-bold">PostCraft AI</span>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    AI-powered social media content generation for professionals who demand authenticity and results.
                                </p>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-4">Product</h4>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                    <li>
                                        <Link to="#" className="hover:text-foreground transition-colors">
                                            Features
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" className="hover:text-foreground transition-colors">
                                            Templates
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" className="hover:text-foreground transition-colors">
                                            Integrations
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" className="hover:text-foreground transition-colors">
                                            API
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-4">Company</h4>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                    <li>
                                        <Link to="#" className="hover:text-foreground transition-colors">
                                            About
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" className="hover:text-foreground transition-colors">
                                            Blog
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" className="hover:text-foreground transition-colors">
                                            Careers
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" className="hover:text-foreground transition-colors">
                                            Contact
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-4">Support</h4>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                    <li>
                                        <Link to="#" className="hover:text-foreground transition-colors">
                                            Help Center
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" className="hover:text-foreground transition-colors">
                                            Documentation
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" className="hover:text-foreground transition-colors">
                                            Privacy Policy
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#" className="hover:text-foreground transition-colors">
                                            Terms of Service
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="border-t border-border/40 mt-8 pt-8 text-center text-sm text-muted-foreground">
                            <p>&copy; 2025 PostCraft AI. All rights reserved.</p>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    )
}

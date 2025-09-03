'use client';

import {
    Hammer,
    Code,
    Settings,
    Mail,
    Clock,
    Rocket
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function UnderConstruction() {
    return (
        <div className="w-full h-full flex items-center justify-center p-4">
            <Card className="w-full max-w-2xl">
                <CardHeader className="text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                        <Hammer className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="mt-4 text-2xl font-bold tracking-tight">
                        Under Construction
                    </CardTitle>
                    <CardDescription className="mt-2 text-muted-foreground">
                        We're working hard to bring you an amazing experience. Check back soon!
                    </CardDescription>
                </CardHeader>

                <CardContent className="grid gap-6">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {[
                            { icon: Code, title: 'Development', desc: 'Building awesome features' },
                            { icon: Settings, title: 'Optimization', desc: 'Making it lightning fast' },
                            { icon: Mail, title: 'Contact', desc: 'support@example.com' },
                            { icon: Clock, title: 'ETA', desc: 'Coming soon' },
                            { icon: Rocket, title: 'Launch', desc: 'Preparing for takeoff' },
                        ].map((item, index) => (
                            <div key={index} className="flex flex-col items-center text-center p-3 rounded-lg bg-muted/50">
                                <item.icon className="h-6 w-6 mb-2 text-primary" />
                                <h3 className="font-medium">{item.title}</h3>
                                <p className="text-sm text-muted-foreground">{item.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <Button variant="default" className="gap-2">
                            <Mail className="h-4 w-4" />
                            Notify Me
                        </Button>
                        <Button variant="outline" className="gap-2">
                            <Clock className="h-4 w-4" />
                            Check Back Later
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
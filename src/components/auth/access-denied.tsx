import Link from "next/link";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { ShieldAlert } from "lucide-react";

interface AccessDeniedProps {
    requiredRoles?: string[];
}

export default function AccessDenied({ requiredRoles }: AccessDeniedProps) {
    const message = requiredRoles ? `This page is restricted to ${requiredRoles.join(' or ')} only.` : "You don't have permission to access this page.";
    return (
        <div className="flex items-center justify-center p-4 min-h-[calc(100vh-10rem)]">
            <Card className="card-gradient rounded-2xl shadow-2xl p-8 max-w-md w-full border border-destructive/50">
                <CardContent className="text-center p-0">
                    <div className="w-16 h-16 bg-destructive rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <ShieldAlert className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Access Denied</h3>
                    <p className="text-muted-foreground mb-6">{message}</p>
                    <Button asChild className="w-full accent-gradient hover:scale-105">
                        <Link href="/dashboard">Go to Dashboard</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}

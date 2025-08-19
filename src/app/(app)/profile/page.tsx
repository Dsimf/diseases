"use client";
import { PageHeader } from '@/components/shared/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useAuth } from '@/hooks/use-auth';
import { FilePenLine, Map, Siren, Lock, Download, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
    const { user } = useAuth();
    const [firstName, lastName] = user?.name.split(' ') || ['',''];

    return (
        <div className="p-6">
            <PageHeader
                title="User Profile"
                description="Manage your account settings and preferences"
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <Card className="card-gradient rounded-xl shadow-lg border-white/10">
                        <CardHeader><CardTitle>Personal Information</CardTitle></CardHeader>
                        <CardContent>
                            <form className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div><Label>First Name</Label><Input defaultValue={firstName} /></div>
                                    <div><Label>Last Name</Label><Input defaultValue={lastName} /></div>
                                </div>
                                <div><Label>Email</Label><Input type="email" defaultValue={user?.email} /></div>
                                <div><Label>Location</Label><Input placeholder="New York, NY" /></div>
                                <Button className="accent-gradient hover:scale-105">Update Profile</Button>
                            </form>
                        </CardContent>
                    </Card>

                    <Card className="card-gradient rounded-xl shadow-lg border-white/10">
                        <CardHeader><CardTitle>Notification Preferences</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between p-3 glass-effect rounded-lg">
                                <div><p className="font-medium text-white">Email Alerts</p><p className="text-sm text-muted-foreground">Receive outbreak alerts via email</p></div>
                                <Switch defaultChecked />
                            </div>
                            <div className="flex items-center justify-between p-3 glass-effect rounded-lg">
                                <div><p className="font-medium text-white">SMS Notifications</p><p className="text-sm text-muted-foreground">Get texts for critical alerts</p></div>
                                <Switch defaultChecked />
                            </div>
                            <div className="flex items-center justify-between p-3 glass-effect rounded-lg">
                                <div><p className="font-medium text-white">Push Notifications</p><p className="text-sm text-muted-foreground">Browser notifications for updates</p></div>
                                <Switch />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card className="card-gradient rounded-xl shadow-lg border-white/10">
                        <CardHeader><CardTitle>Your Activity</CardTitle></CardHeader>
                        <CardContent className="space-y-4 text-center">
                            <div><div className="text-2xl font-bold text-primary neon-text">7</div><p className="text-sm text-muted-foreground">Reports Submitted</p></div>
                            <div><div className="text-2xl font-bold text-green-400 neon-text">5</div><p className="text-sm text-muted-foreground">Verified Reports</p></div>
                            <div><div className="text-2xl font-bold text-yellow-400 neon-text">92%</div><p className="text-sm text-muted-foreground">Accuracy Rate</p></div>
                        </CardContent>
                    </Card>
                    <Card className="card-gradient rounded-xl shadow-lg border-white/10">
                        <CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader>
                        <CardContent className="space-y-3">
                            <Button asChild className="w-full accent-gradient hover:scale-105"><Link href="/report"><FilePenLine className="mr-2 h-4 w-4" />Submit New Report</Link></Button>
                            <Button asChild variant="secondary" className="w-full glass-effect"><Link href="/map"><Map className="mr-2 h-4 w-4" />View Outbreak Map</Link></Button>
                            <Button asChild variant="secondary" className="w-full glass-effect"><Link href="/alerts"><Siren className="mr-2 h-4 w-4" />Check Alerts</Link></Button>
                        </CardContent>
                    </Card>
                    <Card className="card-gradient rounded-xl shadow-lg border-white/10">
                        <CardHeader><CardTitle>Account Security</CardTitle></CardHeader>
                        <CardContent className="space-y-3">
                             <Button variant="secondary" className="w-full justify-start glass-effect"><Lock className="mr-2 h-4 w-4" />Change Password</Button>
                             <Button variant="secondary" className="w-full justify-start glass-effect"><Download className="mr-2 h-4 w-4" />Download My Data</Button>
                             <Button variant="destructive" className="w-full justify-start"><Trash2 className="mr-2 h-4 w-4" />Delete Account</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}

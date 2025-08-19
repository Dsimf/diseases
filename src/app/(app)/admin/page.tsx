"use client";

import { PageHeader } from '@/components/shared/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useAuth } from '@/hooks/use-auth';
import { canUserAccess, getRoleDisplayName } from '@/lib/auth-utils';
import AccessDenied from '@/components/auth/access-denied';

const pendingReports = [
  { id: '#1248', location: 'Downtown', symptoms: 'Fever, Cough, Fatigue' },
  { id: '#1249', location: 'North Mall', symptoms: 'Rash, Headache' },
];

const users = [
  { name: 'Dr. Sarah Johnson', role: 'health_official', reports: 156, status: 'Active' },
  { name: 'John Smith', role: 'user', reports: 3, status: 'Active' },
  { name: 'Admin User', role: 'admin', reports: 0, status: 'Active' },
];

export default function AdminPage() {
  const { user } = useAuth();
  if (!user || !canUserAccess(user.role, ['admin', 'health_official'])) {
    return <AccessDenied requiredRoles={['Admin', 'Health Official']} />;
  }

  return (
    <div className="p-6">
      <PageHeader
        title="Admin Panel"
        description="System management and health official controls"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <Card className="card-gradient rounded-xl shadow-lg border-white/10">
          <CardHeader><CardTitle>Pending Reports Review</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {pendingReports.map(report => (
              <div key={report.id} className="p-4 glass-effect rounded-lg border-l-4 border-yellow-500">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-medium">{report.id}</span>
                  <span className="text-yellow-400 text-sm">Under Review</span>
                </div>
                <p className="text-muted-foreground text-sm mb-3">Location: {report.location} - Symptoms: {report.symptoms}</p>
                <div className="flex space-x-2">
                  <Button size="sm" variant="secondary" className="bg-green-600 hover:bg-green-700">Approve</Button>
                  <Button size="sm" variant="destructive">Reject</Button>
                  <Button size="sm" variant="ghost">Details</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="card-gradient rounded-xl shadow-lg border-white/10">
          <CardHeader><CardTitle>System Controls</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 glass-effect rounded-lg">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-white">AI Detection System</span>
                    <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full pulse-animation"></div>
                    <span className="text-green-400 text-sm">Active</span>
                    </div>
                </div>
                <Button variant="destructive" className="w-full mt-2">Emergency Stop</Button>
            </div>
            <div className="p-4 glass-effect rounded-lg">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-white">Alert Broadcasting</span>
                    <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full pulse-animation"></div>
                    <span className="text-green-400 text-sm">Enabled</span>
                    </div>
                </div>
                <Button className="w-full mt-2 accent-gradient">Send Manual Alert</Button>
            </div>
             <div className="p-4 glass-effect rounded-lg">
                <h4 className="text-white mb-2">Data Export</h4>
                <div className="flex space-x-2">
                    <Button variant="secondary" className="flex-1">Export CSV</Button>
                    <Button variant="secondary" className="flex-1">Generate Report</Button>
                </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="card-gradient rounded-xl shadow-lg border-white/10">
        <CardHeader><CardTitle>User Management</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Reports</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map(u => (
                <TableRow key={u.name}>
                  <TableCell className="font-medium text-white">{u.name}</TableCell>
                  <TableCell className="text-primary">{getRoleDisplayName(u.role as any)}</TableCell>
                  <TableCell>{u.reports}</TableCell>
                  <TableCell className="text-green-400">{u.status}</TableCell>
                  <TableCell><Button variant="link" className="p-0 text-primary">Edit</Button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

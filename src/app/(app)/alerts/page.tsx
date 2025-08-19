// src/app/(app)/alerts/page.tsx
"use client";
import { PageHeader } from '@/components/shared/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Siren, ShieldAlert, Info, AlertTriangle } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { formatDistanceToNow } from 'date-fns';

const alertHistory = [
    { type: 'Critical', title: 'Critical outbreak alert - Downtown Medical Center', details: 'Flu outbreak confirmed - 23 cases', time: '2 hours ago', status: 'Active', color: 'text-red-400' },
    { type: 'Warning', title: 'Warning - North Shopping Mall', details: 'Respiratory symptoms cluster - 8 cases', time: '6 hours ago', status: 'Monitoring', color: 'text-yellow-400' },
    { type: 'Resolved', title: 'Resolved - Central Park Area', details: 'Food poisoning incident - 12 cases', time: '1 day ago', status: 'Resolved', color: 'text-green-400' },
]

export default function AlertsPage() {
    const { alerts } = useAuth();
  
    const getRiskConfig = (riskLevel: string) => {
        switch (riskLevel.toLowerCase()) {
          case 'high':
          case 'critical':
            return {
              icon: <Siren className="w-5 h-5" />,
              color: 'border-red-500/50 text-red-400',
              buttonVariant: 'destructive' as const,
              title: "Critical Alert",
              subtitle: "Immediate attention required",
            };
          case 'moderate':
          case 'warning':
            return {
              icon: <AlertTriangle className="w-5 h-5" />,
              color: 'border-yellow-500/50 text-yellow-400',
              buttonVariant: 'secondary' as const,
              title: "Warning",
              subtitle: "Monitoring required",
            };
          default:
            return {
              icon: <ShieldAlert className="w-5 h-5" />,
              color: 'border-green-500/50 text-green-400',
              buttonVariant: 'default' as const,
              title: "Low Risk",
              subtitle: "Monitoring suggested",
            };
        }
      };

  return (
    <div className="p-6">
      <PageHeader
        title="Active Alerts"
        description="Real-time notifications and outbreak warnings"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        
        <Card className={`card-gradient rounded-xl shadow-lg p-6 flex flex-col border-red-500/50`}>
            <div className="flex items-start space-x-3 mb-3">
                <div className="w-10 h-10 bg-destructive/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Siren className="w-5 h-5 text-red-400" />
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-white">Critical Alert</h3>
                    <p className="text-muted-foreground text-sm">Immediate attention required</p>
                </div>
            </div>
            <p className="flex-grow text-sm text-gray-300 mb-4">
                Potential flu outbreak detected in Downtown Medical Center area. 23 confirmed cases in the last 48 hours.
            </p>
            <div className="flex space-x-2 mt-4">
                <Button className="flex-1" variant='destructive'>View Details</Button>
                <Button variant="ghost">Dismiss</Button>
            </div>
        </Card>

        <Card className={`card-gradient rounded-xl shadow-lg p-6 flex flex-col border-yellow-500/50`}>
            <div className="flex items-start space-x-3 mb-3">
                <div className="w-10 h-10 bg-yellow-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-white">Warning</h3>
                    <p className="text-muted-foreground text-sm">Monitoring required</p>
                </div>
            </div>
            <p className="flex-grow text-sm text-gray-300 mb-4">
                Increased respiratory symptoms reported in North Shopping Mall area. 8 cases under investigation.
            </p>
            <div className="flex space-x-2 mt-4">
                <Button className="flex-1" variant='secondary'>View Details</Button>
                <Button variant="ghost">Dismiss</Button>
            </div>
        </Card>
        
        {alerts.map((alert) => {
            const config = getRiskConfig(alert.riskLevel);
            return (
                <Card key={alert.id} className={`card-gradient rounded-xl shadow-lg p-6 flex flex-col ${config.color.split(' ')[0]}`}>
                    <div className="flex items-start space-x-3 mb-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <div className={config.color.split(' ')[1]}>{config.icon}</div>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-white">{config.title}</h3>
                            <p className="text-muted-foreground text-sm">{config.subtitle}</p>
                        </div>
                    </div>
                    <div className="flex-grow space-y-2 text-sm text-gray-300">
                        <p><strong>Location:</strong> {alert.location}</p>
                        <p><strong>Symptoms:</strong> {alert.symptoms.join(', ')}</p>
                        <p><strong>Cases:</strong> {alert.caseCount}</p>
                        {alert.additionalDetails && <p className="text-gray-400 text-xs">{alert.additionalDetails}</p>}
                    </div>
                    <div className="flex space-x-2 mt-4">
                        <Button className="flex-1" variant={config.buttonVariant}>View Details</Button>
                        <Button variant="ghost">Dismiss</Button>
                    </div>
                </Card>
            )
        })}

        <Card className={`card-gradient rounded-xl shadow-lg p-6 flex flex-col border-blue-500/50`}>
            <div className="flex items-start space-x-3 mb-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Info className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-white">Information</h3>
                    <p className="text-muted-foreground text-sm">System update</p>
                </div>
            </div>
            <p className="flex-grow text-sm text-gray-300 mb-4">
                AI detection algorithm updated with new symptom patterns. Improved accuracy by 12%.
            </p>
            <div className="flex space-x-2 mt-4">
                <Button className="flex-1">Learn More</Button>
                <Button variant="ghost">Dismiss</Button>
            </div>
        </Card>

      </div>

      <Card className="card-gradient rounded-xl shadow-lg border-white/10">
        <CardHeader><CardTitle>Alert History</CardTitle></CardHeader>
        <CardContent>
        <div className="space-y-4">
            {alerts.map((alert) => (
                <div key={alert.id} className="flex items-center space-x-4 p-3 rounded-lg">
                    <div className={`w-2 h-2 ${getRiskConfig(alert.riskLevel).color.replace('border-', 'bg-').replace('text-','bg-').split(' ')[0]} rounded-full`}></div>
                    <div className="flex-1">
                        <p className="text-white font-medium">{getRiskConfig(alert.riskLevel).title} - {alert.location}</p>
                        <p className="text-gray-400 text-sm">{alert.symptoms.join(', ')} - {alert.caseCount} cases</p>
                    </div>
                    <div className="text-right">
                        <p className="text-gray-400 text-sm">{formatDistanceToNow(alert.timestamp, { addSuffix: true })}</p>
                        <span className="text-red-400 text-xs font-semibold capitalize">AI DETECTED</span>
                    </div>
                </div>
            ))}
            {alertHistory.map((alert, index) => (
                 <div key={index} className="flex items-center space-x-4 p-3 rounded-lg">
                    <div className={`w-2 h-2 ${alert.color.replace('text-', 'bg-')} rounded-full`}></div>
                    <div className="flex-1">
                        <p className="text-white font-medium">{alert.title}</p>
                        <p className="text-gray-400 text-sm">{alert.details}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-gray-400 text-sm">{alert.time}</p>
                        <span className={`${alert.color.split(' ')[0]} text-xs font-semibold`}>{alert.status}</span>
                    </div>
                </div>
            ))}
        </div>
        </CardContent>
      </Card>

    </div>
  );
}

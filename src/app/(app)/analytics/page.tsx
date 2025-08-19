"use client";

import { PageHeader } from '@/components/shared/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendChart } from '@/components/analytics/trend-chart';
import { SymptomChart } from '@/components/analytics/symptom-chart';
import { useAuth } from '@/hooks/use-auth';
import { canUserAccess } from '@/lib/auth-utils';
import AccessDenied from '@/components/auth/access-denied';

const geoData = [
  { name: 'Downtown', value: 80, color: 'bg-red-500' },
  { name: 'North District', value: 60, color: 'bg-yellow-500' },
  { name: 'East Side', value: 40, color: 'bg-green-500' },
  { name: 'South Area', value: 20, color: 'bg-green-500' },
];

const demoData = [
    { group: '0-18 years', value: '15%' },
    { group: '19-35 years', value: '35%' },
    { group: '36-55 years', value: '30%' },
    { group: '56+ years', value: '20%' },
]

const metricsData = [
    { value: '2.3h', label: 'Avg Response Time', color: 'text-green-400' },
    { value: '94%', label: 'AI Accuracy', color: 'text-primary' },
    { value: '87%', label: 'Report Verification', color: 'text-yellow-400' },
]

export default function AnalyticsPage() {
  const { user } = useAuth();
  if (!user || !canUserAccess(user.role, ['admin', 'health_official'])) {
    return <AccessDenied requiredRoles={['Admin', 'Health Official']} />;
  }
  
  return (
    <div className="p-6">
      <PageHeader
        title="Analytics Dashboard"
        description="Comprehensive analysis of outbreak trends and patterns"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <Card className="card-gradient rounded-xl shadow-lg border-white/10">
          <CardHeader><CardTitle>Weekly Trend Analysis</CardTitle></CardHeader>
          <CardContent>
            <TrendChart />
          </CardContent>
        </Card>

        <Card className="card-gradient rounded-xl shadow-lg border-white/10">
          <CardHeader><CardTitle>Symptom Distribution</CardTitle></CardHeader>
          <CardContent>
            <SymptomChart />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="card-gradient rounded-xl shadow-lg border-white/10">
          <CardHeader><CardTitle>Geographic Distribution</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {geoData.map(item => (
              <div key={item.name} className="flex items-center justify-between">
                <span className="text-muted-foreground">{item.name}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-24 h-2 bg-muted rounded-full">
                    <div className={`${item.color} h-2 rounded-full`} style={{ width: `${item.value}%` }} />
                  </div>
                  <span className="text-white text-sm">{item.value}%</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="card-gradient rounded-xl shadow-lg border-white/10">
          <CardHeader><CardTitle>Age Demographics</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {demoData.map(item => (
                <div key={item.group} className="flex items-center justify-between">
                    <span className="text-muted-foreground">{item.group}</span>
                    <span className="text-primary font-semibold">{item.value}</span>
                </div>
            ))}
          </CardContent>
        </Card>
        
        <Card className="card-gradient rounded-xl shadow-lg border-white/10">
          <CardHeader><CardTitle>Response Metrics</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {metricsData.map(item => (
                <div key={item.label} className="text-center">
                    <div className={`text-2xl font-bold ${item.color} neon-text`}>{item.value}</div>
                    <div className="text-muted-foreground text-sm">{item.label}</div>
                </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

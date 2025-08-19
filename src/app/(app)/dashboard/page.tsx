import { PageHeader } from '@/components/shared/page-header';
import { StatCard } from '@/components/dashboard/stat-card';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { LineChart, Siren, Check, Clock } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="p-6">
      <PageHeader
        title="Dashboard Overview"
        description="Real-time disease outbreak monitoring and analytics"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Reports"
          value="1,247"
          icon={<LineChart className="w-6 h-6 text-primary" />}
          change={12}
          changeText="from last week"
        />
        <StatCard
          title="Active Alerts"
          value="8"
          icon={<Siren className="w-6 h-6 text-destructive" />}
          change={-2}
          changeText="Requires attention"
          pulse={true}
        />
        <StatCard
          title="Verified Cases"
          value="892"
          icon={<Check className="w-6 h-6 text-green-500" />}
          changeText="AI Validated"
        />
        <StatCard
          title="Response Time"
          value="2.3h"
          icon={<Clock className="w-6 h-6 text-yellow-500" />}
          changeText="Average response"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <RecentActivity />
        <QuickActions />
      </div>
    </div>
  );
}

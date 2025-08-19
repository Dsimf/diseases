import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Siren, LineChart } from 'lucide-react';

const activities = [
  {
    icon: <Check className="w-5 h-5 text-green-400" />,
    bgColor: 'bg-green-600/20',
    title: 'Report #1247 Verified',
    description: 'Downtown area - Flu symptoms confirmed',
    time: '2m ago',
  },
  {
    icon: <Siren className="w-5 h-5 text-red-400" />,
    bgColor: 'bg-red-600/20',
    title: 'New Alert Issued',
    description: 'North District - Potential outbreak detected',
    time: '15m ago',
  },
  {
    icon: <LineChart className="w-5 h-5 text-blue-400" />,
    bgColor: 'bg-blue-600/20',
    title: 'Weekly Report Generated',
    description: 'Analytics summary for health officials',
    time: '1h ago',
  },
];

export function RecentActivity() {
  return (
    <Card className="card-gradient rounded-xl shadow-lg border-white/10">
      <CardHeader>
        <CardTitle className="text-xl">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div key={index} className="flex items-center space-x-4 p-3 glass-effect rounded-lg">
              <div className={`w-10 h-10 ${activity.bgColor} rounded-full flex items-center justify-center`}>
                {activity.icon}
              </div>
              <div className="flex-1">
                <p className="text-white font-medium">{activity.title}</p>
                <p className="text-muted-foreground text-sm">{activity.description}</p>
              </div>
              <span className="text-muted-foreground text-xs">{activity.time}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

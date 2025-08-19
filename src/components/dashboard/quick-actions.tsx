import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FilePenLine, Map, LineChart, Siren } from 'lucide-react';
import { Button } from '../ui/button';

const actions = [
  {
    href: '/report',
    icon: <FilePenLine className="w-6 h-6 text-white" />,
    title: 'New Report',
    description: 'Submit symptoms',
  },
  {
    href: '/map',
    icon: <Map className="w-6 h-6 text-white" />,
    title: 'View Map',
    description: 'Outbreak locations',
  },
  {
    href: '/analytics',
    icon: <LineChart className="w-6 h-6 text-white" />,
    title: 'Analytics',
    description: 'View trends',
  },
  {
    href: '/alerts',
    icon: <Siren className="w-6 h-6 text-white" />,
    title: 'Alerts',
    description: 'Active warnings',
  },
];

export function QuickActions() {
  return (
    <Card className="card-gradient rounded-xl shadow-lg border-white/10">
      <CardHeader>
        <CardTitle className="text-xl">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {actions.map((action) => (
            <Button key={action.href} asChild variant="ghost" className="h-auto p-4 glass-effect rounded-lg hover:scale-105 hover:bg-primary/20 transition-all text-center flex flex-col items-center justify-center space-y-2">
              <Link href={action.href}>
                <div className="w-12 h-12 accent-gradient rounded-xl flex items-center justify-center mb-2">
                  {action.icon}
                </div>
                <p className="text-white font-medium">{action.title}</p>
                <p className="text-muted-foreground text-xs">{action.description}</p>
              </Link>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

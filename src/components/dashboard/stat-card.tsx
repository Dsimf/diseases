import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowUp, ArrowDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  change?: number;
  changeType?: 'increase' | 'decrease';
  changeText?: string;
  pulse?: boolean;
}

export function StatCard({ title, value, icon, change, changeText, pulse = false }: StatCardProps) {
  const changeColor = change && change > 0 ? 'text-green-400' : 'text-red-400';
  const ChangeIcon = change && change > 0 ? ArrowUp : ArrowDown;
  
  return (
    <Card className="card-gradient rounded-xl shadow-lg hover:shadow-primary/20 border-white/10 transition-shadow duration-300 hover:-translate-y-1">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-muted-foreground text-sm">{title}</p>
            <p className={`text-3xl font-bold text-primary neon-text ${pulse ? 'pulse-animation' : ''}`}>{value}</p>
          </div>
          <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
            {icon}
          </div>
        </div>
        {(change || changeText) && (
        <div className={`mt-4 flex items-center text-sm ${changeColor}`}>
          {change && <ChangeIcon className="w-4 h-4 mr-1" />}
          {change && `${Math.abs(change)}% `}{changeText}
        </div>
        )}
      </CardContent>
    </Card>
  );
}

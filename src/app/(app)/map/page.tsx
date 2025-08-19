import { PageHeader } from '@/components/shared/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Dot, LocateFixed, Layers, Hospital, Share2 } from 'lucide-react';

const riskLevels = [
  { level: 'Critical', color: 'bg-red-500', gradient: 'danger-gradient', cases: '20+ cases' },
  { level: 'Moderate', color: 'bg-yellow-500', gradient: 'warning-gradient', cases: '5-19 cases' },
  { level: 'Low', color: 'bg-green-500', gradient: 'success-gradient', cases: '1-4 cases' },
];

const hotspots = [
  { name: 'Downtown Medical', cases: '23 cases - Critical', color: 'border-red-500' },
  { name: 'Central Station', cases: '15 cases - High', color: 'border-red-500' },
  { name: 'North Mall', cases: '8 cases - Moderate', color: 'border-yellow-500' },
];

const mapMarkers = [
    { top: '20%', left: '15%', size: 'w-6 h-6', gradient: 'danger-gradient', pulse: true },
    { top: '32%', right: '20%', size: 'w-4 h-4', gradient: 'warning-gradient', pulse: false },
    { top: '65%', left: '25%', size: 'w-3 h-3', gradient: 'success-gradient', pulse: false },
    { top: '40%', left: '40%', size: 'w-5 h-5', gradient: 'danger-gradient', pulse: true },
    { top: '70%', right: '30%', size: 'w-3 h-3', gradient: 'warning-gradient', pulse: false },
];

const mapControls = [
  { label: 'Zoom to My Location', icon: <LocateFixed className="mr-2 h-4 w-4" /> },
  { label: 'Show Heat Map', icon: <Layers className="mr-2 h-4 w-4" /> },
  { label: 'Show Hospitals', icon: <Hospital className="mr-2 h-4 w-4" /> },
  { label: 'Share Location', icon: <Share2 className="mr-2 h-4 w-4" /> },
]

export default function MapPage() {
  return (
    <div className="p-6">
      <PageHeader
        title="Outbreak Map"
        description="Real-time visualization of disease outbreaks and risk areas"
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <Card className="card-gradient rounded-xl shadow-lg p-6 border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Interactive Map</h3>
              <div className="flex space-x-2">
                <Button size="sm" className="bg-primary/80">Live</Button>
                <Button size="sm" variant="secondary">7 Days</Button>
                <Button size="sm" variant="secondary">30 Days</Button>
              </div>
            </div>
            
            <div className="relative bg-gray-900 rounded-xl aspect-video overflow-hidden border border-gray-700">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-blue-900/50">
                <div className="absolute inset-0 opacity-20" style={{backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)", backgroundSize: "20px 20px"}}></div>
                
                {mapMarkers.map((marker, i) => (
                    <div
                    key={i}
                    className={`absolute ${marker.size} bg-gradient-to-br ${marker.pulse ? 'animate-pulse' : ''} from-red-500 to-red-700 rounded-full cursor-pointer shadow-lg border-2 border-white/50`}
                    style={{ top: marker.top, left: marker.left, right: marker.right }}
                    />
                ))}
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="card-gradient rounded-xl shadow-lg border-white/10">
            <CardHeader><CardTitle>Risk Levels</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {riskLevels.map(rl => (
                <div key={rl.level} className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full ${rl.color}`}></div>
                  <div>
                    <p className="text-white font-medium">{rl.level}</p>
                    <p className="text-muted-foreground text-xs">{rl.cases}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="card-gradient rounded-xl shadow-lg border-white/10">
            <CardHeader><CardTitle>Active Hotspots</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {hotspots.map(spot => (
                <div key={spot.name} className={`p-3 glass-effect rounded-lg border-l-4 ${spot.color}`}>
                  <p className="text-white font-medium text-sm">{spot.name}</p>
                  <p className="text-muted-foreground text-xs">{spot.cases}</p>
                </div>
              ))}
            </CardContent>
          </Card>
          
          <Card className="card-gradient rounded-xl shadow-lg border-white/10">
            <CardHeader><CardTitle>Map Controls</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {mapControls.map(control => (
                <Button key={control.label} variant="secondary" className="w-full justify-start glass-effect h-auto py-2">
                  {control.icon} <span className="whitespace-normal text-left">{control.label}</span>
                </Button>
              ))}
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}

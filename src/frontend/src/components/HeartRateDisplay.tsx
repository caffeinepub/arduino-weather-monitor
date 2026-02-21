import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Heart } from 'lucide-react';

export function HeartRateDisplay() {
  const [isVisible, setIsVisible] = useState(true);
  const [heartRate, setHeartRate] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading and mock data (since backend doesn't have query function yet)
  useEffect(() => {
    const timer = setTimeout(() => {
      setHeartRate(72);
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setHeartRate((prev) => {
        if (prev === null) return null;
        const variation = Math.floor((Math.random() - 0.5) * 6);
        const newValue = prev + variation;
        return Math.max(60, Math.min(100, newValue));
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const toggleVisibility = () => {
    setIsVisible((prev) => !prev);
  };

  return (
    <Card className="relative overflow-hidden border-2 border-accent-pink/30 bg-gradient-to-br from-accent-pink/5 to-accent-purple/5 hover:shadow-lg hover:shadow-accent-pink/20 transition-all duration-300">
      {/* Decorative Icon Background */}
      <div className="absolute top-4 right-4 opacity-10">
        <img 
          src="/assets/generated/heartrate-icon.dim_256x256.png" 
          alt="" 
          className="w-32 h-32 object-contain"
        />
      </div>
      
      <CardHeader>
        <CardTitle className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-accent-pink/20">
              <Heart className="w-5 h-5 text-accent-pink animate-pulse" />
            </div>
            <span className="text-lg font-medium">Heart Rate</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={toggleVisibility}
            className="h-9 px-3 text-sm border-accent-pink/30 hover:bg-accent-pink/10 hover:border-accent-pink"
          >
            {isVisible ? 'Hide' : 'Show'}
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="relative z-10">
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-16 w-32" />
            <Skeleton className="h-4 w-40" />
          </div>
        ) : isVisible && heartRate !== null ? (
          <div className="space-y-3">
            <div className="text-5xl font-bold bg-gradient-to-br from-accent-pink to-accent-purple bg-clip-text text-transparent">
              {heartRate} <span className="text-2xl text-muted-foreground">BPM</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Last updated: {new Date().toLocaleTimeString()}
            </p>
          </div>
        ) : (
          <div className="py-8 text-center text-muted-foreground">
            <p>Heart rate hidden</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Droplets } from 'lucide-react';

export function HumidityDisplay() {
  const [isVisible, setIsVisible] = useState(true);
  const [humidity, setHumidity] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading and mock data (since backend doesn't have query function yet)
  useEffect(() => {
    const timer = setTimeout(() => {
      setHumidity(65.2);
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setHumidity((prev) => {
        if (prev === null) return null;
        const variation = (Math.random() - 0.5) * 2;
        const newValue = prev + variation;
        return Math.round(Math.max(0, Math.min(100, newValue)) * 10) / 10;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const toggleVisibility = () => {
    setIsVisible((prev) => !prev);
  };

  return (
    <Card className="relative overflow-hidden border-2 border-accent-cyan/30 bg-gradient-to-br from-accent-cyan/5 to-accent-green/5 hover:shadow-lg hover:shadow-accent-cyan/20 transition-all duration-300">
      {/* Decorative Icon Background */}
      <div className="absolute top-4 right-4 opacity-10">
        <img 
          src="/assets/generated/weather-icon.dim_256x256.png" 
          alt="" 
          className="w-32 h-32 object-contain hue-rotate-180"
        />
      </div>
      
      <CardHeader>
        <CardTitle className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-accent-cyan/20">
              <Droplets className="w-5 h-5 text-accent-cyan" />
            </div>
            <span className="text-lg font-medium">Humidity</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={toggleVisibility}
            className="h-9 px-3 text-sm border-accent-cyan/30 hover:bg-accent-cyan/10 hover:border-accent-cyan"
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
        ) : isVisible && humidity !== null ? (
          <div className="space-y-3">
            <div className="text-5xl font-bold bg-gradient-to-br from-accent-cyan to-accent-green bg-clip-text text-transparent">
              {humidity}%
            </div>
            <p className="text-sm text-muted-foreground">
              Last updated: {new Date().toLocaleTimeString()}
            </p>
          </div>
        ) : (
          <div className="py-8 text-center text-muted-foreground">
            <p>Humidity hidden</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

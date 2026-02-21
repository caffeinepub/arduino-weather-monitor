import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Thermometer } from 'lucide-react';

export function TemperatureDisplay() {
  const [isVisible, setIsVisible] = useState(true);
  const [unit, setUnit] = useState<'C' | 'F'>('C');
  const [temperature, setTemperature] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading and mock data (since backend doesn't have query function yet)
  useEffect(() => {
    const timer = setTimeout(() => {
      setTemperature(23.5);
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTemperature((prev) => {
        if (prev === null) return null;
        const variation = (Math.random() - 0.5) * 0.5;
        return Math.round((prev + variation) * 10) / 10;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const toggleUnit = () => {
    setUnit((prev) => (prev === 'C' ? 'F' : 'C'));
  };

  const toggleVisibility = () => {
    setIsVisible((prev) => !prev);
  };

  const displayTemp = temperature !== null
    ? unit === 'C'
      ? temperature
      : Math.round((temperature * 9) / 5 + 32)
    : null;

  return (
    <Card className="relative overflow-hidden border-2 border-accent-orange/30 bg-gradient-to-br from-accent-orange/5 to-accent-yellow/5 hover:shadow-lg hover:shadow-accent-orange/20 transition-all duration-300">
      {/* Decorative Icon Background */}
      <div className="absolute top-4 right-4 opacity-10">
        <img 
          src="/assets/generated/weather-icon.dim_256x256.png" 
          alt="" 
          className="w-32 h-32 object-contain"
        />
      </div>
      
      <CardHeader>
        <CardTitle className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-accent-orange/20">
              <Thermometer className="w-5 h-5 text-accent-orange" />
            </div>
            <span className="text-lg font-medium">Temperature</span>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleUnit}
              className="h-9 px-3 text-sm border-accent-orange/30 hover:bg-accent-orange/10 hover:border-accent-orange"
            >
              °{unit}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleVisibility}
              className="h-9 px-3 text-sm border-accent-orange/30 hover:bg-accent-orange/10 hover:border-accent-orange"
            >
              {isVisible ? 'Hide' : 'Show'}
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="relative z-10">
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-16 w-32" />
            <Skeleton className="h-4 w-40" />
          </div>
        ) : isVisible && displayTemp !== null ? (
          <div className="space-y-3">
            <div className="text-5xl font-bold bg-gradient-to-br from-accent-orange to-accent-yellow bg-clip-text text-transparent">
              {displayTemp}°{unit}
            </div>
            <p className="text-sm text-muted-foreground">
              Last updated: {new Date().toLocaleTimeString()}
            </p>
          </div>
        ) : (
          <div className="py-8 text-center text-muted-foreground">
            <p>Temperature hidden</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

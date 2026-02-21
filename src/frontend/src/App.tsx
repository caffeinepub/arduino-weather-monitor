import { useState } from 'react';
import { TemperatureDisplay } from './components/TemperatureDisplay';
import { HumidityDisplay } from './components/HumidityDisplay';
import { HeartRateDisplay } from './components/HeartRateDisplay';
import { LocationDisplay } from './components/LocationDisplay';
import { ArduinoCodeTemplate } from './components/ArduinoCodeTemplate';

function App() {
  const [location, setLocation] = useState('San Francisco, CA');

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-8">
          <h1 className="text-3xl font-semibold">Arduino Weather Monitor</h1>
          <p className="text-sm text-muted-foreground mt-1">Real-time sensor dashboard</p>
        </div>
      </header>

      {/* Hero Section with Gradient Background */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gradient-start via-gradient-mid to-gradient-end">
        <img 
          src="/assets/generated/hero-gradient.dim_1920x600.png" 
          alt="" 
          className="absolute inset-0 w-full h-full object-cover opacity-90 mix-blend-overlay"
        />
        <div className="relative container mx-auto px-6 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Real-Time IoT Monitoring
            </h2>
            <p className="text-lg md:text-xl text-white/90 mb-6">
              Track temperature, humidity, and heart rate data from your Arduino sensors
            </p>
            <div className="inline-block bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/30">
              <LocationDisplay location={location} onLocationChange={setLocation} />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Sensor Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <TemperatureDisplay />
            <HumidityDisplay />
            <HeartRateDisplay />
          </div>

          {/* Decorative Tech Pattern Section */}
          <div className="relative rounded-2xl overflow-hidden my-16">
            <img 
              src="/assets/generated/tech-pattern.dim_800x400.png" 
              alt="" 
              className="w-full h-48 object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-accent-purple/20 to-accent-cyan/20" />
          </div>

          {/* Arduino Integration Section */}
          <div className="mt-16">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold mb-2">Arduino Integration Template</h2>
              <p className="text-sm text-muted-foreground">
                Copy this code to your Arduino/NodeMCU and add your heart rate sensor reading logic
              </p>
            </div>
            <ArduinoCodeTemplate />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-auto">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} Arduino Weather Monitor</p>
            <p>
              Built with love using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== 'undefined' ? window.location.hostname : 'arduino-weather-monitor'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

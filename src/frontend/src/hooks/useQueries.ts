import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';

// Note: Backend currently only has submitSensorReading function
// No query function exists to retrieve sensor data
// This hook is prepared for when backend adds data retrieval

interface SensorData {
  temperature: number | null;
  humidity: number | null;
  heartRate: number | null;
}

export function useLatestSensorData() {
  const { actor, isFetching } = useActor();

  return useQuery<SensorData>({
    queryKey: ['sensorData'],
    queryFn: async () => {
      if (!actor) {
        return {
          temperature: null,
          humidity: null,
          heartRate: null,
        };
      }
      // Backend needs to implement a query function like:
      // return actor.getLatestSensorReading();
      // For now, returning null values
      return {
        temperature: null,
        humidity: null,
        heartRate: null,
      };
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5000, // Poll every 5 seconds for updates
  });
}

import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Nat "mo:core/Nat";



actor {
  type SensorData = {
    temperature : Float;
    humidity : Float;
    timestamp : Time.Time;
    heartRate : ?Nat;
  };

  let sensorEntries = Map.empty<Principal, SensorData>();

  // Store sensor reading from Arduino/NodeMCU device with optional heart rate
  public shared ({ caller }) func submitSensorReading(temperature : Float, humidity : Float, heartRate : ?Nat) : async () {
    let data : SensorData = {
      temperature;
      humidity;
      heartRate;
      timestamp = Time.now();
    };
    sensorEntries.add(caller, data);
  };
};

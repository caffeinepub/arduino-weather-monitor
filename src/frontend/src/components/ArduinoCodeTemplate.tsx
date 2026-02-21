import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export function ArduinoCodeTemplate() {
  const [copied, setCopied] = useState(false);

  const arduinoCode = `#include <ESP8266WiFi.h>
#include <ESP8266HTTPClient.h>
#include <WiFiClient.h>

// WiFi credentials
const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";

// Backend endpoint (replace with your canister URL)
const char* serverUrl = "https://YOUR_CANISTER_ID.ic0.app/submitSensorReading";

// DHT sensor setup (if using DHT11/DHT22)
#include <DHT.h>
#define DHTPIN D4
#define DHTTYPE DHT11
DHT dht(DHTPIN, DHTTYPE);

void setup() {
  Serial.begin(115200);
  
  // Initialize WiFi
  WiFi.begin(ssid, password);
  Serial.print("Connecting to WiFi");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\\nConnected to WiFi");
  
  // Initialize DHT sensor
  dht.begin();
}

void loop() {
  if (WiFi.status() == WL_CONNECTED) {
    WiFiClient client;
    HTTPClient http;
    
    // Read temperature and humidity
    float temperature = dht.readTemperature();
    float humidity = dht.readHumidity();
    
    // ============================================
    // INSERT YOUR HEART RATE SENSOR CODE HERE
    // ============================================
    // Example: Read from your heart rate sensor
    // int heartRate = readHeartRateSensor();
    // 
    // For MAX30102 sensor:
    // int heartRate = particleSensor.getHeartRate();
    //
    // For analog pulse sensor:
    // int heartRate = analogRead(A0);
    // heartRate = map(heartRate, 0, 1023, 60, 100);
    
    int heartRate = 0; // Replace with actual sensor reading
    
    // ============================================
    // END OF CUSTOM SENSOR CODE SECTION
    // ============================================
    
    // Prepare JSON payload
    String jsonPayload = "{";
    jsonPayload += "\\"temperature\\":" + String(temperature) + ",";
    jsonPayload += "\\"humidity\\":" + String(humidity) + ",";
    jsonPayload += "\\"heartRate\\":" + String(heartRate);
    jsonPayload += "}";
    
    // Send HTTP POST request
    http.begin(client, serverUrl);
    http.addHeader("Content-Type", "application/json");
    
    int httpResponseCode = http.POST(jsonPayload);
    
    if (httpResponseCode > 0) {
      Serial.print("HTTP Response code: ");
      Serial.println(httpResponseCode);
      String response = http.getString();
      Serial.println(response);
    } else {
      Serial.print("Error code: ");
      Serial.println(httpResponseCode);
    }
    
    http.end();
  } else {
    Serial.println("WiFi Disconnected");
  }
  
  // Wait 5 seconds before next reading
  delay(5000);
}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(arduinoCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium">Arduino Code Template</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopy}
            className="h-9 px-4"
          >
            {copied ? 'Copied!' : 'Copy Code'}
          </Button>
        </div>
        <div className="bg-muted rounded-md p-4 overflow-x-auto">
          <pre className="text-sm font-mono text-foreground whitespace-pre">
            {arduinoCode}
          </pre>
        </div>
        <div className="mt-4 p-4 bg-card border border-border rounded-md">
          <h4 className="text-sm font-medium mb-2">Instructions:</h4>
          <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
            <li>Replace WiFi credentials with your network details</li>
            <li>Update the serverUrl with your backend canister ID</li>
            <li>Add your heart rate sensor reading code in the marked section</li>
            <li>Install required libraries (ESP8266WiFi, DHT sensor library)</li>
            <li>Upload the code to your Arduino/NodeMCU board</li>
          </ol>
        </div>
      </CardContent>
    </Card>
  );
}

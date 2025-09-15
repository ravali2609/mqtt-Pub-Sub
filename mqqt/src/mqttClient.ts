import mqtt from 'mqtt';
import dotenv from 'dotenv';

dotenv.config();

const mqttClient = mqtt.connect(process.env.MQTT_BROKER!, {
  username: process.env.MQTT_USERNAME,
  password: process.env.MQTT_PASSWORD,
});

mqttClient.on('connect', () => {
  console.log(' MQTT Connected to broker');
});

mqttClient.on('error', (err) => {
  console.error('MQTT Connection Error:', err);
});

export { mqttClient };

// import { generateReply } from "./chatBot";
// import { mqttClient } from "./mqttClient";

// import dotenv from 'dotenv';

// dotenv.config();

// const topicIn = 'chat/incoming';
// const topicOut =  'chat/outgoing';

// mqttClient.subscribe(topicIn, () => {
//   console.log(` Subscribed to topic: ${topicIn}`);
// });

// mqttClient.on('message', (topic, message) => {
//   if (topic === topicIn) {
//     const userMessage = message.toString();
//     console.log(` Message received: ${userMessage}`);

//     const botReply = generateReply(userMessage);
//     mqttClient.publish(topicOut, botReply);
//     console.log(`Replied with: ${botReply}`);
//   }
// });




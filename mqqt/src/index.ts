import { mqttClient } from './mqttClient';
import { generateReply } from './chatBot';

const topicIn = 'chat/incoming';
const topicOut = 'chat/outgoing';

mqttClient.subscribe(topicIn, () => {
  console.log(`Subscribed to topic: ${topicIn}`);
});

mqttClient.on('message', async (topic, message) => {
  if (topic === topicIn) {
    try {
      const { user } = JSON.parse(message.toString());
      console.log(`Message from user: ${user}`);

      const replyText = await generateReply(user);

      const replyJson = JSON.stringify({
        bot: replyText,
      });

      mqttClient.publish(topicOut, replyJson);
      console.log(`Replied with: ${replyJson}`);
    } catch (err) {
      console.error(' Invalid JSON message:', message.toString());
    }
  }
});

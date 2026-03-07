const OpenAI = require("openai");
const searchKnowledge = require("./rag");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function chatWithAI(userMessage) {
  const context = searchKnowledge(userMessage);

  const completion = await client.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content: "You are a healthcare assistant. Answer safely and clearly."
      },
      {
        role: "system",
        content: context ? `Context: ${context}` : "No extra context."
      },
      {
        role: "user",
        content: userMessage
      }
    ]
  });

  return completion.choices[0].message.content;
}

module.exports = chatWithAI;

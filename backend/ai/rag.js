const knowledgeBase = require("./knowledgeBase");

function searchKnowledge(userMessage) {
  const lowerMsg = userMessage.toLowerCase();

  const matched = knowledgeBase.filter(kb =>
    lowerMsg.includes(kb.topic)
  );

  return matched.map(m => m.content).join(" ");
}

module.exports = searchKnowledge;

// Simple script to export the currently visible Gemini chat
// Just paste this in the console and run it

(async function() {
  console.log('🚀 Exporting current Gemini chat...');
  
  const messages = [];
  
  // Find all user messages
  const userMessages = document.querySelectorAll('user-query, USER-QUERY, [class*="user-query"]');
  console.log(`Found ${userMessages.length} user messages`);
  
  userMessages.forEach((msg, index) => {
    const text = msg.textContent?.trim();
    if (text) {
      messages.push({
        role: 'user',
        content: text,
        index: index
      });
    }
  });
  
  // Find all AI responses
  const aiMessages = document.querySelectorAll('model-response, MODEL-RESPONSE, [class*="model-response"]');
  console.log(`Found ${aiMessages.length} AI responses`);
  
  aiMessages.forEach((msg, index) => {
    const text = msg.textContent?.trim();
    if (text) {
      messages.push({
        role: 'assistant', 
        content: text,
        index: index
      });
    }
  });
  
  // Get chat title from first user message
  let title = 'Gemini Chat';
  if (messages.length > 0 && messages[0].role === 'user') {
    title = messages[0].content.substring(0, 50) + '...';
  }
  
  // Create export data
  const exportData = {
    title: title,
    messages: messages,
    exported_at: new Date().toISOString(),
    message_count: messages.length
  };
  
  // Download as JSON
  const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `gemini-chat-${Date.now()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  console.log(`✅ Exported ${messages.length} messages!`);
})();
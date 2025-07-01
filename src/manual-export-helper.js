// Manual Export Helper for Gemini Chats
// Instructions:
// 1. Open each chat you want to export in a new tab
// 2. Run this script in the console of each tab
// 3. It will download each chat as a separate JSON file
// 4. Use the combine-exports.js script to merge them all

async function exportCurrentChatManual() {
  console.log('🚀 Starting manual export of current chat...');
  
  const messages = [];
  
  // Scroll to load all messages
  console.log('📜 Scrolling to load all messages...');
  const scrollContainer = document.querySelector('.chat-history-scroll-container') ||
                         document.querySelector('#chat-history') ||
                         document.querySelector('.chat-history') ||
                         document.querySelector('infinite-scroller') ||
                         document.querySelector('main');
  
  if (scrollContainer) {
    for (let i = 0; i < 10; i++) {
      scrollContainer.scrollTo({ top: 0, behavior: 'auto' });
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    scrollContainer.scrollTo({ top: scrollContainer.scrollHeight, behavior: 'auto' });
  }
  
  // Extract messages
  const userQueries = document.querySelectorAll('user-query, USER-QUERY');
  const modelResponses = document.querySelectorAll('model-response, MODEL-RESPONSE');
  
  console.log(`Found ${userQueries.length} user queries and ${modelResponses.length} model responses`);
  
  // Extract user messages
  userQueries.forEach((userQuery, index) => {
    const queryTextElements = userQuery.querySelectorAll('.query-text-line, .query-text, p');
    let userText = '';
    const seenTexts = new Set();
    
    queryTextElements.forEach(element => {
      const text = element.textContent?.trim();
      if (text && !text.includes('Opens in a new window') && !seenTexts.has(text)) {
        seenTexts.add(text);
        userText += text + ' ';
      }
    });
    
    if (userText.trim()) {
      messages.push({
        role: 'user',
        content: userText.trim(),
        timestamp: new Date().toISOString(),
        index: index
      });
    }
  });
  
  // Extract model messages
  modelResponses.forEach((modelResponse, index) => {
    const messageContent = modelResponse.querySelector('message-content, MESSAGE-CONTENT');
    const markdownDiv = messageContent?.querySelector('.markdown');
    
    if (markdownDiv) {
      let assistantText = '';
      const processedElements = new Set();
      
      const paragraphs = markdownDiv.querySelectorAll('p');
      paragraphs.forEach(p => {
        const text = p.textContent?.trim();
        if (text && text.length > 5 && !processedElements.has(text)) {
          processedElements.add(text);
          assistantText += text + '\n\n';
        }
      });
      
      const listItems = markdownDiv.querySelectorAll('li');
      if (listItems.length > 0) {
        assistantText += '\n';
        listItems.forEach(li => {
          const text = li.textContent?.trim();
          if (text && text.length > 5 && !processedElements.has(text)) {
            processedElements.add(text);
            assistantText += '• ' + text + '\n';
          }
        });
      }
      
      assistantText = assistantText.trim();
      
      if (assistantText && assistantText.length > 20) {
        messages.push({
          role: 'assistant',
          content: assistantText,
          timestamp: new Date().toISOString(),
          index: index
        });
      }
    }
  });
  
  // Get title
  let title = 'Gemini Chat';
  if (messages.length > 0 && messages[0].role === 'user') {
    const firstMessage = messages[0].content;
    const words = firstMessage.split(' ').slice(0, 8).join(' ');
    if (words.length > 0) {
      title = words.length > 60 ? words.substring(0, 57) + '...' : words;
    }
  }
  
  // Convert to ChatGPT format
  const chatData = {
    id: 'manual-' + Date.now(),
    title: title,
    timestamp: new Date().toISOString(),
    url: window.location.href,
    messages: messages
  };
  
  const chatGPTFormat = convertToChatGPTFormat(chatData);
  
  // Download
  const jsonString = JSON.stringify([chatGPTFormat], null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = `gemini-chat-${title.replace(/[^a-z0-9]/gi, '-').toLowerCase()}-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  console.log(`✅ Exported chat with ${messages.length} messages: "${title}"`);
}

// ChatGPT format converter (same as in extension)
function generateChatGPTId() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c == 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

function convertToChatGPTFormat(geminiChat) {
  const conversationId = generateChatGPTId();
  const createTime = new Date(geminiChat.timestamp).getTime() / 1000;
  const updateTime = createTime + (geminiChat.messages.length * 60);
  
  const mapping = {};
  let currentNode = null;
  let previousNodeId = null;
  
  const rootId = generateChatGPTId();
  mapping[rootId] = {
    id: rootId,
    message: {
      id: rootId,
      author: { role: "system", name: null, metadata: {} },
      create_time: createTime,
      update_time: null,
      content: { content_type: "text", parts: [""] },
      status: "finished_successfully",
      end_turn: true,
      weight: 0.0,
      metadata: { is_visually_hidden_from_conversation: true },
      recipient: "all"
    },
    parent: null,
    children: []
  };
  
  previousNodeId = rootId;
  
  if (geminiChat.messages && geminiChat.messages.length > 0) {
    geminiChat.messages.forEach((message, index) => {
      const nodeId = generateChatGPTId();
      const messageTime = createTime + (index * 60);
      
      mapping[nodeId] = {
        id: nodeId,
        message: {
          id: nodeId,
          author: {
            role: message.role === 'user' ? 'user' : 'assistant',
            name: null,
            metadata: {}
          },
          create_time: messageTime,
          update_time: null,
          content: {
            content_type: "text",
            parts: [message.content]
          },
          status: "finished_successfully",
          end_turn: true,
          weight: 1.0,
          metadata: {
            finish_details: { type: "stop", stop_tokens: [100257] },
            is_complete: true,
            message_type: null,
            model_slug: "gpt-4o",
            default_model_slug: "gpt-4o",
            parent_id: previousNodeId
          },
          recipient: "all"
        },
        parent: previousNodeId,
        children: []
      };
      
      if (mapping[previousNodeId]) {
        mapping[previousNodeId].children.push(nodeId);
      }
      
      previousNodeId = nodeId;
      currentNode = nodeId;
    });
  }
  
  if (!currentNode) {
    currentNode = rootId;
  }
  
  return {
    async_status: 1,
    conversation_id: conversationId,
    conversation_origin: null,
    conversation_template_id: null,
    create_time: createTime,
    current_node: currentNode,
    default_model_slug: "gpt-4o",
    gizmo_id: null,
    id: conversationId,
    is_archived: false,
    mapping: mapping,
    moderation_results: [],
    plugin_ids: null,
    safe_urls: [],
    shouldRefresh: false,
    temporaryChat: false,
    title: geminiChat.title || "Exported Gemini Chat",
    update_time: updateTime,
    voice: null
  };
}

// Run the export
exportCurrentChatManual();
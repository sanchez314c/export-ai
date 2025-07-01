// Working Gemini Chat Exporter - Based on revivalstack implementation
// This version properly detects and exports all chats from the sidebar

let isReady = false;

function initialize() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      isReady = true;
    });
  } else {
    isReady = true;
  }
}

initialize();

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('Content script received message:', message);
  
  if (!isReady) {
    sendResponse({ success: false, error: 'Page not ready yet' });
    return;
  }
  
  try {
    if (message.action === 'exportCurrentChat') {
      exportCurrentChat().then(result => {
        sendResponse(result);
      }).catch(error => {
        sendResponse({ success: false, error: error.message });
      });
      return true;
      
    } else if (message.action === 'exportAllChats') {
      exportAllChatsWithNavigation().then(result => {
        sendResponse(result);
      }).catch(error => {
        sendResponse({ success: false, error: error.message });
      });
      return true;
    }
  } catch (error) {
    console.error('Content script error:', error);
    sendResponse({ success: false, error: error.message });
  }
});

async function exportCurrentChat() {
  try {
    chrome.runtime.sendMessage({ action: 'exportProgress', message: 'Analyzing chat structure...' });
    
    const chatData = await extractCurrentChatData();
    
    chrome.runtime.sendMessage({ action: 'exportProgress', message: 'Downloading file...' });
    
    await downloadAsJSON([chatData], 'gemini-current-chat');
    
    chrome.runtime.sendMessage({ action: 'exportComplete' });
    return { success: true };
    
  } catch (error) {
    console.error('Export current chat error:', error);
    chrome.runtime.sendMessage({ action: 'exportError', error: error.message });
    return { success: false, error: error.message };
  }
}

async function exportAllChatsWithNavigation() {
  try {
    console.log('🚀 Starting export all chats with navigation...');
    chrome.runtime.sendMessage({ action: 'exportProgress', message: 'Finding all chats in sidebar...' });
    
    const allChats = [];
    
    // First, get all chat links from the sidebar
    const chatElements = findAllChatElements();
    console.log(`Found ${chatElements.length} chats in sidebar`);
    
    if (chatElements.length === 0) {
      // If no sidebar chats found, just export current chat
      chrome.runtime.sendMessage({ action: 'exportProgress', message: 'No sidebar chats found, exporting current chat only...' });
      const currentChat = await extractCurrentChatData();
      allChats.push(currentChat);
    } else {
      // Save original URL to return to
      const originalUrl = window.location.href;
      
      // Process each chat by clicking on it
      for (let i = 0; i < chatElements.length; i++) {
        const chatElement = chatElements[i];
        const title = chatElement.querySelector('.conversation-title')?.textContent?.trim() || `Chat ${i + 1}`;
        
        chrome.runtime.sendMessage({ 
          action: 'exportProgress', 
          message: `Extracting chat ${i + 1} of ${chatElements.length}: ${title}` 
        });
        
        try {
          // Click on the chat to navigate to it
          console.log(`🔄 Clicking on chat: ${title}`);
          chatElement.click();
          
          // Wait for navigation and content to load
          await waitForChatToLoad();
          
          // Extract the chat data
          const chatData = await extractCurrentChatData();
          chatData.title = title; // Use sidebar title
          
          allChats.push(chatData);
          console.log(`✅ Successfully extracted chat: ${title}`);
          
          // Small delay between chats
          await new Promise(resolve => setTimeout(resolve, 500));
          
        } catch (error) {
          console.error(`❌ Failed to extract chat "${title}":`, error);
          // Add placeholder for failed extraction
          allChats.push({
            id: 'failed-chat-' + Date.now(),
            title: title,
            timestamp: new Date().toISOString(),
            url: window.location.href,
            type: 'extraction_failed',
            error: error.message,
            messages: []
          });
        }
      }
    }
    
    chrome.runtime.sendMessage({ action: 'exportProgress', message: 'Generating export file...' });
    
    await downloadAsJSON(allChats, 'gemini-all-chats');
    
    chrome.runtime.sendMessage({ action: 'exportComplete' });
    return { success: true };
    
  } catch (error) {
    console.error('Export all chats error:', error);
    chrome.runtime.sendMessage({ action: 'exportError', error: error.message });
    return { success: false, error: error.message };
  }
}

function findAllChatElements() {
  console.log('🔍 Looking for chat elements in sidebar...');
  
  // Based on the reference HTML, Gemini uses these selectors
  const selectors = [
    '[data-test-id="conversation"]', // Primary selector from reference
    'div[role="button"][data-test-id="conversation"]',
    '.conversation',
    '.conversation-items-container [role="button"]'
  ];
  
  let chatElements = [];
  
  for (const selector of selectors) {
    const elements = Array.from(document.querySelectorAll(selector));
    console.log(`Selector "${selector}" found ${elements.length} elements`);
    
    if (elements.length > 0) {
      // Filter out any that don't look like chat items
      chatElements = elements.filter(el => {
        const title = el.querySelector('.conversation-title')?.textContent?.trim();
        return title && title.length > 0;
      });
      
      if (chatElements.length > 0) {
        console.log(`✅ Found ${chatElements.length} valid chat elements`);
        break;
      }
    }
  }
  
  // Log the titles for debugging
  chatElements.forEach((el, i) => {
    const title = el.querySelector('.conversation-title')?.textContent?.trim();
    console.log(`Chat ${i + 1}: "${title}"`);
  });
  
  return chatElements;
}

async function waitForChatToLoad() {
  console.log('⏳ Waiting for chat to load...');
  
  // Wait for URL to change
  const startUrl = window.location.href;
  let attempts = 0;
  const maxAttempts = 20; // 10 seconds max
  
  while (attempts < maxAttempts) {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Check if messages are present
    const messages = document.querySelectorAll('user-query, model-response');
    if (messages.length > 0) {
      console.log('✅ Chat loaded with messages');
      // Extra wait for content to stabilize
      await new Promise(resolve => setTimeout(resolve, 1000));
      return;
    }
    
    attempts++;
  }
  
  console.warn('⚠️ Timeout waiting for chat to load');
}

async function extractCurrentChatData() {
  console.log('Extracting current chat data...');
  
  // Scroll to load all messages first
  await loadAllMessages();
  
  const messages = [];
  
  // Based on revivalstack's implementation for Gemini
  const messageItems = document.querySelectorAll('user-query, model-response');
  console.log(`Found ${messageItems.length} message elements`);
  
  let chatIndex = 1;
  
  for (const item of messageItems) {
    let author = '';
    let messageContentElem = null;
    
    const tagName = item.tagName.toLowerCase();
    
    if (tagName === 'user-query') {
      author = 'user';
      messageContentElem = item.querySelector('div.query-content') || item;
    } else if (tagName === 'model-response') {
      author = 'assistant';
      messageContentElem = item.querySelector('message-content') || item;
    }
    
    if (!messageContentElem) continue;
    
    const contentText = messageContentElem.innerText?.trim() || messageContentElem.textContent?.trim();
    
    if (contentText) {
      messages.push({
        role: author,
        content: contentText,
        timestamp: new Date().toISOString(),
        index: chatIndex
      });
      
      if (author === 'assistant') chatIndex++;
    }
  }
  
  // Get chat title
  let title = 'Gemini Chat';
  
  // Try to get title from sidebar if available
  const selectedChat = document.querySelector('[data-test-id="conversation"].selected .conversation-title');
  if (selectedChat && selectedChat.textContent?.trim()) {
    title = selectedChat.textContent.trim();
  } else if (messages.length > 0 && messages[0].role === 'user') {
    // Use first user message as title
    const firstMessage = messages[0].content;
    const words = firstMessage.split(' ').slice(0, 8).join(' ');
    if (words.length > 0) {
      title = words.length > 60 ? words.substring(0, 57) + '...' : words;
    }
  }
  
  const chatData = {
    id: 'chat-' + Date.now(),
    title: title,
    timestamp: new Date().toISOString(),
    url: window.location.href,
    messageCount: messages.filter(m => m.role === 'user').length,
    messages: messages
  };
  
  console.log(`Extracted chat with ${messages.length} messages: "${title}"`);
  return chatData;
}

async function loadAllMessages() {
  console.log('🔄 Loading all messages by scrolling...');
  
  // Find the main content area that contains messages
  const scrollContainer = document.querySelector('main') || 
                         document.querySelector('.chat-history') ||
                         document.querySelector('#chat-container') ||
                         document.body;
  
  let lastMessageCount = 0;
  let currentMessageCount = 0;
  let noChangeCount = 0;
  const maxScrollAttempts = 30;
  let scrollAttempts = 0;
  
  while (scrollAttempts < maxScrollAttempts) {
    const allMessages = document.querySelectorAll('user-query, model-response');
    currentMessageCount = allMessages.length;
    
    if (scrollAttempts % 5 === 0) {
      chrome.runtime.sendMessage({ 
        action: 'exportProgress', 
        message: `Loading messages... Found ${currentMessageCount} so far` 
      });
    }
    
    console.log(`📊 Scroll attempt ${scrollAttempts + 1}: Found ${currentMessageCount} messages`);
    
    if (currentMessageCount === lastMessageCount) {
      noChangeCount++;
      if (noChangeCount >= 3) {
        console.log('✅ No new messages loading, conversation fully loaded');
        break;
      }
    } else {
      noChangeCount = 0;
      lastMessageCount = currentMessageCount;
    }
    
    // Scroll to top to load older messages
    scrollContainer.scrollTo({
      top: 0,
      behavior: 'auto'
    });
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    scrollAttempts++;
  }
  
  // Scroll back to a reasonable position
  scrollContainer.scrollTo({
    top: scrollContainer.scrollHeight / 2,
    behavior: 'auto'
  });
  
  console.log(`✅ Finished loading. Total messages: ${currentMessageCount}`);
}

// ChatGPT format converter functions
function generateChatGPTId() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c == 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

function convertToChatGPTFormat(geminiChats) {
  if (Array.isArray(geminiChats) && geminiChats.length > 1) {
    return geminiChats.map(chat => convertSingleChatToChatGPT(chat));
  }
  
  const chat = Array.isArray(geminiChats) ? geminiChats[0] : geminiChats;
  return convertSingleChatToChatGPT(chat);
}

function convertSingleChatToChatGPT(geminiChat) {
  const conversationId = generateChatGPTId();
  const createTime = new Date(geminiChat.timestamp).getTime() / 1000;
  const updateTime = createTime + ((geminiChat.messages?.length || 0) * 60);
  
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

async function downloadAsJSON(data, filename) {
  return new Promise((resolve, reject) => {
    try {
      const chatGPTData = convertToChatGPTFormat(data);
      
      let exportData;
      if (Array.isArray(chatGPTData)) {
        exportData = chatGPTData;
      } else {
        exportData = [chatGPTData];
      }
      
      const jsonString = JSON.stringify(exportData, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      
      const a = document.createElement('a');
      a.href = url;
      a.download = `${filename}-${new Date().toISOString().split('T')[0]}.json`;
      a.style.display = 'none';
      
      document.body.appendChild(a);
      a.click();
      
      setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        resolve();
      }, 100);
      
    } catch (error) {
      reject(error);
    }
  });
}

console.log('Gemini Chat Exporter v3.0.0 loaded - Navigation-based extraction with sidebar support');
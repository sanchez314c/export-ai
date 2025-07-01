// Debug helper to analyze Gemini's page structure
// Paste this into the console to see what's available

console.log('🔍 GEMINI PAGE STRUCTURE ANALYSIS');
console.log('=====================================');

// Check all links on the page
const allLinks = Array.from(document.querySelectorAll('a'));
console.log(`Total links on page: ${allLinks.length}`);

// Filter for potential chat links
const chatLinks = allLinks.filter(link => {
  const href = link.href;
  const text = link.textContent?.trim();
  return href && text && text.length > 0 && !text.match(/^(New|Start|Menu|Settings|Help|Sign|Log)/i);
});

console.log(`\n📋 Potential chat links found: ${chatLinks.length}`);
chatLinks.forEach((link, i) => {
  console.log(`${i + 1}. "${link.textContent?.trim()}" - ${link.href}`);
});

// Check for Material Design components
console.log('\n🎨 Material Design Components:');
const matLists = document.querySelectorAll('mat-list, mat-nav-list, .mat-list, .mat-mdc-list');
console.log(`Found ${matLists.length} Material lists`);

// Check for any sidebar/navigation elements
console.log('\n📍 Navigation Elements:');
const navElements = document.querySelectorAll('nav, aside, [role="navigation"], .sidebar, .sidenav');
navElements.forEach(nav => {
  const links = nav.querySelectorAll('a');
  console.log(`Found nav element with ${links.length} links:`, nav);
});

// Look for conversation-like elements
console.log('\n💬 Conversation Elements:');
const conversationPatterns = [
  '[class*="conversation"]',
  '[class*="chat"]',
  '[class*="thread"]',
  '[class*="history"]',
  '[id*="conversation"]',
  '[id*="chat"]',
  '[data-*="conversation"]',
  '[aria-label*="conversation"]'
];

conversationPatterns.forEach(pattern => {
  const elements = document.querySelectorAll(pattern);
  if (elements.length > 0) {
    console.log(`Pattern "${pattern}" found ${elements.length} elements`);
    elements.forEach(el => {
      if (el.textContent?.trim() && el.textContent.trim().length < 100) {
        console.log(`  - "${el.textContent.trim().substring(0, 50)}..."`);
      }
    });
  }
});

// Check iframe content (if any)
console.log('\n🖼️ IFrames:');
const iframes = document.querySelectorAll('iframe');
console.log(`Found ${iframes.length} iframes`);

// Look for any clickable elements in the left 30% of the screen
console.log('\n👈 Left sidebar clickable elements:');
const allElements = document.querySelectorAll('*');
const leftClickables = [];

allElements.forEach(el => {
  const rect = el.getBoundingClientRect();
  if (rect.left < window.innerWidth * 0.3 && rect.width > 0 && rect.height > 0) {
    if (el.tagName === 'A' || el.onclick || el.style.cursor === 'pointer' || 
        el.getAttribute('role') === 'button' || el.getAttribute('role') === 'link') {
      const text = el.textContent?.trim();
      if (text && text.length > 5 && text.length < 100 && 
          !text.match(/^(New|Start|Menu|Settings|Help|Sign|Log|Google)/i)) {
        leftClickables.push({
          text: text,
          element: el,
          tag: el.tagName,
          href: el.href || 'no href'
        });
      }
    }
  }
});

console.log(`Found ${leftClickables.length} clickable elements in left sidebar:`);
leftClickables.forEach((item, i) => {
  console.log(`${i + 1}. [${item.tag}] "${item.text}" - ${item.href}`);
});

// Check for Shadow DOM
console.log('\n🌑 Shadow DOM Check:');
const elementsWithShadow = [];
document.querySelectorAll('*').forEach(el => {
  if (el.shadowRoot) {
    elementsWithShadow.push(el);
  }
});
console.log(`Found ${elementsWithShadow.length} elements with shadow roots`);

console.log('\n=====================================');
console.log('Copy this output and share it to debug the extension!');
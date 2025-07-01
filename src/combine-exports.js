// Combine multiple exported JSON files into one
// Usage: 
// 1. Put all your individual chat JSON files in one folder
// 2. Update the file names in the 'files' array below
// 3. Run this script in the browser console
// 4. It will download a combined JSON file

async function combineExports() {
  // UPDATE THESE FILE NAMES with your actual exported files
  const files = [
    'gemini-chat-example-1-2025-07-23.json',
    'gemini-chat-example-2-2025-07-23.json',
    'gemini-chat-example-3-2025-07-23.json',
    // Add more files as needed
  ];
  
  const allChats = [];
  
  console.log('📁 Select all your JSON files when prompted...');
  
  // Create file input
  const input = document.createElement('input');
  input.type = 'file';
  input.multiple = true;
  input.accept = '.json';
  
  input.onchange = async (e) => {
    const files = Array.from(e.target.files);
    console.log(`Selected ${files.length} files`);
    
    for (const file of files) {
      try {
        const text = await file.text();
        const data = JSON.parse(text);
        
        // Handle both array and single object formats
        if (Array.isArray(data)) {
          allChats.push(...data);
        } else {
          allChats.push(data);
        }
        
        console.log(`✅ Loaded ${file.name}`);
      } catch (error) {
        console.error(`❌ Error loading ${file.name}:`, error);
      }
    }
    
    if (allChats.length > 0) {
      // Download combined file
      const jsonString = JSON.stringify(allChats, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      
      const a = document.createElement('a');
      a.href = url;
      a.download = `gemini-all-chats-combined-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      console.log(`✅ Combined ${allChats.length} chats into one file`);
    } else {
      console.error('❌ No chats were loaded');
    }
  };
  
  input.click();
}

// Run it
combineExports();
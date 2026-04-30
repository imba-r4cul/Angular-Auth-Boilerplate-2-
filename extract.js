const fs = require('fs');
const path = require('path');

const content = fs.readFileSync('angular-21-auth-boilerplate.md', 'utf-8');
// Look for **Path: <path>** and then the next code block
const regex = /\*\*Path:\s*(.*?)\*\*[\s\S]*?```(?:typescript|html|json)?\n([\s\S]*?)```/g;

let count = 0;
let match;
while ((match = regex.exec(content)) !== null) {
    let filePath = match[1].trim();
    if (filePath.startsWith('/')) {
        filePath = filePath.substring(1);
    }
    
    // Some lines might have extra backticks or whatever, just write the content
    const fileContent = match[2];
    
    const fullPath = path.join(__dirname, filePath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, fileContent, 'utf-8');
    console.log('Created:', filePath);
    count++;
}

console.log(`\nSuccessfully created ${count} files from the boilerplate tutorial!`);

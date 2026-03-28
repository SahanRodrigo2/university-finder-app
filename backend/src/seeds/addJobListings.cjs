const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'expandedCareers.js');
let content = fs.readFileSync(filePath, 'utf8');

// Extract all career titles and categories
const careerPattern = /{\s*title: '([^']+)',\s*category: '([^']+)',[\s\S]*?jobOpenings: (\d+),/g;
let match;
const careers = [];

while ((match = careerPattern.exec(content)) !== null) {
  careers.push({ title: match[1], category: match[2] });
}

console.log(`Found ${careers.length} careers`);

// Add jobListings to each career that doesn't have it
careers.forEach(({ title, category }) => {
  // Pattern to find career without jobListings
  const pattern = new RegExp(
    `(title: '${title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}',[\\s\\S]*?jobOpenings: \\d+,)\\s*\\n(\\s*)(}|{)`,
    'g'
  );
  
  const replacement = `$1\n$2jobListings: generateJobListings('${title}', '${category}'),\n$2$3`;
  content = content.replace(pattern, replacement);
});

fs.writeFileSync(filePath, content, 'utf8');
console.log('Successfully added jobListings to all careers!');

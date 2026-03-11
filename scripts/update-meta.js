const fs = require('fs');
const path = require('path');
const glob = require('glob'); // Note: we'll use a simple recursive read since no glob is guaranteed

function walk(dir, results = []) {
  const list = fs.readdirSync(dir);
  for (let file of list) {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) walk(file, results);
    else if (file.endsWith('page.js')) results.push(file);
  }
  return results;
}

const pages = walk(path.join(__dirname, '../src/app/[country]/[locale]'));

for (const page of pages) {
  let content = fs.readFileSync(page, 'utf8');
  let originalContent = content;

  // Add import if needed
  if (!content.includes('getAlternateLinks')) {
    content = 'import { getAlternateLinks } from "@lib/seo";\n' + content;
  }

  // Replace alternates block (this will be a bit hacky with regex, but it's consistent)
  const alternatesRegex = /alternates:\s*{\s*canonical:\s*`https:\/\/ualliances.com\/\${country}\/\${locale}([^`]*)`,\s*languages:\s*{[^}]*},\s*},/gm;

  content = content.replace(alternatesRegex, (match, pathSuffix) => {
    return `alternates: {
      canonical: \`https://ualliances.com/\${country}/\${locale}${pathSuffix || ""}\`,
      ...getAlternateLinks('${pathSuffix || ""}').alternates,
    },`;
  });

  if (content !== originalContent) {
    fs.writeFileSync(page, content, 'utf8');
    console.log(`Updated ${page}`);
  }
}

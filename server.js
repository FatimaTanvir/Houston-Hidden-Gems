const express = require('express');
const path = require('path');
const gems = require('./data.js');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Helper function to read HTML templates
function readTemplate(filename) {
  const fs = require('fs');
  return fs.readFileSync(path.join(__dirname, 'views', filename), 'utf8');
}

// Helper function to replace placeholders in HTML
function replacePlaceholders(template, replacements) {
  let result = template;
  for (const [key, value] of Object.entries(replacements)) {
    result = result.replace(new RegExp(`{{${key}}}`, 'g'), value);
  }
  return result;
}

// Main page route - displays all gems
app.get('/', (req, res) => {
  let template = readTemplate('index.html');
  
  // Generate HTML for each gem card
  const gemsHTML = gems.map(gem => `
    <article class="gem-card" onclick="window.location.href='/gems/${gem.slug}'">
      <header>
        <h3>${gem.name}</h3>
        <p class="gem-meta">
          <span class="category">${gem.category}</span> • 
          <span class="neighborhood">${gem.neighborhood}</span> • 
          <span class="cost">${gem.cost_level}</span>
        </p>
      </header>
      <p class="gem-description">${gem.description.substring(0, 150)}...</p>
      <footer>
        <small>Click to explore →</small>
      </footer>
    </article>
  `).join('');

  const html = replacePlaceholders(template, {
    'gems-list': gemsHTML
  });

  res.send(html);
});

// Detail page route - shows individual gem
app.get('/gems/:slug', (req, res) => {
  const gem = gems.find(g => g.slug === req.params.slug);
  
  if (!gem) {
    // Redirect to 404 if gem not found
    return res.status(404).send(readTemplate('404.html'));
  }

  let template = readTemplate('detail.html');
  
  const html = replacePlaceholders(template, {
    'gem-name': gem.name,
    'gem-category': gem.category,
    'gem-neighborhood': gem.neighborhood,
    'gem-accessibility': gem.accessibility,
    'gem-cost': gem.cost_level,
    'gem-description': gem.description,
    'gem-best-time': gem.best_time,
    'gem-insider-tip': gem.insider_tip,
    'gem-image': gem.image_url,
    'gem-slug': gem.slug
  });

  res.send(html);
});

// 404 handler for any unmatched routes
app.get('*', (req, res) => {
  res.status(404).send(readTemplate('404.html'));
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Houston Hidden Gems server running at http://localhost:${PORT}`);
  console.log(`📍 Discover ${gems.length} amazing hidden spots around Houston!`);
});

const fs = require('fs');
const path = require('path');

// Read script.js to extract defaultProducts
const scriptContent = fs.readFileSync('script.js', 'utf8');

// Use regex to capture const defaultProducts = [ ... ];
const match = scriptContent.match(/const defaultProducts = (\[[\s\S]*?\]);/);
if (!match) {
  console.error("Could not find defaultProducts in script.js");
  process.exit(1);
}

const defaultProductsStr = match[1];
// Safely evaluate the array
const defaultProducts = eval(defaultProductsStr);

// Create products directory if it doesn't exist
const productsDir = path.join(__dirname, 'products');
if (!fs.existsSync(productsDir)) {
  fs.mkdirSync(productsDir);
}

// Read product.html template
const template = fs.readFileSync('product.html', 'utf8');

// Helper to escape HTML characters
function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

defaultProducts.forEach(prod => {
  let html = template;
  
  const title = prod.title || "تفاصيل المنتج | Home Textile Online";
  const desc = prod.desc || "تفاصيل المنتج - Home Textile Online";
  let image = prod.image || "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80";

  // If image is relative, make it absolute for facebook using Netlify url
  if (image && !image.startsWith("http://") && !image.startsWith("https://")) {
    image = `https://idyllic-cajeta-a491b6.netlify.app/${image.replace(/^\//, "")}`;
  }

  // Replace meta tags in HTML
  html = html.replace(
    '<meta property="og:title" content="تفاصيل المنتج | Home Textile Online">',
    `<meta property="og:title" content="${escapeHtml(title)}">`
  );
  html = html.replace(
    '<meta property="og:description" content="تفاصيل المنتج - Home Textile Online">',
    `<meta property="og:description" content="${escapeHtml(desc)}">`
  );
  html = html.replace(
    '<meta property="og:image" content="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80">',
    `<meta property="og:image" content="${escapeHtml(image)}">`
  );
  html = html.replace(
    '<meta property="og:url" content="">',
    `<meta property="og:url" content="https://idyllic-cajeta-a491b6.netlify.app/product.html?id=${prod.id}">`
  );

  // Twitter Card
  html = html.replace(
    '<meta name="twitter:title" content="تفاصيل المنتج | Home Textile Online">',
    `<meta name="twitter:title" content="${escapeHtml(title)}">`
  );
  html = html.replace(
    '<meta name="twitter:description" content="تفاصيل المنتج - Home Textile Online">',
    `<meta name="twitter:description" content="${escapeHtml(desc)}">`
  );
  html = html.replace(
    '<meta name="twitter:image" content="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80">',
    `<meta name="twitter:image" content="${escapeHtml(image)}">`
  );

  // Write product specific html file
  fs.writeFileSync(path.join(productsDir, `${prod.id}.html`), html);
  console.log(`Generated products/${prod.id}.html`);
});

// Create _redirects file
const redirectsContent = `/product.html  id=:id  /products/:id.html  200`;
fs.writeFileSync('_redirects', redirectsContent);
console.log("Generated _redirects file");

const fs = require('fs');
const path = require('path');

const posts = JSON.parse(fs.readFileSync('./posts.json', 'utf8'));
const today = new Date().toISOString().split('T')[0];

const todayPost = posts.find(p => p.date === today);

if (!todayPost) {
  console.log(`No post found for today: ${today}`);
  process.exit(0);
}

const repoUrl = 'https://raw.githubusercontent.com/pallasunitha/digiorbits-images/main';
const imageUrl = `${repoUrl}/images/${todayPost.image}`;

console.log(`Posting for ${today}:`);
console.log(`Image URL: ${imageUrl}`);
console.log(`Caption: ${todayPost.caption}`);

const IG_USER_ID = process.env.IG_USER_ID;
const META_PAGE_TOKEN = process.env.META_PAGE_TOKEN;

if (!IG_USER_ID || !META_PAGE_TOKEN) {
  console.log('Missing IG_USER_ID or META_PAGE_TOKEN secrets');
  process.exit(1);
}

async function postToInstagram() {
  const response = await fetch(`https://graph.facebook.com/v19.0/${IG_USER_ID}/media`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      image_url: imageUrl,
      caption: todayPost.caption,
      access_token: META_PAGE_TOKEN
    })
  });

  const data = await response.json();
  console.log('Media upload response:', data);

  if (data.id) {
    const publishResponse = await fetch(`https://graph.facebook.com/v19.0/${IG_USER_ID}/media_publish`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        creation_id: data.id,
        access_token: META_PAGE_TOKEN
      })
    });

    const publishData = await publishResponse.json();
    console.log('Publish response:', publishData);
  }
}

postToInstagram().catch(console.error);
#!/usr/bin/env node
/**
 * Generate branded 1080x1080 JPEG images for social media posts.
 * Uses node-canvas library for image generation.
 */

const { createCanvas, loadImage, registerFont } = require('canvas');
const fs = require('fs');
const path = require('path');

// Colors
const DEEP_NAVY = '#0f1937';
const ROYAL_BLUE = '#2d78c3';
const VIOLET = '#8a2be2';
const WHITE = '#ffffff';

// Image dimensions
const WIDTH = 1080;
const HEIGHT = 1080;

// Topics and headlines for rotation
const TOPICS = [
  { category: "web development", headline: "Build Fast, Build Secure" },
  { category: "digital marketing", headline: "Grow Your Digital Presence" },
  { category: "SEO", headline: "Rank Higher, Reach More" },
  { category: "IT training", headline: "Master Your Tech Skills" },
  { category: "ERP", headline: "Streamline Your Business" },
  { category: "small business", headline: "Thrive in Digital India" },
];

/**
 * Get headline for a given date based on topic rotation.
 */
function getHeadlineForDate(dateStr) {
  const day = parseInt(dateStr.split('-')[2]);
  const topicIdx = (day - 1) % TOPICS.length;
  return TOPICS[topicIdx].headline;
}

/**
 * Create a branded image card.
 */
function createImage(dateStr, headline, outputPath) {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');

  // Fill deep navy background
  ctx.fillStyle = DEEP_NAVY;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Draw top accent bar (royal blue)
  ctx.fillStyle = ROYAL_BLUE;
  ctx.fillRect(0, 0, WIDTH, 100);

  // Draw bottom accent bar (royal blue)
  ctx.fillRect(0, HEIGHT - 100, WIDTH, HEIGHT);

  // Draw violet accent line at bottom of headline bar
  ctx.strokeStyle = VIOLET;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 100);
  ctx.lineTo(WIDTH, 100);
  ctx.stroke();

  // Draw headline text centered
  ctx.fillStyle = WHITE;
  ctx.font = 'bold 64px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.fillText(headline, WIDTH / 2, 250);

  // Draw date
  ctx.font = '32px Arial, sans-serif';
  ctx.fillText(dateStr, WIDTH / 2, 400);

  // Draw "DigiOrbits" wordmark at bottom
  ctx.font = 'bold 48px Arial, sans-serif';
  ctx.fillStyle = ROYAL_BLUE;
  ctx.fillText('DigiOrbits', WIDTH / 2, HEIGHT - 60);

  // Save as JPEG with quality 90
  const buffer = canvas.toBuffer('image/jpeg', { quality: 0.9 });

  // Verify file size is under 5MB
  if (buffer.length > 5 * 1024 * 1024) {
    console.warn(`Warning: ${outputPath} exceeds 5MB (${(buffer.length / 1024 / 1024).toFixed(2)} MB)`);
  }

  fs.writeFileSync(outputPath, buffer);
  console.log(`Created: ${outputPath}`);
}

/**
 * Main function to generate all images.
 */
function main() {
  // Read posts.json
  const postsPath = path.join(__dirname, 'posts.json');
  const postsJson = fs.readFileSync(postsPath, 'utf8');
  const posts = JSON.parse(postsJson);

  // Create images directory
  const imagesDir = path.join(__dirname, 'images');
  if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir);
  }

  // Generate images
  for (const post of posts) {
    const dateStr = post.date;
    const headline = getHeadlineForDate(dateStr);
    const outputPath = path.join(imagesDir, `${dateStr}.jpg`);
    createImage(dateStr, headline, outputPath);
  }

  console.log(`\nGenerated ${posts.length} images successfully!`);
}

main();
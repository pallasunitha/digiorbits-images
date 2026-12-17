# digiorbits-images

Social media content queue and branded image generator for DigiOrbits.

## Files

- `posts.json` - 30-day social media content queue (date, caption, image filename)
- `images/` - Generated 1080x1080 JPEG images for each post
- `generate_images.py` - Python script to generate branded image cards

## How to Add More Posts

1. Edit `posts.json`:
   - Add new objects to the array with `"date"`, `"caption"`, and `"image"` fields
   - Dates must start from the day after the last entry (no gaps)
   - Captions should be 40-90 words, end with CTA to visit digiorbits.in, and include 6-8 hashtags

2. Re-run the generator:
   ```bash
   python generate_images.py
   ```
   or
   ```bash
   node generate_images.js
   ```

3. Verify:
   ```bash
   node -e "const data = require('./posts.json'); const fs = require('fs'); const images = fs.readdirSync('./images'); console.log('Matches:', data.every(p => images.includes(p.image)));"
   ```

## Image Design

- 1080x1080 JPEG at quality 90
- Deep navy background (#0f1937)
- Royal blue and violet accent colors
- White text with "DigiOrbits" wordmark at bottom
- Headline derived from topic rotation in the generator

## Topics (rotating)

1. Web Development
2. Digital Marketing
3. SEO
4. IT Training & Courses
5. ERP & Business Software
6. Small Business Growth (Bengaluru & India)
#!/usr/bin/env python3
"""Generate branded 1080x1080 JPEG images for social media posts using Pillow."""

import json
import os
from PIL import Image, ImageDraw, ImageFont

# Colors
DEEP_NAVY = (15, 25, 55)
ROYAL_BLUE = (45, 120, 195)
VIOLET = (138, 43, 226)
WHITE = (255, 255, 255)

# Image dimensions
WIDTH = 1080
HEIGHT = 1080

# Topics and headlines for rotation
TOPICS = [
    {"category": "web development", "headline": "Build Fast, Build Secure"},
    {"category": "digital marketing", "headline": "Grow Your Digital Presence"},
    {"category": "SEO", "headline": "Rank Higher, Reach More"},
    {"category": "IT training", "headline": "Master Your Tech Skills"},
    {"category": "ERP", "headline": "Streamline Your Business"},
    {"category": "small business", "headline": "Thrive in Digital India"},
]

def get_font(size, bold=False):
    """Get a font that ships with the system or DejaVu."""
    font_paths = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/dejavu/DejaVuSans.ttf",
        "/System/Library/Fonts/Helvetica.ttc",
        "/Library/Fonts/Arial.ttf",
        "C:/Windows/Fonts/arial.ttf",
        "C:/Windows/Fonts/arialbd.ttf",
    ]

    preferred_ends = ["DejaVuSans-Bold.ttf", "arialbd.ttf", "DejaVuSans.ttf", "arial.ttf"]

    for path in font_paths:
        if os.path.exists(path):
            try:
                if bold and "Bold" not in path and "bd" not in path:
                    for pe in preferred_ends:
                        if "DejaVu" in path and pe in path:
                            font_path = path.replace("DejaVuSans.ttf", pe)
                            if os.path.exists(font_path):
                                return ImageFont.truetype(font_path, size)
                return ImageFont.truetype(path, size)
            except:
                continue

    # Fallback to default font
    return ImageFont.load_default()

def get_headline_for_date(date_str):
    """Get the headline for a given date based on topic rotation."""
    day = int(date_str.split('-')[2])
    topic_idx = (day - 1) % len(TOPICS)
    return TOPICS[topic_idx]["headline"]

def create_image(date_str, headline, output_path):
    """Create a branded image card."""
    # Create image with deep navy background
    img = Image.new('RGB', (WIDTH, HEIGHT), DEEP_NAVY)
    draw = ImageDraw.Draw(img)

    # Get fonts
    headline_font = get_font(64, bold=True)
    body_font = get_font(32, bold=False)

    # Draw accent bars (top and bottom)
    draw.rectangle([0, 0, WIDTH, 100], fill=ROYAL_BLUE)
    draw.rectangle([0, HEIGHT - 100, WIDTH, HEIGHT], fill=ROYAL_BLUE)

    # Draw violet accent line at bottom of headline bar
    draw.line([(0, 100), (WIDTH, 100)], fill=VIOLET, width=3)

    # Draw headline text centered
    headline_bbox = draw.textbbox((0, 0), headline, font=headline_font)
    headline_width = headline_bbox[2] - headline_bbox[0]
    draw.text(((WIDTH - headline_width) / 2, 250), headline, fill=WHITE, font=headline_font)

    # Draw date
    date_bbox = draw.textbbox((0, 0), date_str, font=body_font)
    date_width = date_bbox[2] - date_bbox[0]
    draw.text(((WIDTH - date_width) / 2, 400), date_str, fill=WHITE, font=body_font)

    # Draw "DigiOrbits" wordmark at bottom
    brand_text = "DigiOrbits"
    brand_bbox = draw.textbbox((0, 0), brand_text, font=get_font(48, bold=True))
    brand_width = brand_bbox[2] - brand_bbox[0]
    draw.text(((WIDTH - brand_width) / 2, HEIGHT - 60), brand_text, fill=ROYAL_BLUE, font=get_font(48, bold=True))

    # Save with quality 90
    img.save(output_path, 'JPEG', quality=90, optimize=True)
    print(f"Created: {output_path}")

def main():
    # Read posts.json to get all dates and headlines
    with open('posts.json', 'r') as f:
        posts = json.load(f)

    # Create images directory if it doesn't exist
    os.makedirs('images', exist_ok=True)

    # Generate images
    for post in posts:
        date_str = post['date']
        headline = get_headline_for_date(date_str)
        output_path = f"images/{date_str}.jpg"
        create_image(date_str, headline, output_path)

    print(f"\nGenerated {len(posts)} images successfully!")

if __name__ == "__main__":
    main()
# Image Optimization Guide

## Current Issue
The website is experiencing slow image loading due to large `.jfif` files. 

## Recommended Solutions

### 1. Convert Images to WebP Format
WebP provides 25-35% better compression than JPEG while maintaining quality.

**Tools:**
- Online: https://squoosh.app/
- CLI: `cwebp input.jfif -q 80 -o output.webp`

### 2. Optimize Existing Images
- Use tools like TinyPNG, ImageOptim, or Squoosh
- Target file size: < 200KB per image
- Recommended dimensions: 800x600px for news cards

### 3. Implement Responsive Images
Use `srcset` for different screen sizes:
```html
<img 
  srcset="image-400.webp 400w, image-800.webp 800w"
  sizes="(max-width: 600px) 400px, 800px"
/>
```

### 4. Lazy Loading
Already implemented with Intersection Observer - images load as they enter viewport.

### 5. Image CDN
Consider using a CDN like Cloudinary or Imgix for automatic optimization.

## Quick Fix
Run this command to check image sizes:
```bash
dir public\assets\img\News\*.jfif /s
```

If images are > 500KB, compress them before deploying.


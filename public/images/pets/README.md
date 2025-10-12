# 🐾 Pet Images Directory

This directory contains all pet-related images and animations for the SelfCare Creature Tracker app.

## 📁 Directory Structure

```
public/images/pets/
├── eggs/                    # Egg images and animations
│   ├── sparkle-dragon-egg.png
│   ├── dreamy-unicorn-egg.png
│   ├── cosmic-phoenix-egg.png
│   ├── mystic-cat-egg.png
│   └── rainbow-butterfly-egg.png
├── sprites/                 # Pet sprite sheets and animations
│   ├── sparkle-dragon/
│   ├── dreamy-unicorn/
│   ├── cosmic-phoenix/
│   ├── mystic-cat/
│   └── rainbow-butterfly/
├── accessories/             # Pet accessories and customization
│   ├── hats/
│   ├── clothing/
│   ├── accessories/
│   └── backgrounds/
├── animations/              # Lottie animations and GIFs
│   ├── hatching/
│   ├── feeding/
│   ├── playing/
│   ├── evolving/
│   └── idle/
└── ui/                      # Pet UI elements
    ├── health-bars/
    ├── mood-indicators/
    └── level-badges/
```

## 🎨 Recommended File Formats

### For Animated Pets (Primary Recommendation):
- **Lottie JSON files** (`.json`) - Vector animations, lightweight, scalable
- **WebP with animation** (`.webp`) - Modern format, great compression
- **APNG** (`.png`) - Animated PNG, good browser support

### For Static Images:
- **WebP** (`.webp`) - Best compression and quality
- **PNG** (`.png`) - Transparent backgrounds, high quality
- **SVG** (`.svg`) - Vector graphics for icons and simple shapes

### For Sprite Sheets:
- **PNG sprite sheets** - Traditional 2D game approach
- **CSS animations** - For simple animations
- **Canvas-based animations** - For complex effects

## 🎭 Pet Animation Requirements

### Idle Animations:
- **Duration**: 2-4 seconds loop
- **Frame rate**: 12-24 FPS
- **Size**: 256x256px minimum
- **Format**: Lottie JSON or WebP

### Interaction Animations:
- **Feeding**: 1-2 seconds, happy expression
- **Playing**: 2-3 seconds, excited movement
- **Sleeping**: 4-6 seconds, gentle breathing
- **Evolving**: 3-5 seconds, transformation effect

### Mood-Based Animations:
- **Happy**: Bouncing, smiling, bright colors
- **Sad**: Drooping, dim colors, slow movement
- **Excited**: Fast movement, sparkles, energetic
- **Calm**: Gentle swaying, peaceful colors

## 🎨 Design Guidelines

### Color Palette:
- **Primary**: Bright, cheerful colors
- **Secondary**: Complementary pastels
- **Accent**: Magical sparkles and glows
- **Transparency**: Use alpha channels for overlays

### Style Consistency:
- **Art style**: Cute, friendly, magical
- **Proportions**: Slightly chibi/cute style
- **Details**: Simple but expressive
- **Shading**: Soft, rounded shadows

### Accessibility:
- **High contrast** for visibility
- **Clear silhouettes** for recognition
- **Consistent sizing** across all pets
- **Color-blind friendly** palettes

## 📱 Cross-Platform Considerations

### Web:
- **Lottie animations** work best
- **WebP** for static images
- **CSS animations** for simple effects
- **Canvas** for complex interactions

### Mobile (Android/iOS):
- **Lottie** for consistent animations
- **Native animation libraries** for performance
- **Optimized file sizes** for mobile data
- **Retina display support**

## 🚀 Performance Optimization

### File Size Limits:
- **Lottie files**: < 100KB per animation
- **WebP images**: < 50KB per image
- **Sprite sheets**: < 200KB per sheet
- **Total pet assets**: < 1MB per pet

### Loading Strategy:
- **Lazy loading** for unused pets
- **Preloading** for active pets
- **Compression** for all assets
- **CDN delivery** for production

## 🛠️ Asset Creation Tools

### Animation Software:
- **After Effects** → Lottie export
- **Blender** → 3D to 2D animations
- **Adobe Animate** → WebP export
- **LottieFiles** → Online Lottie editor

### Image Editing:
- **Photoshop** → WebP export
- **GIMP** → Free alternative
- **Figma** → Vector graphics
- **Canva** → Quick designs

### Optimization Tools:
- **Squoosh** → Google's image optimizer
- **TinyPNG** → PNG compression
- **LottieFiles** → Lottie optimization
- **WebP Converter** → Format conversion

## 📋 Asset Checklist

### For Each Pet:
- [ ] Egg image (static)
- [ ] Idle animation (2-4s loop)
- [ ] Feeding animation (1-2s)
- [ ] Playing animation (2-3s)
- [ ] Sleeping animation (4-6s)
- [ ] Evolving animation (3-5s)
- [ ] Mood variations (happy/sad/excited/calm)
- [ ] Level-up effects
- [ ] Accessory slots (hat, clothing, etc.)

### Quality Assurance:
- [ ] File sizes optimized
- [ ] Cross-platform compatibility
- [ ] Accessibility compliance
- [ ] Performance tested
- [ ] Brand consistency
- [ ] User feedback incorporated

## 🎯 Next Steps

1. **Create base pet designs** in your preferred tool
2. **Export animations** in Lottie format
3. **Optimize file sizes** for web delivery
4. **Test across platforms** (web, mobile)
5. **Implement in app** with React components
6. **Gather user feedback** and iterate

Remember: Start simple and iterate based on user feedback! 🚀

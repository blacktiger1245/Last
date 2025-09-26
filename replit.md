# Shanta Somali RP Server Website

## Overview

This is a static website for the Shanta Somali roleplay gaming server. The project is built as a single-page application using vanilla HTML, CSS, and JavaScript. It features a responsive navigation system with multiple content sections including Home, About Us, Rules, and Contact pages. The website uses a dark gaming-themed design with blue accent colors and background imagery to create an immersive experience for the gaming community.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Single Page Application (SPA)**: Uses vanilla JavaScript to dynamically show/hide content sections without page reloads
- **Component-based Structure**: Modular navigation system with reusable page components
- **Responsive Design**: Mobile-first approach with hamburger menu for smaller screens
- **State Management**: Simple JavaScript-based state management for active page tracking

### Styling and UI
- **CSS Architecture**: Custom CSS with utility classes and component-specific styling
- **Design System**: Consistent color scheme using dark backgrounds (#0f1419, #1a2332) with blue accents (#2196F3)
- **Visual Effects**: Backdrop blur effects, gradients, and opacity overlays for depth
- **Icon Integration**: Font Awesome icons for navigation and UI elements

### Navigation System
- **Dynamic Routing**: JavaScript-based page switching using data attributes
- **Menu Management**: Toggle-based mobile navigation with overlay system
- **Active State Tracking**: Visual feedback for current page selection

### Performance Considerations
- **Static Assets**: All resources served as static files for fast loading
- **Minimal Dependencies**: Only external dependency is Font Awesome CDN
- **Optimized Images**: Background images with proper sizing and positioning

## External Dependencies

### CDN Services
- **Font Awesome 6.0.0**: Icon library served from cdnjs.cloudflare.com for navigation icons and UI elements

### Static Assets
- **Logo Image**: shanta.png - Main logo for the gaming server
- **Background Image**: background.png - Decorative background imagery with low opacity overlay

### Browser APIs
- **DOM Manipulation**: Standard web APIs for element selection and event handling
- **CSS Features**: Modern CSS properties including backdrop-filter, gradients, and flexbox
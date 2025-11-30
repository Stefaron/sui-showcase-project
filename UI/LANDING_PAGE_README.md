# aceGOLD Landing Page

A modern, feature-rich landing page for the aceGOLD project built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Features

### 🎨 Modern UI/UX
- **Smooth Animations**: Powered by Framer Motion for engaging user interactions
- **Responsive Design**: Fully responsive across all device sizes
- **Dark Mode Support**: Automatic theme switching based on system preferences
- **Beautiful Gradients**: Eye-catching gradient backgrounds and text effects
- **Custom Icons**: Using Lucide React for consistent, modern iconography

### 🚀 Key Sections

1. **Hero Section**
   - Animated blob backgrounds
   - Compelling headline and subheadline
   - Dual CTAs (Launch App & Learn More)
   - Real-time statistics display

2. **Features Section**
   - 6 feature cards with icons
   - Staggered animations on scroll
   - Hover effects for better engagement

3. **How It Works**
   - 3-step visual process
   - Connected step indicators
   - Clear, concise explanations

4. **Benefits Section**
   - Checklist of key benefits
   - Live stats dashboard mockup
   - Split layout for visual appeal

5. **CTA Section**
   - Prominent call-to-action
   - Multiple conversion paths
   - Trust indicators

6. **Footer**
   - Multi-column layout
   - Social links
   - Navigation links

### 🔗 Navigation
- **Fixed navbar** with scroll detection
- **Smooth scrolling** to sections
- **Mobile-friendly** hamburger menu
- **Wallet connect** button in navbar
- **Launch App** button routes to `/dashboard`

## File Structure

```
UI/
├── app/
│   ├── page.tsx              # Landing page (new)
│   ├── dashboard/
│   │   └── page.tsx          # Main app (moved from root)
│   ├── layout.tsx            # Updated with better fonts and metadata
│   ├── globals.css           # Enhanced with custom animations
│   └── providers.tsx         # Sui wallet providers
├── components/
│   ├── Navbar.tsx            # Fixed navigation bar (new)
│   ├── Hero.tsx              # Hero section component (new)
│   ├── FeatureCard.tsx       # Reusable feature card (new)
│   └── WalletConnect.tsx     # Wallet connection button (existing)
```

## Tech Stack

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library
- **Lucide React**: Icon library
- **@mysten/dapp-kit**: Sui wallet integration
- **Plus Jakarta Sans**: Modern Google Font

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to `http://localhost:3000`

## Key Components

### Navbar
- Sticky navigation with blur effect on scroll
- Mobile responsive menu
- Wallet connect integration
- Smooth scroll to sections

### Hero
- Animated gradient backgrounds
- Badge with "Built on Sui Blockchain"
- Dual CTAs with hover effects
- Statistics grid

### FeatureCard
- Reusable component with icon, title, description
- Scroll-triggered animations
- Hover effects with border glow

## Customization

### Colors
The landing page uses an amber/gold color scheme. To customize:
- Main gradient: `from-amber-600 to-yellow-600`
- Accent colors: Defined in Tailwind config
- Dark mode variants included

### Content
Update content in:
- `app/page.tsx` - Main landing page content
- `components/Hero.tsx` - Hero section text
- `app/layout.tsx` - SEO metadata

### Animations
Custom animations defined in:
- `app/globals.css` - Blob animation keyframes
- Framer Motion variants in components

## Routes

- `/` - Landing page
- `/dashboard` - Main application (with wallet features)

## Wallet Integration

The landing page includes wallet connectivity using @mysten/dapp-kit:
- Connect button in navbar
- Supports all major Sui wallets
- Auto-connect on return visits
- Testnet configuration

## Performance

- **Fast loading**: Optimized Next.js 14 build
- **Lazy animations**: Only animate elements when in viewport
- **Optimized images**: Next.js automatic optimization
- **Font optimization**: Google Fonts with next/font

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Future Enhancements

Potential additions:
- Blog/news section
- Token price chart integration
- Real-time TVL from blockchain
- Testimonials section
- FAQ accordion
- Newsletter signup

## License

Built for the aceGOLD project on Sui blockchain.
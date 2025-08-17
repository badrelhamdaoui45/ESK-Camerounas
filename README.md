# ESK Cameroun

A modern Next.js application for ESK Cameroun.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/yourusername/esk-cameroun.git
cd esk-cameroun

# Install dependencies
npm install

# Run development server
npm run dev
```

The application will be available at `http://localhost:9002`

## 🏗️ Building for Production

```bash
# Build the application
npm run build

# Export static files
npm run export

# Or do both at once
npm run build:export
```

## 🌐 Deployment to GitHub Pages

This project is configured for automatic deployment to GitHub Pages using GitHub Actions.

### Automatic Deployment (Recommended)
1. Push your code to the `main` or `master` branch
2. GitHub Actions will automatically build and deploy to GitHub Pages
3. Your site will be available at `https://yourusername.github.io/esk-cameroun`

### Manual Deployment
```bash
# Deploy to GitHub Pages
npm run deploy

# Clean deploy (removes old files)
npm run deploy:clean
```

### GitHub Pages Configuration
- **Source**: GitHub Actions
- **Branch**: `gh-pages` (automatically created)
- **Base Path**: `/esk-cameroun`

## 📁 Project Structure

```
esk-cameroun/
├── src/                    # Source code
├── public/                 # Static assets
├── .github/workflows/      # GitHub Actions
├── next.config.ts          # Next.js configuration
└── package.json            # Dependencies and scripts
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build the application
- `npm run export` - Export static files
- `npm run build:export` - Build and export
- `npm run deploy` - Deploy to GitHub Pages
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## 🔧 Configuration

The project is configured with:
- **Next.js 15** with static export
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **GitHub Pages** deployment ready
- **Base path** configured for repository name

## 📝 Notes

- Images are configured as unoptimized for GitHub Pages compatibility
- The base path is set to `/esk-cameroun` to match the repository name
- Static export is enabled for GitHub Pages deployment

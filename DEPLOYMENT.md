# 🚀 GitHub Pages Deployment Guide

This guide will walk you through deploying your ESK Cameroun project to GitHub Pages.

## Prerequisites

1. **GitHub Account**: Make sure you have a GitHub account
2. **Repository**: Your project should be in a GitHub repository
3. **Node.js**: Version 18 or higher installed locally

## Step 1: Enable GitHub Pages

1. Go to your GitHub repository
2. Click on **Settings** tab
3. Scroll down to **Pages** section in the left sidebar
4. Under **Source**, select **GitHub Actions**
5. Click **Configure** if prompted

## Step 2: Push Your Code

The GitHub Actions workflow will automatically deploy when you push to the main branch:

```bash
# Add all changes
git add .

# Commit your changes
git commit -m "Configure GitHub Pages deployment"

# Push to main branch
git push origin main
```

## Step 3: Monitor Deployment

1. Go to your repository on GitHub
2. Click on **Actions** tab
3. You should see a "Deploy to GitHub Pages" workflow running
4. Wait for it to complete (usually takes 2-5 minutes)

## Step 4: Access Your Site

Once deployment is complete, your site will be available at:
```
https://yourusername.github.io/esk-cameroun
```

## Manual Deployment (Optional)

If you prefer to deploy manually:

```bash
# Install dependencies
npm install

# Build and export
npm run build:export

# Deploy to GitHub Pages
npm run deploy
```

## Troubleshooting

### Common Issues

1. **Build Fails**: Check the Actions tab for error messages
2. **Site Not Loading**: Ensure the base path is correct in `next.config.ts`
3. **Images Not Showing**: Verify `images.unoptimized: true` is set

### Check Configuration

Make sure your `next.config.ts` has:
```typescript
output: 'export',
basePath: '/esk-cameroun',
assetPrefix: '/esk-cameroun/',
images: {
  unoptimized: true
}
```

### Verify Package.json Scripts

Ensure you have these scripts:
```json
{
  "scripts": {
    "build:export": "next build && next export",
    "deploy": "npm run build:export && gh-pages -d out"
  }
}
```

## Updating Your Site

To update your deployed site:
1. Make your changes locally
2. Commit and push to main branch
3. GitHub Actions will automatically redeploy

## Need Help?

- Check the [GitHub Actions documentation](https://docs.github.com/en/actions)
- Review the [GitHub Pages documentation](https://docs.github.com/en/pages)
- Check the Actions tab in your repository for detailed logs

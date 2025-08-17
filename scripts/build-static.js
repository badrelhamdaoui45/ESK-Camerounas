const fs = require('fs');
const path = require('path');

// Files to temporarily rename during build
const aiFiles = [
  'src/app/api/genkit',
  'src/ai',
];

// Function to rename directory
function renameDir(oldPath, newPath) {
  if (fs.existsSync(oldPath)) {
    if (fs.existsSync(newPath)) {
      fs.rmSync(newPath, { recursive: true, force: true });
    }
    fs.renameSync(oldPath, newPath);
    console.log(`Renamed ${oldPath} to ${newPath}`);
  }
}

// Function to restore directory
function restoreDir(oldPath, newPath) {
  if (fs.existsSync(oldPath)) {
    if (fs.existsSync(newPath)) {
      fs.rmSync(newPath, { recursive: true, force: true });
    }
    fs.renameSync(oldPath, newPath);
    console.log(`Restored ${oldPath} from ${newPath}`);
  }
}

// Main build process
async function buildStatic() {
  console.log('🚀 Starting static build for GitHub Pages...');
  
  try {
    // Step 1: Temporarily rename AI files
    console.log('📁 Temporarily renaming AI files...');
    aiFiles.forEach(file => {
      const tempName = file + '.temp';
      renameDir(file, tempName);
    });

    // Step 2: Copy static config
    console.log('⚙️ Using static export configuration...');
    if (fs.existsSync('next.config.static.ts')) {
      fs.copyFileSync('next.config.static.ts', 'next.config.ts');
    }

    // Step 3: Run build
    console.log('🔨 Running Next.js build...');
    const { execSync } = require('child_process');
    execSync('next build', { stdio: 'inherit' });

    // Step 4: Run export
    console.log('📤 Running static export...');
    execSync('next export', { stdio: 'inherit' });

    console.log('✅ Static build completed successfully!');
    
  } catch (error) {
    console.error('❌ Build failed:', error.message);
    process.exit(1);
  } finally {
    // Step 5: Restore AI files
    console.log('📁 Restoring AI files...');
    aiFiles.forEach(file => {
      const tempName = file + '.temp';
      restoreDir(tempName, file);
    });

    // Step 6: Restore original config
    if (fs.existsSync('next.config.ts.backup')) {
      fs.copyFileSync('next.config.ts.backup', 'next.config.ts');
    }
    
    console.log('🎉 Build process completed!');
  }
}

// Run the build
buildStatic();

/**
 * Automated Pre-Deployment Verification Script for Vercel CLI (`vercel deploy`)
 * Reference: https://vercel.com/docs/cli/deploy
 *
 * Checks:
 * 1. vercel.json schema, buildCommand, installCommand, outputDirectory, and SPA rewrite rules
 * 2. .npmrc & package.json peer dependency alignment (vite@8 + esbuild@^0.28.2)
 * 3. .vercelignore & .gitignore exclusions (.vercel, Windows installer outputs)
 * 4. Hybrid Storage Adapter static CDN edge fallback
 * 5. TypeScript compilation (`npm run lint`)
 * 6. Production static bundle generation (`npm run build`) & ./dist artifact verification
 */
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
let hasErrors = false;

function pass(msg) {
  console.log(`  [PASS] ${msg}`);
}

function fail(msg) {
  console.error(`  [FAIL] ${msg}`);
  hasErrors = true;
}

console.log('==============================================================');
console.log(' Vercel CLI Pre-Deployment Verification Check');
console.log(' Docs: https://vercel.com/docs/cli/deploy');
console.log('==============================================================\n');

// 1. Validate vercel.json
console.log('1. Checking vercel.json configuration...');
const vercelJsonPath = path.join(ROOT, 'vercel.json');
if (!fs.existsSync(vercelJsonPath)) {
  fail('vercel.json is missing in project root.');
} else {
  try {
    const config = JSON.parse(fs.readFileSync(vercelJsonPath, 'utf-8'));
    if (config.buildCommand === 'npm run build') {
      pass('vercel.json buildCommand is set to "npm run build"');
    } else {
      fail(`Unexpected buildCommand in vercel.json: ${config.buildCommand}`);
    }

    if (
      typeof config.installCommand === 'string' &&
      config.installCommand.includes('--legacy-peer-deps')
    ) {
      pass(`vercel.json installCommand includes --legacy-peer-deps ("${config.installCommand}")`);
    } else {
      fail('vercel.json installCommand should include "--legacy-peer-deps" to prevent ERESOLVE');
    }

    if (config.outputDirectory === 'dist') {
      pass('vercel.json outputDirectory is set to "dist"');
    } else {
      fail(`Unexpected outputDirectory in vercel.json: ${config.outputDirectory}`);
    }

    if (Array.isArray(config.rewrites) && config.rewrites.length > 0) {
      pass('vercel.json SPA rewrite rules configured');
    } else {
      fail('vercel.json is missing SPA rewrite rules');
    }
  } catch (err) {
    fail(`vercel.json is not valid JSON: ${err.message}`);
  }
}

// 2. Validate .npmrc and package.json peer dependencies (vite + esbuild)
console.log('\n2. Checking .npmrc & package.json peer dependency alignment...');
const npmrcPath = path.join(ROOT, '.npmrc');
if (fs.existsSync(npmrcPath)) {
  const npmrc = fs.readFileSync(npmrcPath, 'utf-8');
  if (npmrc.includes('legacy-peer-deps=true')) {
    pass('.npmrc sets legacy-peer-deps=true');
  } else {
    fail('.npmrc is missing legacy-peer-deps=true');
  }
} else {
  fail('.npmrc file is missing');
}

const pkgJsonPath = path.join(ROOT, 'package.json');
if (fs.existsSync(pkgJsonPath)) {
  const pkg = JSON.parse(fs.readFileSync(pkgJsonPath, 'utf-8'));
  const esbuildRange =
    pkg.devDependencies?.esbuild || pkg.dependencies?.esbuild || '';
  if (esbuildRange.includes('0.27') || esbuildRange.includes('0.28')) {
    pass(`package.json esbuild ("${esbuildRange}") aligns with vite@8 peerDependency ("^0.27.0 || ^0.28.0")`);
  } else {
    fail(
      `package.json esbuild ("${esbuildRange}") conflicts with vite@8 peerOptional esbuild@"^0.27.0 || ^0.28.0"`
    );
  }
}

// 3. Validate .vercelignore & .gitignore
console.log('\n3. Checking .vercelignore and .gitignore...');
const vercelIgnorePath = path.join(ROOT, '.vercelignore');
if (!fs.existsSync(vercelIgnorePath)) {
  fail('.vercelignore is missing.');
} else {
  const ignoreContent = fs.readFileSync(vercelIgnorePath, 'utf-8');
  if (ignoreContent.includes('release-win') && ignoreContent.includes('dist-win')) {
    pass('.vercelignore excludes Windows desktop build directories (release-win, dist-win)');
  } else {
    fail('.vercelignore should exclude release-win and dist-win to speed up Vercel CLI uploads');
  }
}

const gitIgnorePath = path.join(ROOT, '.gitignore');
if (fs.existsSync(gitIgnorePath)) {
  const gitIgnore = fs.readFileSync(gitIgnorePath, 'utf-8');
  if (gitIgnore.includes('.vercel')) {
    pass('.gitignore excludes .vercel local CLI state folder');
  } else {
    fail('.gitignore is missing .vercel entry');
  }
}

// 4. Validate Hybrid Storage Adapter for Vercel Edge/Static compatibility
console.log('\n4. Checking Hybrid Storage Adapter for static CDN edge fallback...');
const adapterPath = path.join(ROOT, 'src', 'services', 'storageAdapter.ts');
if (fs.existsSync(adapterPath)) {
  const adapterCode = fs.readFileSync(adapterPath, 'utf-8');
  if (
    adapterCode.includes('browser-static') &&
    adapterCode.includes("contentType.includes('application/json')")
  ) {
    pass('Hybrid storage adapter safely falls back to browser-static (localStorage) on Vercel Edge');
  } else {
    fail('storageAdapter.ts is missing content-type verification for static SPA hosts');
  }
} else {
  fail('src/services/storageAdapter.ts not found');
}

// 5. Run TypeScript Type Check
console.log('\n5. Running TypeScript validation (tsc --noEmit)...');
try {
  execSync('npm run lint', { stdio: 'pipe', cwd: ROOT });
  pass('TypeScript type check passed with 0 errors');
} catch (err) {
  fail(`TypeScript validation failed:\n${err.stdout?.toString() || err.message}`);
}

// 6. Run Production Vite Build & Audit ./dist
console.log('\n6. Running production build (npm run build) & auditing ./dist...');
try {
  execSync('npm run build', { stdio: 'pipe', cwd: ROOT });
  pass('Vite production build succeeded');
} catch (err) {
  fail(`Production build failed:\n${err.stdout?.toString() || err.message}`);
}

const distDir = path.join(ROOT, 'dist');
const distIndex = path.join(distDir, 'index.html');
const distAssets = path.join(distDir, 'assets');

if (fs.existsSync(distIndex)) {
  pass('dist/index.html exists');
} else {
  fail('dist/index.html is missing after build');
}

if (fs.existsSync(distAssets)) {
  const assetFiles = fs.readdirSync(distAssets);
  const totalBytes = assetFiles.reduce((acc, file) => {
    const stat = fs.statSync(path.join(distAssets, file));
    return acc + stat.size;
  }, 0);
  const totalKB = (totalBytes / 1024).toFixed(1);
  pass(`dist/assets contains ${assetFiles.length} bundled asset(s) (${totalKB} KB total)`);
} else {
  fail('dist/assets directory is missing after build');
}

console.log('\n==============================================================');
if (hasErrors) {
  console.error(' RESULT: FAILED — Fix the issues above before running `vercel deploy`.');
  console.log('==============================================================');
  process.exit(1);
} else {
  console.log(' RESULT: ALL VERCEL PRE-DEPLOYMENT CHECKS PASSED');
  console.log(' Ready to deploy with Vercel CLI:');
  console.log('   • Preview Deployment:    npx vercel deploy');
  console.log('   • Production Deployment: npx vercel deploy --prod');
  console.log('   • Prebuilt Deployment:   npx vercel build && npx vercel deploy --prebuilt');
  console.log('==============================================================');
}

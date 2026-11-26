/**
 * Build script para Render Static Site (cross-platform)
 * Permite injetar a URL da API via variável de ambiente API_URL
 * Uso no Render: Build Command = npm run build:render
 * Variável de ambiente no Render: API_URL=https://seu-backend.onrender.com/api
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🔧 Building Angular app for Render...');

// API_URL pode ser passada como variável de ambiente no Render
// Ex: https://admin-dashboard-api.onrender.com/api
const API_URL = process.env.API_URL || '/api';

console.log(`📡 API URL: ${API_URL}`);

// Cria environment.production.ts dinamicamente
const envContent = `export const environment = {
    production: true,
    apiUrl: '${API_URL}',
};
`;

const envPath = path.join(__dirname, 'src', 'environments', 'environment.production.ts');
fs.writeFileSync(envPath, envContent);

console.log('✅ Environment file created:', envPath);

// Build padrão do Angular
try {
    execSync('ng build', { stdio: 'inherit', cwd: __dirname });
    console.log('🎉 Build completed! Output: dist/admin-dashboard/browser');
} catch (error) {
    console.error('❌ Build failed');
    process.exit(1);
}
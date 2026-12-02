import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error) {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          login: path.resolve(__dirname, 'login.html'),
          dashboard: path.resolve(__dirname, 'dashboard.html'),
          employees: path.resolve(__dirname, 'pages/employees.html'),
          customers: path.resolve(__dirname, 'pages/customers.html'),
          products: path.resolve(__dirname, 'pages/products.html'),
          invoices: path.resolve(__dirname, 'pages/invoices.html'),
          sales: path.resolve(__dirname, 'pages/sales.html'),
          production: path.resolve(__dirname, 'pages/production.html'),
          inventory: path.resolve(__dirname, 'pages/inventory.html'),
          finance: path.resolve(__dirname, 'pages/finance.html'),
          suppliers: path.resolve(__dirname, 'pages/suppliers.html'),
          deliveries: path.resolve(__dirname, 'pages/deliveries.html'),
          reports: path.resolve(__dirname, 'pages/reports.html'),
          settings: path.resolve(__dirname, 'pages/settings.html'),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

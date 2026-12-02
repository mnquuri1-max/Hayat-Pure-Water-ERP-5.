# HAYAT PURE WATER ERP

Complete Enterprise Resource Planning (ERP) web application for **Hayat Pure Water Company** (Somalia), built with pure HTML5, CSS3, Vanilla JavaScript (ES6+), and the Firebase Modular SDK.

## Architecture & Modules
- **Authentication & RBAC (`login.html`, `js/auth.js`, `js/permissions.js`)**: Firebase Auth (Google Sign-In + Email/Password + Password Reset), email verification enforcement, and 7 server-verified RBAC roles (`Super Admin`, `Manager`, `Accountant`, `HR Manager`, `Sales Manager`, `Warehouse Manager`, `Employee`).
- **Executive Dashboard (`dashboard.html`, `js/dashboard.js`)**: Real-time KPIs, Chart.js revenue/expense/profit & daily production charts, recent transactions, low stock alerts, overdue invoice alerts, and audit feed.
- **Customer Invoice Management (`pages/invoices.html`, `js/invoices.js`)**: Auto-numbered invoices, automatic subtotal/discount/grand total/remaining balance calculation, atomic inventory deduction, branded PDF download (`jsPDF`), print view, WhatsApp shareable PDF link via Firebase Storage, multi-currency payments (USD & SOS), duplicate payment protection, and authorized cancellation.
- **Sales & POS (`pages/sales.html`, `js/sales.js`)**: Interactive product picker supporting Cash, EVC Plus, ZAAD, SAHAL, Bank Transfer, and Credit; linked invoice & inventory deduction; printable receipt; sales returns.
- **Production & Inventory (`pages/production.html`, `pages/inventory.html`)**: Daily bottling batches that automatically stock warehouse inventory on completion, negative-stock prevention, and immutable movement ledger.
- **Products (`pages/products.html`)**: Full bottled water SKU catalog (`250ml`, `330ml`, `500ml`, `1L`, `1.5L`, `5L`, `10L`, `20L`) with Firebase Storage images and profit margin calculation.
- **HR, Customers, Suppliers, Deliveries, Finance & Reports**: Complete employee directory with Storage photo upload, attendance, leaves, payroll, customer debt tracking, supplier POs & payables, fleet dispatch, multi-currency USD/SOS accounting, and PDF/Excel report exports.

## Firebase Setup & Deployment Notes
1. **Authentication Providers**: Google Sign-In is active out of the box. To create and sign in with Email/Password employee accounts, enable **Email/Password** in Firebase Console -> Authentication -> Sign-in method.
2. **Security Rules**: `firestore.rules` and `storage.rules` are configured for strict RBAC, schema validation, and file type/size checks. Deploy Storage rules and composite indexes with:
   ```bash
   firebase deploy --only firestore:rules,firestore:indexes,storage
   ```
3. **Cloud Functions**: `functions/index.js` contains privileged Gen-2 Cloud Functions for Blaze-tier deployments (`firebase deploy --only functions`).

# Hayat Pure Water ERP — Firestore Security Specification

## 1. Data Invariants
1. Every document in the ERP carries `companyId == 'hayat_pure_water'` and strictly bounded string/array sizes.
2. User roles (`Super Admin`, `Manager`, `Accountant`, `HR Manager`, `Sales Manager`, `Warehouse Manager`, `Employee`) are resolved exclusively from `/users/{request.auth.uid}` or the verified bootstrapped Super Admin email (`mn.quuri.1@gmail.com` with `email_verified == true`), never from client-supplied claims.
3. Users cannot self-assign elevated roles or change their own `role` or `status` in `/users/{userId}`.
4. Financial records (`payments`, `expenses`, `payroll`, `auditLogs`) are append-only for standard staff; `auditLogs` are strictly immutable (no update, no delete).
5. Invoice and customer accounting fields (`subtotal`, `discount`, `grandTotal`, `amountPaid`, `remainingBalance`) must satisfy non-negative bounds, and `cancelled` invoices cannot be paid or reverted by non-admins.
6. Product stock (`currentStock`) must never drop below `0` (`currentStock >= 0`).
7. Timestamps (`createdAt`, `updatedAt`) on server-stamped operations must equal `request.time`.

## 2. The "Dirty Dozen" Attack Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated read on `/customers`**: Anonymous user attempts `getDocs(collection(db, 'customers'))` -> `PERMISSION_DENIED`.
2. **Email spoofing on Super Admin**: User with `email: 'mn.quuri.1@gmail.com'` and `email_verified: false` attempts write on `/companySettings/main` -> `PERMISSION_DENIED`.
3. **Self-assigned Super Admin role**: Signed-in non-admin user attempts `setDoc(doc(db, 'users', uid), { role: 'Super Admin', status: 'active', ... })` without a matching invite -> `PERMISSION_DENIED`.
4. **Privilege escalation via profile update**: Active `Employee` updates `/users/{uid}` adding `{ role: 'Accountant' }` -> `PERMISSION_DENIED`.
5. **Shadow / Ghost field injection on `/invoices`**: Sales Manager creates invoice with an unknown key `{ isApprovedByAdmin: true }` -> `PERMISSION_DENIED`.
6. **Negative stock write on `/products`**: Warehouse Manager sets `currentStock: -15` -> `PERMISSION_DENIED`.
7. **Oversized ID poisoning**: Attacker attempts `setDoc(doc(db, 'products', 'x'.repeat(300)), ...)` -> `PERMISSION_DENIED`.
8. **Unauthorized financial mutation**: `Warehouse Manager` attempts to create a `/payroll` or `/expenses` record -> `PERMISSION_DENIED`.
9. **Audit log tampering**: Any user attempts `updateDoc` or `deleteDoc` on `/auditLogs/{logId}` -> `PERMISSION_DENIED`.
10. **Cancelled invoice payment bypass**: Sales Manager attempts to update an invoice already at `status == 'cancelled'` -> `PERMISSION_DENIED`.
11. **Timestamp spoofing**: Client sends `createdAt: new Date('2020-01-01')` instead of `serverTimestamp()` (`request.time`) -> `PERMISSION_DENIED`.
12. **PII cross-user read**: Regular `Employee` attempts `getDoc(doc(db, 'users', otherUserUid))` -> `PERMISSION_DENIED`.

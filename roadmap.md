# Roadmap

## Done
- Storefront, cart, checkout, order tracking
- Admin dashboard v1 (products + orders)
- AI shopping assistant widget
- Site-wide style standardization (fonts, gold/cream/black tokens, radius scale)
- Paystack key saved; card / USSD / bank-transfer checkout, verified callback + webhook
- Payment only marked paid after Paystack verification (amount + currency + status checked, idempotent)

## In progress (stage order agreed with owner)
1. Admin dashboard — sidebar + overview + orders/products/customers/payments/audit done; inventory, custom orders, coupons, reviews, settings pending
2. ACCESS DENIED gate for non-allowlisted admins (/admin, /admin/login)
3. EA crown logo + three official phone numbers across footer, contact, account, checkout, admin
4. Shop depth — sizes, colours, stock, coupons, reviews, custom t-shirt orders, store settings

## Pending
- Order history for signed-in customers + guest lookup
- AI styling: outfit advisor + custom print design generator
- Paystack webhook URL to be pasted into the Paystack dashboard after publishing

## Current support completion pass
- [x] Repair support server function types and endpoint registration.
- [x] Add Support Center inbox, customer history, notes, reviewed AI replies, knowledge editor, settings and analytics.
- [x] Preserve storefront flows and improve chat mobile sizing, focus and error recovery.
- [ ] Verify support persistence, admin workflows, storefront routes and regression tests.

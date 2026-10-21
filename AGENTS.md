# Architecture rules
- Use Lovable Cloud as the source of truth for catalogue, engagement, profiles and orders; bundled assets are sample product imagery only.
- Store roles only in protected user_roles and validate privileged operations with database functions; never infer admin permissions from profile metadata.
- Count only gateway-verified paid orders toward production and keep payment-pending reservations visibly separate.
- Preserve engagement as immutable per-user events and enforce voting windows and throttling in the database.
- Store submitted artwork privately under the uploader's ID and require human approval before public discovery.
- Keep shared account state in AuthProvider and catalogue/engagement fetching in pilot hooks so pages use consistent records.
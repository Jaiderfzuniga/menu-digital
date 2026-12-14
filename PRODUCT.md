# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Comensales** (primary): people at the table, in line, or at home who scan a QR or open a shared link on their phone, often on mobile data, to decide what to order. They scan categories, look at photos and prices, and sometimes send an order by WhatsApp (`?mesa=N` marks the table). Some are tourists (optional English and second currency).
- **Dueño / encargado del restaurante** (secondary, admin.html): edits logo, cover, dishes, prices, offers, hours and publishes from the browser with a GitHub token. Not a designer; a small business owner in Colombia.

## Product Purpose
A static digital menu (no server, no database) for small restaurants. Content lives in `data/menu.json` and `img/`; the public page renders it and the admin panel commits changes to the repo. Success: a diner finds a dish, its photo and its price in seconds on a phone, and the owner can update it alone.

## Positioning
One repo per restaurant built from this template (GitHub Pages, free). The menu is the restaurant's own page, not a marketplace listing: their logo, their photos, their prices, ordering straight to their WhatsApp.

## Operating Context
- Restaurants in Colombia (first ones in Pasto, Nariño). Prices in COP. Spanish first.
- Opened from table QR codes, Instagram bios and WhatsApp links; read one-handed on phones, indoors (restaurant light) and outdoors.
- The repo is a GitHub template; each restaurant gets its own copy, so the design must carry any restaurant's logo, photos and name (grill, pizzeria, café...).

## Capabilities and Constraints
- Public page: logo, name, slogan, cover photo, address + Google Maps button, live open/closed from weekly schedule, social links, offers, filterable categories, search, dishes with photo/name/description/price, tags (nuevo, picante, vegetariano, recomendado, agotado), WhatsApp cart, EN toggle + alt currency, light/dark toggle, GoatCounter.
- Plain static HTML/CSS/JS, no build step. Photos compressed to WebP ≤900px in the browser.
- Owner uploads their own photos; quality and framing vary (phone shots).

## Brand Commitments
- Each restaurant brings its own name, logo and photos; the template has no brand of its own.
- The user earlier pointed to two printed menus as references (chalkboard menu with condensed headings and yellow-highlighted names; an orange/black flyer template). In Dec 2026 they said the resulting design "se nota mucho IA" (looks AI-made) and doesn't convince.

## Evidence on Hand
- Sample data is placeholder ("Nombre del restaurante"); dish images in `img/*.svg` are placeholders, not real food photos. Do not invent real restaurant facts, reviews or prices beyond the sample menu.

## Product Principles
1. Price and dish name are found in under a second; legibility beats decoration.
2. The restaurant's photos and name are the hero, not the template's ornaments.
3. Works on a cheap phone on mobile data.
4. The owner can run it alone.

## Accessibility & Inclusion
Readable in bright and dim light; large tap targets for one-handed use; WCAG AA contrast.

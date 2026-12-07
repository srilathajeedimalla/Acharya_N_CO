ACHARYA N CO REDESIGN PATCH
===========================

This patch is made for the uploaded aplabs-main static website project.

FILES TO COPY
-------------
1. Replace the project's root index.html with this patch's index.html.
2. Copy acharya/redesign.css into your project's acharya/ folder.
3. Copy acharya/redesign-visuals.js into your project's acharya/ folder.

WHAT CHANGED
------------
- Adds a code-generated animated CAD assembly to the hero section.
- Replaces the six discipline card image areas with six separate SVG/CSS-generated CAD visuals.
- Adds premium typography, metallic/dark styling, responsive layout and reduced-motion support.
- Adds the existing Instagram account to the footer (no new account/link invented).
- Corrects the visible discipline count to six and separates Product Design / Assembly Design in footer links.
- Keeps the existing site.js, contact form, FAQ, mobile menu, project sections, links, SEO metadata and WhatsApp integration.

IMPORTANT
---------
The source project contains one Instagram URL but no YouTube URL. The patch therefore adds only Instagram.
If the client wants YouTube in the footer, add the verified channel URL after confirming it.

RUN
---
From the project root:
  npm run start
or use the existing Vercel deployment flow.

No React, Three.js or new npm dependency is required. The CAD visuals are generated from inline SVG markup in JavaScript.

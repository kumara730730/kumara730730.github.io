# Portfolio · Seo checklist

Stage A source review. Confirm generated metadata and live responses separately.

| Check | Stage A | Evidence and action |
|---|---|---|
| Title, description, canonical | Pass | index.html:6 and :20 agree with CNAME. |
| Open Graph and Twitter | Pass | index.html:22 uses an existing 1200 × 630 JPEG. Explicit Twitter image would improve clarity. |
| Structured data | Pass | Person in index.html:31. Add project schema only once standalone URLs are approved. |
| Robots and sitemap | Fail | Provide static public files. Index the canonical document only. |
| Independent case pages | Fail | src/main.tsx:99 uses hashes. Server sees one document. Approve real routes before changing URLs. |
| H1 and JS fallback | Pass | Opening.tsx:202 and Work.tsx:478 have headings. index.html:44 offers core links without JS. |


Robots, sitemaps and canonical destinations must agree with the final host. No personal schema belongs on fictional subjects. Live indexing, external redirects, social crawler previews and the host’s 404 response remain UNVERIFIED.

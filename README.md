# EventNexus — SyntaxX hackathon demo

## Run locally
Node.js 22 recommended. Run `npm install`, then `npm run dev`. For production run `npm run build`.

## Vercel
Upload the contents of this folder to a GitHub repository, import it in Vercel, choose Vite, build command `npm run build`, output `dist`. No environment variables needed.

## Demo
Use dummy attendee and payer names and reference DEMO123456. No money is transferred. Demo admin code: `syntaxx-demo` (public, not secure authentication). Book a ticket, open wallet, verify its serial or scan its QR in SmartGate. Camera needs HTTPS or localhost and permission. To scan a ticket displayed on another device, the booking must still exist in the scanning browser's local registry. All events are sample listings, not confirmed shows. Images/fonts require internet. Admin QR settings are previews only; checkout never displays a payable QR. No backend, shared database, or actual payment verification. Do not enter real personal data. Existing downloadable HTML passes contain serials, not QR images. Dependencies: React, Vite, Tailwind, Framer Motion, Lucide, Recharts, qrcode.react, html5-qrcode. Original Gemini UI retained with demo safeguards.

Build and camera tests require installed dependencies and a browser.

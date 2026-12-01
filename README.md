# OfficeFlow Attendance (Frontend only)

## Run locally
1. Install Node.js LTS.
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the URL printed by Vite (usually http://localhost:5173).

## Pages
- `/` Employee attendance kiosk
- `/admin` Admin dashboard
- `/manage` Employee management and office settings

## Demo admin password
`admin123`

Change it after opening `/manage`, using the Change admin password section. This is only a client-side convenience gate, not secure authentication.

## Important frontend-only limitations
- All employee PINs, settings and attendance records are stored in this browser's LocalStorage. Anyone with access to browser storage/devtools can inspect or change them.
- Data does not sync between different phones/computers and can be lost if browser data is cleared.
- GPS coordinates and PIN validation happen in the browser and can be spoofed or bypassed. This is a demo/single-device kiosk, not a secure multi-device payroll attendance system.
- GPS requires HTTPS on a deployed website (localhost works for development).
- Use photo URLs in this simple version. Photos should be hosted online; local file upload is not implemented.
- Employee PINs are shown masked in the directory but are stored in LocalStorage in plain text. Do not use real sensitive PINs in a public production deployment.

## Configure
- Add employees from Employees & Settings.
- Set office latitude/longitude using Use my current location while physically at the office, or enter coordinates manually.
- Set allowed radius, GPS accuracy threshold and late-after time.
- Set a new admin password in the same page.

## Build for deployment
`npm run build`

Upload the contents of `dist/` to a static hosting provider. Configure SPA fallback so routes `/admin` and `/manage` serve `index.html`. GPS requires HTTPS.

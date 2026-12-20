# SBM Services — ಮೂಲ ಕೋಡ್ ಪರಿಶೀಲನೆ ಮತ್ತು ಪರೀಕ್ಷಾ ವರದಿ

## ಪರಿಶೀಲಿಸಿದ ಫೈಲ್‌ಗಳು

ಕೊಟ್ಟ ZIP ಅನ್ನು extract ಮಾಡಿ ಅದರಲ್ಲಿರುವ ಎಲ್ಲಾ ಫೈಲ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗಿದೆ:

- `index.html` — 854 ಸಾಲುಗಳು; app UI, ನೋಂದಣಿ/login, admin panel, local database, backup/export ಮತ್ತು Drive sync.
- `Code.gs` — 141 ಸಾಲುಗಳು; Apps Script routes, ನೋಂದಣಿ, activation/device checks, tenant backup, admin authentication/actions ಮತ್ತು payment approval.
- `sw.js` — 10 ಸಾಲುಗಳು; PWA cache ಮತ್ತು service worker.
- `manifest.json` — PWA metadata.
- `README.md`, `DEPLOYMENT_KN.md` — setup ಮಾರ್ಗದರ್ಶಿಗಳು.
- `icon-192.png`, `icon-512.png` — app icon ಚಿತ್ರಗಳು.

ಬಳಕೆದಾರರ ಸೂಚನೆಯಂತೆ `privacy.html` ತೆಗೆದುಹಾಕಲಾಗಿದೆ. ಅಪ್ಲಿಕೇಶನ್ source ನಲ್ಲಿ ಅದಕ್ಕೆ ಉಳಿದ link/reference ಇಲ್ಲ.

## ಮಾಡಿದ ತಿದ್ದುಪಡಿಗಳು

1. ಪ್ರತಿ admin request ಗೆ password ಕಳುಹಿಸುವ ಬದಲು, login ಸಮಯದಲ್ಲಿ password ಪರಿಶೀಲಿಸಿ ಒಂದು ಗಂಟೆಯ server-side session token ರಚಿಸುವ ವ್ಯವಸ್ಥೆ ಮಾಡಲಾಗಿದೆ. ಮುಂದಿನ admin request ಗಳಿಗೆ token ಬಳಸಲಾಗುತ್ತದೆ; logout ಮಾಡಿದಾಗ token revoke ಆಗುತ್ತದೆ.
2. Browser ನಲ್ಲಿ `#admin` ತೆರೆದಾಗ, shop license ಈಗಾಗಲೇ active ಇದ್ದರೂ admin login screen ನೇರವಾಗಿ ತೆರೆಯುವಂತೆ ಮಾಡಲಾಗಿದೆ.
3. Admin session ಅವಧಿ ಮುಗಿದರೆ ಮತ್ತೆ login ಕೇಳುವಂತೆ ಮಾಡಲಾಗಿದೆ.
4. License creation ಮತ್ತು admin UI device limit ಅನ್ನು 1–50 ನಡುವೆ ಹೊಂದಿಸಲಾಗಿದೆ.
5. License extension ದಿನಗಳು, ದಿನಾಂಕ, status, device limit ಮತ್ತು validity day ಗಳಿಗೆ validation ಸೇರಿಸಲಾಗಿದೆ.
6. ಒಂದೇ ಸಮಯದಲ್ಲಿ device verification ಮತ್ತು payment approval/rejection update ಆಗುವಾಗ race condition ಕಡಿಮೆ ಮಾಡಲು Apps Script lock ಬಳಸಲಾಗಿದೆ.
7. Payment proof link ಅನ್ನು HTTPS ಆಗಿದೆಯೇ ಪರಿಶೀಲಿಸಿ ಮಾತ್ರ ಸುರಕ್ಷಿತವಾಗಿ ತೋರಿಸುವಂತೆ ಮಾಡಲಾಗಿದೆ.
8. ನಿಜವಾಗಿ PIN ಪರಿಶೀಲಿಸದ spreadsheet menu prompt ಗಳನ್ನು ತೆಗೆದುಹಾಕಲಾಗಿದೆ.
9. ಹಳೆಯ ಪರಸ್ಪರ ವಿರೋಧಿ deployment ಸೂಚನೆಗಳ ಬದಲು ಕನ್ನಡ end-to-end guide ಸೇರಿಸಲಾಗಿದೆ.
10. Service worker cache version ಮತ್ತು PWA display version ನವೀಕರಿಸಲಾಗಿದೆ.

## ಮಾಡಿದ ಸ್ಥಳೀಯ ಪರೀಕ್ಷೆಗಳು

- `index.html` ಒಳಗಿನ JavaScript syntax ಪರಿಶೀಲನೆ.
- `Code.gs` JavaScript syntax ಪರಿಶೀಲನೆ.
- `sw.js` JavaScript syntax ಪರಿಶೀಲನೆ.
- `manifest.json` JSON parsing.
- `index.html` HTML parsing.
- ಎರಡು PNG ಫೈಲ್‌ಗಳ signature ಮತ್ತು ಗಾತ್ರ ಪರಿಶೀಲನೆ (192×192 ಮತ್ತು 512×512).
- Router ಉಲ್ಲೇಖಿಸಿದ 19 backend route handler ಗಳಿಗೆ function definition ಇರುವುದನ್ನು ಪರಿಶೀಲನೆ.
- Admin authentication unit test: ಸರಿಯಾದ login token ರಚನೆ, ಸರಿಯಾದ token ಸ್ವೀಕಾರ, ತಪ್ಪು token ನಿರಾಕರಣೆ ಮತ್ತು logout ನಂತರ token revoke.
- ZIP integrity ಪರೀಕ್ಷೆ.
- `privacy.html` ZIP ಒಳಗೆ ಇಲ್ಲವೆಂದು ಪರಿಶೀಲನೆ.

## ZIP ನಿಂದ ದೃಢಪಡಿಸಲಾಗದ ವಿಷಯಗಳು

ನಿಜವಾದ Google Apps Script endpoint ಅನ್ನು ಈ ಪರಿಶೀಲನಾ ಪರಿಸರದಿಂದ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಆದ್ದರಿಂದ ನಿಮ್ಮ Google ಖಾತೆಯಲ್ಲಿ Web App live ಆಗಿದೆಯೇ, access `Anyone` ಆಗಿದೆಯೇ, `ADMIN_USER`/`ADMIN_PASS` ಸರಿಯಾಗಿವೆಯೇ, deploy ಮಾಡಿದ code ಈ ZIP ನ code ಗೆ ಹೊಂದಿಕೆಯಾಗಿದೆಯೇ ಎಂದು ZIP ಮಾತ್ರದಿಂದ ಖಚಿತಪಡಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ನಿಜವಾದ admin password ಅನ್ನು ಹಂಚಬೇಡಿ. `DEPLOYMENT_KN.md` ಯ live checklist ಅನ್ನು ನಿಮ್ಮ ಖಾತೆಯಲ್ಲಿ ಮಾಡಿ.

## ಉಳಿದಿರುವ ಕಾರ್ಯಾಚರಣೆ/ಭದ್ರತಾ ಮಿತಿಗಳು

- Apps Script browser compatibility ಗಾಗಿ JSONP/HTTPS query parameters ಬಳಸುತ್ತದೆ. Admin password login ವಿನಿಮಯಕ್ಕೆ ಮಾತ್ರ; ನಂತರ token ಬಳಸಲಾಗುತ್ತದೆ. ವಿಶ್ವಾಸಾರ್ಹ device/network ಬಳಸಿ.
- Browser device ID hardware-backed ಅಲ್ಲ; ಅದನ್ನು copy/reset ಮಾಡಬಹುದು.
- Offline license lease ಮತ್ತು browser clock tamper-proof ಅಲ್ಲ.
- Backend ನಲ್ಲಿ manual payment approval ಇದೆ; ಈ UI ಯಲ್ಲಿ ಗ್ರಾಹಕರಿಗೆ payment/renewal screen ಇಲ್ಲ.
- Apps Script project, Script Properties, spreadsheet, Drive folder ಮತ್ತು deployment ಅನ್ನು ಮಾಲೀಕರ Google ಖಾತೆಯಲ್ಲಿ configure ಮಾಡಿ ಪರೀಕ್ಷಿಸಬೇಕು.


## ಗ್ರಾಹಕರ ಪ್ರತ್ಯೇಕ ಡೇಟಾ / Drive backup ತಿದ್ದುಪಡಿ (ಈ build)

1. IndexedDB ಹೆಸರು ಈಗ license `shopId` ಆಧರಿಸಿದೆ (`sbmdas_<shopId>`); ಒಂದೇ browser/origin ನಲ್ಲಿ ಬೇರೆ ಗ್ರಾಹಕರ ದಾಖಲೆಗಳು ಬೇರೆ database ಗಳಲ್ಲಿ ಉಳಿಯುತ್ತವೆ.
2. Google Drive backup ಫೈಲ್ ಹೆಸರು `SBMDAS_<shopId>_sync.json`; ಒಂದೇ Google Drive ಖಾತೆಯಲ್ಲಿ ಹಲವು ಅಂಗಡಿಗಳ backup ಗಳು ಪ್ರತ್ಯೇಕವಾಗಿರುತ್ತವೆ.
3. Drive Restore ಮತ್ತು JSON import ನಲ್ಲಿ backup ಒಳಗಿನ `shopId` ಇದ್ದರೆ ಪ್ರಸ್ತುತ license `shopId` ಜೊತೆ ಹೋಲಿಕೆ ಮಾಡಲಾಗುತ್ತದೆ; mismatch ಇದ್ದರೆ Restore ನಿಲ್ಲುತ್ತದೆ.
4. ಹಿಂದಿನ generic `SBMDAS_sync.json` backup ಅನ್ನು ಹೊಸ build ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಓದುವುದಿಲ್ಲ; ಹಾಗೆಯೇ ಹಿಂದಿನ shared IndexedDB ಅನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ migrate ಮಾಡುವುದಿಲ್ಲ. ಹಳೆಯ version ನಿಂದ ಅಂಗಡಿ-ವಾರು JSON export ತೆಗೆದು, ಸರಿಯಾದ license login ನಂತರ import ಮಾಡಬೇಕು.
5. Browser JavaScript syntax, Apps Script syntax, manifest JSON parsing ಮತ್ತು tenant-isolation static assertions ಪರೀಕ್ಷಿಸಲಾಗಿದೆ. ನಿಜವಾದ Google OAuth consent, Drive API permission, Apps Script live deployment, multi-customer end-to-end login/restore ಅನ್ನು ಮಾಲೀಕರ Google ಖಾತೆಯಲ್ಲಿ ಪರೀಕ್ಷಿಸಬೇಕು.

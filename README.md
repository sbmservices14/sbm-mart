# SBM Services 6.4 — ವ್ಯವಹಾರ ನಿರ್ವಹಣಾ ಅಪ್ಲಿಕೇಶನ್

ಈ ZIP ನಲ್ಲಿ ಗ್ರಾಹಕರು ಬಳಸುವ ಅಪ್ಲಿಕೇಶನ್ ಮತ್ತು Google Apps Script backend ಎರಡೂ ಇವೆ.

## ZIP ಒಳಗಿನ ಫೈಲ್‌ಗಳು

- `index.html` — ಮುಖ್ಯ ಅಪ್ಲಿಕೇಶನ್, ನೋಂದಣಿ, Activation Key login, Admin login, ಸ್ಥಳೀಯ ಡೇಟಾ ಮತ್ತು Google Drive sync.
- `Code.gs` — Google Apps Script backend: ಅಂಗಡಿ ನೋಂದಣಿ, license/device ಪರಿಶೀಲನೆ, admin ಕಾರ್ಯಗಳು, ಅಂಗಡಿ ಪ್ರತ್ಯೇಕ cloud backup ಮತ್ತು payment approval.
- `sw.js` — offline cache ಮತ್ತು service worker.
- `manifest.json` — PWA ಮಾಹಿತಿ.
- `icon-192.png`, `icon-512.png` — ಅಪ್ಲಿಕೇಶನ್ ಐಕಾನ್‌ಗಳು.
- `DEPLOYMENT_KN.md` — ಆರಂಭದಿಂದ ಕೊನೆಯವರೆಗೆ ಕನ್ನಡ setup ಮಾರ್ಗದರ್ಶಿ.
- `AUDIT_REPORT.md` — ಪರಿಶೀಲನೆ, ತಿದ್ದುಪಡಿ ಮತ್ತು ಪರೀಕ್ಷಾ ವರದಿ.

ಈ build ನಲ್ಲಿ `privacy.html` ಇಲ್ಲ.

## ಮೊದಲು ಏನು ಮಾಡಬೇಕು?

1. ZIP extract ಮಾಡಿ.
2. `DEPLOYMENT_KN.md` ಅನ್ನು ಮೊದಲ ಸಾಲಿನಿಂದ ಕೊನೆಯವರೆಗೆ ಅನುಸರಿಸಿ.
3. Apps Script → Project Settings → Script Properties ನಲ್ಲಿ `ADMIN_USER` ಮತ್ತು `ADMIN_PASS` ರಚಿಸಿ. ಈ password ಅನ್ನು HTML ಅಥವಾ GitHub ಗೆ ಹಾಕಬೇಡಿ.
4. Apps Script ನಲ್ಲಿ `setup` function ಅನ್ನು ಒಮ್ಮೆ Run ಮಾಡಿ ಮತ್ತು Google permissions ನೀಡಿ.
5. Web App ಆಗಿ deploy ಮಾಡಿ: **Execute as: Me**, **Who has access: Anyone**. `/exec` URL copy ಮಾಡಿ.
6. `index.html` ಆರಂಭದಲ್ಲಿರುವ `SBM_LICENSE_API` ಮೌಲ್ಯವನ್ನು ನಿಮ್ಮ ಹೊಸ `/exec` URL ನಿಂದ ಬದಲಿಸಿ (ಈ ZIP ನಲ್ಲಿರುವ URL ನಿಮ್ಮದೇ ಹೊಸ deployment ಆಗಿದ್ದರೆ ಬದಲಿಸುವ ಅಗತ್ಯವಿಲ್ಲ).
7. GitHub Pages ಗೆ ಈ folder ಒಳಗಿನ ಎಲ್ಲ ಫೈಲ್‌ಗಳನ್ನು upload ಮಾಡಿ. ZIP ಫೈಲ್ ಅನ್ನು ಹಾಗೆಯೇ upload ಮಾಡಬೇಡಿ.
8. ಸಾಮಾನ್ಯ app ತೆರೆಯುವ ಮೊದಲು `#admin` ಬಳಸಿ admin login, ನಂತರ test shop registration ಮತ್ತು activation ಪರಿಶೀಲಿಸಿ.

## ಮುಖ್ಯ ಸೂಚನೆ

ಸ್ಥಳೀಯ code syntax ಮತ್ತು package ಪರಿಶೀಲನೆ ಪಾಸಾಗಿರುವುದು ಮಾತ್ರದಿಂದ ನಿಮ್ಮ Google ಖಾತೆಯ live deployment, Script Properties, spreadsheet permissions ಅಥವಾ ನಿಜವಾದ admin login ದೃಢವಾಗುವುದಿಲ್ಲ. ಅವನ್ನು ನಿಮ್ಮ ಖಾತೆಯಲ್ಲಿ `DEPLOYMENT_KN.md` ಯ checklist ಪ್ರಕಾರ ಪರೀಕ್ಷಿಸಬೇಕು.

## ಪ್ರತಿ ಗ್ರಾಹಕರ ಪ್ರತ್ಯೇಕ ಡೇಟಾ ಮತ್ತು Google Drive Backup

- Activation Key ಪರಿಶೀಲನೆಯಿಂದ ಬಂದ `shopId` ಆಧರಿಸಿ ಪ್ರತಿ ಗ್ರಾಹಕರ browser data ಬೇರೆ IndexedDB database ನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ. ಒಂದೇ browser ನಲ್ಲಿ ಬೇರೆ ಗ್ರಾಹಕರು login ಮಾಡಿದರೂ ಅವರ local records ಪರಸ್ಪರ ಕಾಣುವುದಿಲ್ಲ.
- Google Drive ನಲ್ಲಿ `SBMDAS` folder ಒಳಗೆ `SBMDAS_<shopId>_sync.json` ಎಂಬ ಪ್ರತ್ಯೇಕ backup ಫೈಲ್ ಬಳಕೆಯಾಗುತ್ತದೆ. ಒಂದೇ Google ಖಾತೆಯನ್ನು ಹಲವು ಅಂಗಡಿಗಳು ಬಳಸಿದರೂ ಫೈಲ್‌ಗಳು ಬೇರೆಬೇರೆ.
- Restore ಮಾಡುವ ಮೊದಲು backup ಒಳಗಿನ `shopId` ಪ್ರಸ್ತುತ login shop ID ಗೆ ಹೊಂದಿದೆಯೇ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ. ಹೊಂದದಿದ್ದರೆ Restore ನಿರಾಕರಿಸಲಾಗುತ್ತದೆ.
- ಪ್ರತಿ ಗ್ರಾಹಕರು Settings → Backup ನಲ್ಲಿ ತಮ್ಮದೇ Google ಖಾತೆಗೆ Sign in ಮಾಡಬೇಕು. ನಿಮ್ಮ Admin Google ಖಾತೆಯನ್ನು ಗ್ರಾಹಕರಿಗೆ ಬಳಸಲು ಕೊಡಬೇಡಿ.
- ಹಳೆಯ v6.4 shared-browser database ನ ದಾಖಲೆಗಳನ್ನು ಹೊಸ ಪ್ರತ್ಯೇಕ database ಗೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ನಕಲಿಸುವುದಿಲ್ಲ; ತಪ್ಪಾಗಿ ಒಬ್ಬರ ಡೇಟಾ ಇನ್ನೊಬ್ಬರಿಗೆ ಹೋಗದಂತೆ ಈ ಸುರಕ್ಷತಾ ಆಯ್ಕೆ ಮಾಡಲಾಗಿದೆ. ಹಳೆಯ ಆವೃತ್ತಿಯಲ್ಲಿ ಪ್ರತಿ ಅಂಗಡಿಗೆ ಪ್ರತ್ಯೇಕ JSON export ತೆಗೆದು, ಹೊಸ ಆವೃತ್ತಿಯಲ್ಲಿ ಆ ಅಂಗಡಿಯ Activation Key ಮೂಲಕ login ಆದ ನಂತರ ಮಾತ್ರ ಆ backup import ಮಾಡಿ.

## ಭದ್ರತೆ ಮತ್ತು ಮಿತಿಗಳು

- Admin password login ವಿನಿಮಯಕ್ಕೆ ಮಾತ್ರ; ನಂತರ ಒಂದು ಗಂಟೆಯ server-side session token ಬಳಕೆಯಾಗುತ್ತದೆ. Logout ಮಾಡಿದಾಗ token revoke ಆಗುತ್ತದೆ.
- Apps Script browser transport ನಲ್ಲಿ request parameters HTTPS query string ಮೂಲಕ ಸಾಗಬಹುದು. ವಿಶ್ವಾಸಾರ್ಹ device/network ಬಳಸಿ; credentials ಯಾರಿಗೂ ಹಂಚಬೇಡಿ.
- Browser device ID ಅನ್ನು copy ಅಥವಾ reset ಮಾಡಬಹುದು; ಇದು hardware-backed device identity ಅಲ್ಲ.
- Offline lease ಮತ್ತು browser clock ಸಂಪೂರ್ಣ tamper-proof ಅಲ್ಲ.
- Backend ನಲ್ಲಿ manual payment approval ಇದೆ; ಗ್ರಾಹಕರಿಗೆ ಸ್ವಯಂ renewal/payment screen ಈ UI ಯಲ್ಲಿ ಇಲ್ಲ.
- Production ಗೆ ಮುನ್ನ spreadsheet ಮತ್ತು Drive tenant folder backup ತೆಗೆದು, test shop ಬಳಸಿ ಎಲ್ಲಾ ಪರೀಕ್ಷೆ ಮಾಡಿ.

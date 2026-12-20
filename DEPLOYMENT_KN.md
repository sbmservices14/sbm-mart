# SBM Services — ಸಂಪೂರ್ಣ Setup ಮತ್ತು ಬಳಕೆ ಮಾರ್ಗದರ್ಶಿ

ಈ ಮಾರ್ಗದರ್ಶಿಯನ್ನು ಕ್ರಮವಾಗಿ ಅನುಸರಿಸಿ. ಹಳೆಯ deployment ಅಥವಾ ಹಳೆಯ Code.gs ಇದ್ದರೆ ಹೊಸ version deploy ಮಾಡದೆ ಹೊಸ code ಕಾರ್ಯನಿರ್ವಹಿಸುವುದಿಲ್ಲ.

## 1. ZIP ತೆರೆಯಿರಿ ಮತ್ತು GitHub Pages ಸಿದ್ಧಪಡಿಸಿ

1. ನೀವು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿದ `sbm-services-final.zip` ಅನ್ನು extract ಮಾಡಿ.
2. Extract ಮಾಡಿದ `sbm-services-main` folder ಒಳಗಿನ ಎಲ್ಲ ಫೈಲ್‌ಗಳನ್ನು ನಿಮ್ಮ GitHub repository ಯ Pages root ಗೆ upload ಮಾಡಿ. Folder ಒಳಗಿನ ಫೈಲ್‌ಗಳನ್ನು upload ಮಾಡಬೇಕು; ZIP ಅನ್ನು ಹಾಗೆಯೇ Pages ಗೆ ಹಾಕಬೇಡಿ.
3. `index.html`, `Code.gs`, `sw.js`, `manifest.json`, `icon-192.png`, `icon-512.png` ಮತ್ತು ಈ guide ಇರಬೇಕು.
4. ಈ build ನಲ್ಲಿ `privacy.html` ಇಲ್ಲ; ಅದನ್ನು ಬೇರೆಡೆ link ಮಾಡಬೇಡಿ.

## 2. Google Apps Script backend ರಚಿಸಿ

1. https://script.google.com ತೆರೆಯಿರಿ → **New project**.
2. Project ಹೆಸರು `SBM Services Backend` ಎಂದು ಇಡಿ.
3. Project ಒಳಗಿನ `Code.gs` ನಲ್ಲಿರುವ ಹಳೆಯ code ಸಂಪೂರ್ಣ ತೆಗೆದು, ಈ ZIP ನ `Code.gs` ಸಂಪೂರ್ಣ paste ಮಾಡಿ.
4. **Save** ಒತ್ತಿರಿ.

## 3. Admin username/password ಸೆಟ್ ಮಾಡಿ

1. Apps Script ನಲ್ಲಿ **Project Settings** ತೆರೆಯಿರಿ.
2. **Script Properties** → **Add script property** ಆಯ್ಕೆಮಾಡಿ.
3. `ADMIN_USER` ಎಂಬ property ರಚಿಸಿ; ನಿಮ್ಮ admin username ಹಾಕಿ.
4. `ADMIN_PASS` ಎಂಬ property ರಚಿಸಿ; ದೀರ್ಘ, ಬಲವಾದ, ಬೇರೆಡೆ ಬಳಸದ password ಹಾಕಿ.
5. Save ಮಾಡಿ. ಈ ಮೌಲ್ಯಗಳನ್ನು GitHub, HTML, screenshot ಅಥವಾ ಸಾರ್ವಜನಿಕ ಸಂದೇಶದಲ್ಲಿ ಹಾಕಬೇಡಿ.
6. ಹಳೆಯ `ADMIN_PIN` ಇದ್ದರೆ code ಅದನ್ನು password fallback ಆಗಿ ಸ್ವೀಕರಿಸುತ್ತದೆ; ಆದರೂ `ADMIN_USER` ಕಡ್ಡಾಯ. ಹೊಸ setup ಗೆ `ADMIN_PASS` ಬಳಸಿ.

## 4. Setup run ಮಾಡಿ ಮತ್ತು Google permissions ನೀಡಿ

1. Apps Script editor ಮೇಲಿನ function selector ನಲ್ಲಿ `setup` ಆಯ್ಕೆಮಾಡಿ.
2. **Run** ಒತ್ತಿರಿ.
3. Google permission prompt ಬಂದಾಗ ನಿಮ್ಮ backend ಮಾಲೀಕ Google account ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಅಗತ್ಯ permissions Allow ಮಾಡಿ.
4. Run ಯಶಸ್ವಿಯಾದರೆ Apps Script ನಿಮ್ಮ ಖಾಸಗಿ `SBM License Admin` spreadsheet (standalone project ಆಗಿದ್ದರೆ) ಅಥವಾ active spreadsheet ಮತ್ತು `SBM_Tenant_Data` Drive folder ರಚಿಸುತ್ತದೆ. `SBM_Licenses`, `SBM_Settings`, `SBM_Payment_Requests` sheets ಸಿದ್ಧವಾಗುತ್ತವೆ.
5. Apps Script **Executions** ನಲ್ಲಿ `setup` ಯಶಸ್ವಿಯಾಗಿದೆ ಎಂದು ಪರಿಶೀಲಿಸಿ. Spreadsheet URL execution log ನಲ್ಲಿ ಲಭ್ಯವಿರುತ್ತದೆ. Spreadsheet ಮತ್ತು Drive folder ಅನ್ನು public share ಮಾಡಬೇಡಿ.

## 5. Web App deploy ಮಾಡಿ

1. **Deploy → New deployment** ತೆರೆಯಿರಿ.
2. Type ಆಯ್ಕೆಯಲ್ಲಿ **Web app** ಆಯ್ಕೆಮಾಡಿ.
3. Description: `SBM Services backend`.
4. **Execute as: Me** ಆಯ್ಕೆಮಾಡಿ.
5. **Who has access: Anyone** ಆಯ್ಕೆಮಾಡಿ. Customer license verification ಗೆ Google login ಬೇಡವಾಗಿರಬೇಕು.
6. **Deploy** ಒತ್ತಿ. Google ಕೇಳಿದರೆ ಅನುಮತಿ ನೀಡಿ.
7. ಸಿಕ್ಕ Web app URL ಅನ್ನು copy ಮಾಡಿ. ಅದು `/exec` ನಲ್ಲಿ ಕೊನೆಗೊಳ್ಳಬೇಕು.
8. ಆ URL ಅನ್ನು browser ನಲ್ಲಿ ತೆರೆಯಿರಿ. JSON ರೂಪದಲ್ಲಿ `ok:true` ಮತ್ತು `service:"SBM License Server"` ಬರಬೇಕು. Google login page ಬಂದರೆ access setting ತಪ್ಪಾಗಿದೆ.

## 6. App ನಲ್ಲಿ backend URL ಪರಿಶೀಲಿಸಿ

1. GitHub repository ಯ `index.html` ತೆರೆಯಿರಿ.
2. ಆರಂಭದ ಭಾಗದಲ್ಲಿರುವ `const SBM_LICENSE_API = '...'` ಹುಡುಕಿ.
3. ಆ URL ನಿಮ್ಮ ಹೊಸ deployment ನ `/exec` URL ಆಗಿದೆಯೇ ಪರಿಶೀಲಿಸಿ. ಬೇರೆ ಇದ್ದರೆ ನಿಮ್ಮ URL paste ಮಾಡಿ.
4. Save/commit ಮಾಡಿ; GitHub Pages publish ಆಗುವವರೆಗೆ ಕಾಯಿರಿ.
5. App ತೆರೆದು License screen ನ **Test server connection** ಒತ್ತಿ. `Server connected` ಬರಬೇಕು.

## 7. Admin login ಪರೀಕ್ಷಿಸಿ

1. ನಿಮ್ಮ app URL ಕೊನೆಯಲ್ಲಿ `#admin` ಸೇರಿಸಿ. ಉದಾಹರಣೆ: `https://YOUR-ACCOUNT.github.io/YOUR-REPO/#admin`.
2. Admin login screen ನೇರವಾಗಿ ತೆರೆಯಬೇಕು.
3. ಹಂತ 3 ರಲ್ಲಿ ರಚಿಸಿದ `ADMIN_USER` ಮತ್ತು `ADMIN_PASS` ನಮೂದಿಸಿ.
4. Login ಆದ ನಂತರ Admin Panel ಕಾಣಬೇಕು; shop list ಮತ್ತು payment list load ಆಗಬೇಕು.
5. Admin Panel ತೆರೆಯದಿದ್ದರೆ: Apps Script → **Executions** ನೋಡಿ; `ADMIN_USER`/`ADMIN_PASS`, deployed version, ಮತ್ತು `/exec` URL ಪರಿಶೀಲಿಸಿ.
6. Admin session ಒಂದು ಗಂಟೆಯ ನಂತರ expire ಆಗುತ್ತದೆ. ಮತ್ತೆ login ಮಾಡಿ. Logout ಒತ್ತಿದಾಗ server token revoke ಆಗುತ್ತದೆ.

## 8. ಹೊಸ ಅಂಗಡಿ ನೋಂದಣಿ ಮತ್ತು Activation Key

1. ಸಾಮಾನ್ಯ app URL ತೆರೆಯಿರಿ (`#admin` ಬೇಡ).
2. ಅಂಗಡಿ ಮಾಲೀಕರು Register tab ನಲ್ಲಿ shop name ಜೊತೆಗೆ owner email ಅಥವಾ mobile ನಮೂದಿಸಿ registration ಕಳುಹಿಸುತ್ತಾರೆ.
3. Admin `#admin` ಮೂಲಕ login ಮಾಡಿ; ಹೊಸ ಅಂಗಡಿ PENDING ಆಗಿ ಕಾಣಬೇಕು.
4. **Approve + Key** ಒತ್ತಿ; device limit (1–50) ಮತ್ತು validity days (ಗರಿಷ್ಠ 3650) ನಮೂದಿಸಿ.
5. ಸೃಷ್ಟಿಯಾದ Activation Key ಅನ್ನು ಅಂಗಡಿ ಮಾಲೀಕರಿಗೆ ಖಾಸಗಿಯಾಗಿ ಕಳುಹಿಸಿ.
6. ಗ್ರಾಹಕರು Login tab ನಲ್ಲಿ Activation Key ನಮೂದಿಸಿ Login ಮಾಡುತ್ತಾರೆ.
7. ಇನ್ನೊಂದು device ನಲ್ಲಿ ಅದೇ key ಬಳಿಸಿದರೆ device limit ಅನ್ವಯಿಸುತ್ತದೆ.

## 9. Admin Panel ಕಾರ್ಯಗಳು

- **Add new shop**: shop ವಿವರ ಸೇರಿಸಿ; checkbox ಸಕ್ರಿಯವಾಗಿದ್ದರೆ key ಕೂಡ ರಚಿಸುತ್ತದೆ.
- **Approve + Key**: pending registration ಗೆ key ಸೃಷ್ಟಿಸುತ್ತದೆ.
- **Extend validity**: expiry ಗೆ ಹೆಚ್ಚುವರಿ ದಿನಗಳನ್ನು ಸೇರಿಸುತ್ತದೆ.
- **Suspend / Reactivate**: license ಸ್ಥಿತಿಯನ್ನು ಬದಲಾಯಿಸುತ್ತದೆ.
- **Device limit**: 1 ರಿಂದ 50 ವರೆಗೆ ಬದಲಾಯಿಸುತ್ತದೆ.
- **Devices**: ನೋಂದಾಯಿತ device ID ಗಳನ್ನು ತೋರಿಸುತ್ತದೆ; ಪ್ರತ್ಯೇಕ device ಅಥವಾ ಎಲ್ಲಾ device ಗಳನ್ನು reset ಮಾಡಬಹುದು.
- **WhatsApp**: shop key ಅನ್ನು message ರೂಪದಲ್ಲಿ share ಮಾಡಲು link ತೆರೆಯುತ್ತದೆ. Key ಕಳುಹಿಸುವ ಮೊದಲು ಸರಿಯಾದ ಗ್ರಾಹಕನೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.
- **Payment requests**: backend ಗೆ ಬಂದ PENDING payment request ಅನ್ನು ಪರಿಶೀಲಿಸಿ Approve ಅಥವಾ Reject ಮಾಡಬಹುದು.

## 10. ಪ್ರತಿ ಗ್ರಾಹಕರ Google Drive Backup ಮತ್ತು ಡೇಟಾ ಪ್ರತ್ಯೇಕತೆ

1. ಪ್ರತಿ ಅಂಗಡಿಗೆ Admin Panel ಮೂಲಕ ಪ್ರತ್ಯೇಕ Activation Key ರಚಿಸಿ. ಒಂದೇ key ಅನ್ನು ಬೇರೆ ಅಂಗಡಿಗಳಿಗೆ ಹಂಚಬೇಡಿ.
2. ಗ್ರಾಹಕರು ತಮ್ಮ ಅಂಗಡಿಯ key ಬಳಸಿ login ಮಾಡಿದಾಗ ಆ key ಗೆ ಸೇರಿದ `shopId` ಆಧರಿಸಿ browser ನಲ್ಲಿ ಪ್ರತ್ಯೇಕ database ತೆರೆಯುತ್ತದೆ.
3. ಗ್ರಾಹಕರು Settings → Backup ತೆರೆಯಬೇಕು. Google OAuth Client ID ಅನ್ನು app ಮಾಲೀಕರು ಒಮ್ಮೆ configure ಮಾಡಿರಬೇಕು.
4. ಪ್ರತಿಯೊಬ್ಬ ಗ್ರಾಹಕರು ತಮ್ಮದೇ Google ಖಾತೆಯಿಂದ **Start Sync / Sync Now** ಒತ್ತಿ ಅನುಮತಿ ನೀಡಬೇಕು. Admin/ನಿಮ್ಮ ವೈಯಕ್ತಿಕ Google ಖಾತೆಯನ್ನು ಗ್ರಾಹಕರಿಗೆ ಬಳಸಬೇಡಿ.
5. Drive ನ `SBMDAS` folder ಒಳಗೆ `SBMDAS_<shopId>_sync.json` ಪ್ರತ್ಯೇಕ ಫೈಲ್ ರಚನೆಯಾಗುತ್ತದೆ. ಅದೇ Google ಖಾತೆಯಲ್ಲಿದ್ದರೂ ಬೇರೆ Shop ID ಗಳ ಫೈಲ್‌ಗಳು ಬೇರೆ.
6. Restore ಮಾಡುವಾಗ app ಪ್ರಸ್ತುತ license `shopId` ಮತ್ತು backup `shopId` ಒಂದೇ ಆಗಿದೆಯೇ ಪರಿಶೀಲಿಸುತ್ತದೆ. ಬೇರೆ ಅಂಗಡಿಯ backup ಆಗಿದ್ದರೆ restore ತಡೆಯುತ್ತದೆ.
7. ಇಬ್ಬರು test customers ಸೃಷ್ಟಿಸಿ, ವಿಭಿನ್ನ ಹೆಸರು/ಮಾರಾಟದ ದಾಖಲೆಗಳನ್ನು ಸೇರಿಸಿ. ಒಂದೇ browser ನಲ್ಲಿ ಒಬ್ಬರಿಂದ logout ಮಾಡಿ ಮತ್ತೊಬ್ಬರ key ಬಳಸಿ login ಮಾಡಿ; ಅವರ ದಾಖಲೆಗಳು ಪ್ರತ್ಯೇಕವಾಗಿವೆ ಎಂದು ಪರೀಕ್ಷಿಸಿ. ನಂತರ ಇಬ್ಬರಿಗೂ ತಮ್ಮದೇ Google Drive account ಬಳಸಿ Sync/Restore ಪರೀಕ್ಷಿಸಿ.

**ಹಳೆಯ ಆವೃತ್ತಿಯಿಂದ upgrade:** ಹಿಂದಿನ v6.4 build ಒಂದು browser database ಅನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತಿತ್ತು. ಹೊಸ build ಅದನ್ನು ಪ್ರತಿ `shopId` ಗೆ ಪ್ರತ್ಯೇಕಗೊಳಿಸುತ್ತದೆ; ಹಳೆಯ database ಅನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ migrate ಮಾಡುವುದಿಲ್ಲ, ಏಕೆಂದರೆ ಅದರಲ್ಲಿ ಹಲವು ಗ್ರಾಹಕರ ದಾಖಲೆಗಳು ಬೆರೆತಿರಬಹುದು. ಹಳೆಯ ಆವೃತ್ತಿಯಲ್ಲಿ ಪ್ರತಿ ಅಂಗಡಿಗೆ ಸರಿಯಾದ JSON export ತೆಗೆದು, ಹೊಸ build ನಲ್ಲಿ ಆ ಅಂಗಡಿಯ key ಬಳಸಿ login ಆದ ನಂತರ ಮಾತ್ರ ಆ backup import ಮಾಡಿ.

## 11. Google Sheet admin menu

Google spreadsheet ತೆರೆಯಿರಿ. `SBM Admin` menu ಮೂಲಕ selected shop approve, key create, expiry extend, suspend/reactivate ಮತ್ತು payment approve ಮಾಡಬಹುದು. ಈ menu spreadsheet owner/editor ಗಾಗಿ ಮಾತ್ರ; spreadsheet ಅನ್ನು ಸಾರ್ವಜನಿಕವಾಗಿ share ಮಾಡಬೇಡಿ.

## 12. ಕೊನೆಯ ಪರೀಕ್ಷಾ checklist — ನಿಜವಾದ customer data ಮುಂಚೆ

- [ ] `/exec?action=ping` browser ನಲ್ಲಿ JSON `ok:true` ತೋರಿಸುತ್ತದೆ.
- [ ] App ನ Test server connection ಯಶಸ್ವಿ.
- [ ] `#admin` ತೆರೆಯುತ್ತದೆ ಮತ್ತು ಸರಿಯಾದ username/password login ಆಗುತ್ತದೆ.
- [ ] ತಪ್ಪು password login ನಿರಾಕರಿಸುತ್ತದೆ.
- [ ] Admin panel ನಲ್ಲಿ shop list refresh ಆಗುತ್ತದೆ.
- [ ] Test registration spreadsheet ನಲ್ಲಿ PENDING ಆಗಿ ಬರುತ್ತದೆ.
- [ ] Approve + Key ಒಂದು key ರಚಿಸುತ್ತದೆ.
- [ ] Activation key customer browser ನಲ್ಲಿ login ಆಗುತ್ತದೆ.
- [ ] Device limit ಮೀರಿದ ಹೊಸ device ನಿರಾಕರಿಸಲಾಗುತ್ತದೆ.
- [ ] Suspend ಮಾಡಿದ key login ಆಗುವುದಿಲ್ಲ; reactivate ಮಾಡಿದ ನಂತರ expiry valid ಇದ್ದರೆ login ಆಗುತ್ತದೆ.
- [ ] Test shop data server backup/pull ಆಗುತ್ತದೆ ಮತ್ತು ಬೇರೆ shop ಗೆ ಕಾಣುವುದಿಲ್ಲ.
- [ ] Service worker ಹೊಸ version ಪಡೆಯಲು browser hard refresh ಮಾಡಿ; ಅಗತ್ಯವಿದ್ದರೆ site data/cache clear ಮಾಡಿ.
- [ ] Spreadsheet ಮತ್ತು Drive tenant folder backup ತೆಗೆದುಕೊಳ್ಳಿ.

## ಮುಖ್ಯ ಮಿತಿಗಳು ಮತ್ತು ಭದ್ರತೆ

- ಈ source code local syntax checks ಪಾಸಾಗಿದೆ; ಆದರೆ ನಿಮ್ಮ Google account ನ live deployment, permissions, Script Properties ಅಥವಾ admin credentials ಅನ್ನು ZIP ಪರಿಶೀಲನೆಯಿಂದ ದೃಢೀಕರಿಸಲಾಗುವುದಿಲ್ಲ. ಮೇಲಿನ live checklist ಅನ್ನು ನಿಮ್ಮ account ನಲ್ಲಿ ಮಾಡಬೇಕು.
- Apps Script Web App ಸಾರ್ವಜನಿಕವಾಗಿ ಲಭ್ಯವಿರಬೇಕು; admin API ಗೆ short-lived server-side session token ಕಡ್ಡಾಯ.
- Apps Script browser transport JSONP ಬಳಸುವುದರಿಂದ request parameters HTTPS query string ನಲ್ಲಿ ಹೋಗುತ್ತವೆ. Admin login ನಂತರ password ಬದಲು ಒಂದು ಗಂಟೆಯ session token ಬಳಸಲಾಗುತ್ತದೆ. ವಿಶ್ವಾಸಾರ್ಹ device/network ಮಾತ್ರ ಬಳಸಿ; admin credentials ಯಾರಿಗೂ ಹಂಚಬೇಡಿ.
- Browser device ID ಅನ್ನು copy/reset ಮಾಡಬಹುದು; ಇದು hardware-backed identity ಅಲ್ಲ.
- Offline lease ಮತ್ತು browser clock tamper-proof ಅಲ್ಲ. Online verification ಹೆಚ್ಚು ಸುರಕ್ಷಿತ.
- Backend ನಲ್ಲಿ manual payment request/approval ಇದೆ; customer-facing renewal/payment UI ಈ build ನಲ್ಲಿ ಇಲ್ಲ.
- Production ಬಳಕೆಗೆ ಮೊದಲು test shop ಬಳಸಿ ಎಲ್ಲಾ checklist ಮುಗಿಸಿ, spreadsheet ಮತ್ತು Drive backup ಇಡಿ.

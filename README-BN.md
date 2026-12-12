# Operation 2027 PWA — প্রথম সংস্করণ

## ফাইল
- `index.html`: Voice UI, Task Manager, local storage, AI Worker request placeholder
- `manifest.json`: PWA install settings
- `sw.js`: offline cache
- `icon.svg`: app icon

## Android-এ চালানোর সহজ উপায়
1. ZIP ফাইল Extract করো।
2. `index.html` ফাইল খুলে preview দেখতে পারো; তবে microphone ও PWA install-এর জন্য HTTPS hosting দরকার।
3. GitHub-এ নতুন public repository তৈরি করো।
4. Extract করা চারটি ফাইল repository-তে upload করো।
5. Repository Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save।
6. GitHub Pages URL Chrome-এ খোলো।
7. Chrome menu (⋮) → Add to Home screen / Install app।
8. প্রথমবার mic button চাপলে microphone permission Allow করো।

## গুরুত্বপূর্ণ সীমাবদ্ধতা
- Voice recognition সাধারণত Android Chrome-এ কাজ করে; browser/device support ভিন্ন হতে পারে এবং speech recognition-এর জন্য internet লাগতে পারে।
- Speech output device-এর installed voice-এর উপর নির্ভর করে।
- কাজ ও হস্তান্তরের অনুরোধ এই browser-এর localStorage-এ থাকে; browser data clear করলে মুছে যেতে পারে।
- এই সংস্করণে কোনো AI model/API সংযুক্ত নেই। AI Worker অংশটি এখন request save করে; বাস্তব গবেষণা/ওয়েব কাজ/মেসেজ পাঠায় না।
- API key কখনো `index.html`-এ বসাবে না। পরের ধাপে secure backend/proxy লাগবে।
- কোনো মেসেজ পাঠানো, আবেদন জমা, টাকা খরচ বা অ্যাকাউন্ট পরিবর্তন—স্পষ্ট অনুমতি ছাড়া করা হবে না।

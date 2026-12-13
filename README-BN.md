# Operation 2027 Hybrid v2 — বাংলা সেটআপ

## কী কাজ করে
- অফলাইনে: কাজ যোগ/সম্পন্ন/মুছা, আয়-ব্যয়, লক্ষ্য, লোকাল Mentor, ব্যাকআপ/রিস্টোর।
- অনলাইনে: Cloudflare Worker যুক্ত করলে Gemini AI chat।
- Voice input: Chrome-এর SpeechRecognition থাকলে; ডিভাইস/ব্রাউজারভেদে সাপোর্ট আলাদা।
- PWA: HTTPS hosting-এ install করা যায়।

## গুরুত্বপূর্ণ সীমাবদ্ধতা
এটি প্রথম ব্যক্তিগত সংস্করণ, পূর্ণ Android agent নয়। এটি অন্য অ্যাপ নিয়ন্ত্রণ, WhatsApp/Facebook-এ নিজে পাঠানো, বা স্বয়ংক্রিয়ভাবে চাকরির আবেদন করতে পারে না। API free quota ও model availability বদলাতে পারে। এই সংস্করণে browser localStorage ব্যবহৃত—ফোন/ব্রাউজারের ডেটা মুছে গেলে তথ্য হারাতে পারে, তাই Backup নিয়মিত ডাউনলোড করো।

## GitHub Pages আপডেট
1. ZIP Extract করো।
2. GitHub repository `operation-2027-agent` খোলো।
3. Add file → Upload files।
4. এই ফোল্ডারের `index.html`, `app.js`, `manifest.json`, `sw.js`, `icon.svg` আপলোড করে Commit changes দাও।
5. কয়েক মিনিট পর GitHub Pages URL Chrome-এ খুলে refresh করো। পুরনো cache থাকলে site data/cache clear করে আবার খুলতে হতে পারে।

## Online AI সংযোগ (ঐচ্ছিক, ফ্রি tier সীমার মধ্যে)
1. Cloudflare account-এ Workers & Pages → Create Worker → Deploy।
2. Worker-এর Quick Edit / Edit code-এ `cloudflare-worker.js`-এর সম্পূর্ণ কোড বসিয়ে Save and Deploy।
3. Worker → Settings → Variables and Secrets-এ দুইটি Secret যোগ করো:
   - `GEMINI_API_KEY` = Google AI Studio থেকে তৈরি API key
   - `APP_ACCESS_CODE` = নিজের বানানো দীর্ঘ, গোপন access code
4. চাইলে Variable `GEMINI_MODEL` = `gemini-3.1-flash-lite` সেট করো। Model access ও free quota Google-এর অ্যাকাউন্ট/দেশ/সময়ের ওপর নির্ভরশীল; API key বানানোর আগে Google AI Studio-তে বর্তমান Free Tier দেখে নাও।
5. অ্যাপের Settings-এ Worker URL এবং একই Access Code বসিয়ে Save করো।
6. Test Connection চাপো।

## নিরাপত্তা
- Gemini API key কখনো GitHub, app.js বা chat-এ লিখবে না। শুধু Cloudflare Worker Secret-এ রাখবে।
- APP_ACCESS_CODE ব্যক্তিগত রাখবে। Worker URL একা যথেষ্ট নিরাপত্তা নয়।
- Gemini Free Tier-এ পাঠানো কনটেন্ট Google-এর পণ্য উন্নতিতে ব্যবহৃত হতে পারে—ব্যক্তিগত/অতি সংবেদনশীল তথ্য পাঠিও না।
- Worker-এ public CORS আছে কারণ Pages ও Worker আলাদা host হতে পারে; আসল যাচাই Access Code দিয়ে হয়। Public edition-এর আগে proper user authentication, rate limiting, per-user storage ও privacy policy লাগবে।
- API-তে ফ্রি quota শেষ হলে online AI বন্ধ হতে পারে; offline features চালু থাকবে.

## ফাইল
- `index.html`, `app.js`: PWA UI ও logic
- `manifest.json`, `sw.js`, `icon.svg`: install/offline
- `cloudflare-worker.js`: secure server-side Gemini proxy

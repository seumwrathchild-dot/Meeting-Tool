# WALMEET — 100–200 Participants LiveKit SFU Setup Guide

এই ফোল্ডারে আপনার নিজস্ব **LiveKit SFU (100–200 জন একসাথে ভিডিও কল)** চালু করার সব ফাইল রেডি করে দেওয়া হয়েছে।

## Recommended VPS Specs (100–200 Concurrent Users)
- **OS:** Ubuntu 22.04 / 24.04 LTS
- **CPU / RAM:** **4–8 vCPU, 8–16 GB RAM** (যেমন: Hetzner, Contabo, DigitalOcean, Linode)
- **Bandwidth:** কমপক্ষে 200+ Mbps / 5–10 TB মাসিক ট্রাফিক
- **Domain:** একটি ডোমেইন/সাবডোমেইন (`livekit.yourdomain.com` ও `turn.yourdomain.com` → আপনার VPS IP)

## ১ কমান্ডে সার্ভার চালু করার নিয়ম
1. `livekit-vps/` ফোল্ডারটি আপনার VPS-এ আপলোড করুন।
2. SSH করে নিচের কমান্ডটি চালান:
   ```bash
   cd livekit-vps
   bash setup.sh yourdomain.com
   ```
3. স্ক্রিনে যে ৩টি মান দেখাবে সেগুলো সংরক্ষণ করুন:
   - `LIVEKIT_URL=wss://livekit.yourdomain.com`
   - `LIVEKIT_API_KEY=...`
   - `LIVEKIT_API_SECRET=...`

## সবচেয়ে সহজ বিকল্প (কোনো VPS ছাড়া)
1. **[cloud.livekit.io](https://cloud.livekit.io)**-এ ফ্রি অ্যাকাউন্ট খুলুন।
2. প্রজেক্ট তৈরি করে `LIVEKIT_URL`, `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET` কপি করে দিন।
3. Render Dashboard → **WALMEET → Environment** এ এই ৩টি Variable যোগ করলেই সার্ভার প্রস্তুত!

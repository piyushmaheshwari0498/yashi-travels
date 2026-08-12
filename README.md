# ✈️ Yashi Travels - Single Page Landing Page

A modern, high-converting, single-page landing page for **Yashi Travels** (managed by **Ekta Mehta**). Built with **Next.js 14 (App Router)**, **Tailwind CSS**, and **TypeScript**, ready for instant zero-config deployment on **Vercel**.

---

## ✨ Features

- **Custom Brand Theme**: Color palette and typography styled after the official Yashi Travels logo (Teal `#2b8998`, Gold `#c5a059`, Dark Charcoal `#1c242b`, and soft map textures).
- **Core Services Offered**:
  - Passport Making & Renewal
  - Visa Assistance (Tourist, Business, Schengen, USA, UK, Dubai, etc.)
  - Domestic & International Flights
  - Customized Holiday & Honeymoon Travel Packages
  - Travel Insurance
  - Hotel Recommendation & Booking
- **Instagram Reviews Section**:
  - Showcases customer feedback screenshots.
  - Interactive Lightbox modal to view full-sized screenshots.
  - Easy update method via `data/reviews.ts`.
- **Inquiry & Lead Generation Form**:
  - Instant submission with validation.
  - Automated Nodemailer email alert sent to `yashi.travels25@gmail.com`.
  - Formats every lead as a **CSV / Excel ready row** with status tracking columns (`Status`, `Contacted?`, `Follow-up Date`, `Notes`) so you can easily maintain lead tracking in Excel / Google Sheets.
  - 1-Click WhatsApp redirect button for the customer to send their inquiry directly to **Ekta Mehta** (`+91 94094 38186`).

---

## 🛠️ Project Structure

```
yashi-travels-landing/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts         # Vercel Serverless Function (Emails & CSV Lead Generation)
│   ├── globals.css              # Custom Tailwind styles & fonts
│   ├── layout.tsx               # Root layout & SEO metadata
│   └── page.tsx                 # Full Single Page Landing Page UI
├── data/
│   └── reviews.ts               # Configuration file to update Instagram review screenshots
├── public/
│   └── reviews/                 # Put your custom screenshot images here (.jpg, .png)
├── package.json
├── tailwind.config.js
├── next.config.js
└── tsconfig.json
```

---

## 🚀 How to Deploy on Vercel via GitHub

### Step 1: Push to GitHub

1. Open your terminal in this project folder:
   ```bash
   cd yashi-travels-landing
   git init
   git add .
   git commit -m "Initial commit of Yashi Travels landing page"
   ```
2. Create a new repository on GitHub (e.g. `yashi-travels-website`).
3. Connect and push your code:
   ```bash
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/yashi-travels-website.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Deploy on Vercel

1. Log in to [Vercel](https://vercel.com).
2. Click **Add New** → **Project**.
3. Import your GitHub repository (`yashi-travels-website`).
4. Framework Preset will automatically detect **Next.js**.
5. *(Optional)* Add Environment Variables for Email alerts & Google Sheets Webhooks:
   - `SMTP_USER`: `yashi.travels25@gmail.com`
   - `SMTP_PASS`: *Your Gmail App Password*
   - `NOTIFICATION_EMAIL`: `yashi.travels25@gmail.com`
   - `GOOGLE_SHEETS_WEBHOOK_URL`: *(Optional Make.com / Google Apps Script webhook URL)*
6. Click **Deploy**. Your site will be live in ~60 seconds!

---

## 📊 How to Keep & Track Lead Details in Excel / Google Sheets

1. **Copy-Paste Method**: Whenever a customer submits an inquiry, the success window displays a **"Copy Row for Excel"** button. Clicking it copies a pre-formatted row directly to your clipboard:
   ```csv
   "12/08/2026, 10:00 AM","Ramesh Patel","9828111896","ramesh@gmail.com","Visa Assistance","Dubai","2026-09-15","Need urgent visa processing","New Inquiry","Pending","",""
   ```
   Simply open your Excel spreadsheet and press `Ctrl + V`!
2. **Automated Google Sheets Sync**: Add a Google Apps Script or Zapier/Make.com webhook to `GOOGLE_SHEETS_WEBHOOK_URL` in Vercel to auto-append every lead as a new row in your spreadsheet.

---

## 📸 How to Add & Update Instagram Review Screenshots

1. Save your Instagram feedback screenshots as `.png` or `.jpg` inside the `public/reviews/` folder (e.g. `public/reviews/review-dubai.jpg`).
2. Open `data/reviews.ts` in your code editor.
3. Add or modify an entry in `reviewsData`:
   ```ts
   {
     id: "rev-5",
     customerName: "Sneha Kapadia",
     instagramHandle: "@sneha_k",
     tripDetails: "Maldives Package",
     rating: 5,
     screenshotUrl: "/reviews/review-maldives.jpg",
     caption: "Best travel booking experience with Ekta Mehta!",
     date: "August 2026"
   }
   ```
4. Push changes to GitHub—Vercel will automatically update your live website!

---

## 📞 Business Contact Information

- **Business Name**: Yashi Travels
- **Contact Person**: Ekta Mehta
- **Phone**: +91 94094 38186 | +91 81288 41707
- **Email**: yashi.travels25@gmail.com
- **Instagram / Socials**: @YASHI_TRAVELS

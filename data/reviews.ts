export interface Review {
  id: string;
  customerName: string;
  instagramHandle?: string;
  tripDetails: string;
  rating: number; // 1 to 5
  screenshotUrl: string; // Image path or URL (e.g., '/reviews/review1.jpg' or Instagram post URL)
  caption?: string;
  date?: string;
}

/**
 * EASY UPDATE GUIDE FOR INSTAGRAM REVIEWS:
 * 1. Place your Instagram review screenshot images inside the `public/reviews/` directory.
 * 2. Add a new object entry below in `reviewsData`.
 * 3. Update or replace any existing items whenever you get new customer feedback on Instagram (@YASHI_TRAVELS).
 */
export const reviewsData: Review[] = [
  {
    id: "rev-1",
    customerName: "Priya & Rohan Sharma",
    instagramHandle: "@priya_rohan_travels",
    tripDetails: "Bali Honeymoon Package",
    rating: 5,
    screenshotUrl: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    caption: "Ekta ji made our Bali trip completely hassle-free! Right from flight bookings to visa & luxury resorts. Highly recommended!",
    date: "July 2026"
  },
  {
    id: "rev-2",
    customerName: "Ankit Patel",
    instagramHandle: "@ankit_p_88",
    tripDetails: "Dubai Visa & Flight Booking",
    rating: 5,
    screenshotUrl: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    caption: "Fastest visa assistance ever! Got my Dubai tourist visa processed within 48 hours without any issues.",
    date: "June 2026"
  },
  {
    id: "rev-3",
    customerName: "Mehta Family",
    instagramHandle: "@mehta_family_diaries",
    tripDetails: "Europe Group Tour",
    rating: 5,
    screenshotUrl: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=800&q=80",
    caption: "Everything was perfectly planned—from hotel stays to internal travel insurance & local recommendations. Thank you Yashi Travels!",
    date: "May 2026"
  },
  {
    id: "rev-4",
    customerName: "Siddharth Verma",
    instagramHandle: "@sid_v_official",
    tripDetails: "Schengen Visa & Switzerland Holiday",
    rating: 5,
    screenshotUrl: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80",
    caption: "Special thanks to Ekta Mehta for guiding us step-by-step for our Schengen visa application. Smooth experience!",
    date: "April 2026"
  }
];

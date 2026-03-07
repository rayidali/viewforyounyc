/**
 * One-time script to seed existing reviews into Firestore.
 * Run with: npx tsx scripts/seed-reviews.ts
 */
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs, query, where } from "firebase/firestore";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const SEED_REVIEWS = [
  {
    name: "Pablo",
    review: "View For You helped me and my roommate a lot while looking for a place being from out of town. If you are moving from out of town and don't know how to look for apartments, try View For You!",
    rating: 5,
    insta: "lpablopadres",
    verified: true,
    createdAt: new Date("2024-06-01").getTime(),
  },
  {
    name: "Mia",
    review: "very honest, reliable, and patient. makes the process very easy. Without him I wouldn't have got an apartment!",
    rating: 5,
    insta: "sansvisagess",
    verified: true,
    createdAt: new Date("2024-07-01").getTime(),
  },
];

async function seed() {
  const reviewsRef = collection(db, "reviews");

  for (const review of SEED_REVIEWS) {
    // Check if this review already exists (by name + insta) to avoid duplicates
    const existing = await getDocs(query(reviewsRef, where("name", "==", review.name), where("insta", "==", review.insta)));
    if (!existing.empty) {
      console.log(`Skipping "${review.name}" — already exists`);
      continue;
    }
    const docRef = await addDoc(reviewsRef, review);
    console.log(`Added "${review.name}" → ${docRef.id}`);
  }

  console.log("Done!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});

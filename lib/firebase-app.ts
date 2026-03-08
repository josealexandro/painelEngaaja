import {
  initializeApp,
  getApps,
  getApp,
  type FirebaseApp,
  type FirebaseOptions
} from "firebase/app";

const engaajaConfig: FirebaseOptions = {
  apiKey: process.env.NEXT_PUBLIC_ENGAAJA_FIREBASE_API_KEY ?? "",
  authDomain: process.env.NEXT_PUBLIC_ENGAAJA_FIREBASE_AUTH_DOMAIN ?? "",
  projectId: process.env.NEXT_PUBLIC_ENGAAJA_FIREBASE_PROJECT_ID ?? "",
  storageBucket: process.env.NEXT_PUBLIC_ENGAAJA_FIREBASE_STORAGE_BUCKET ?? "",
  messagingSenderId:
    process.env.NEXT_PUBLIC_ENGAAJA_FIREBASE_MESSAGING_SENDER_ID ?? "",
  appId: process.env.NEXT_PUBLIC_ENGAAJA_FIREBASE_APP_ID ?? ""
};

const chaamaConfig: FirebaseOptions = {
  apiKey: process.env.NEXT_PUBLIC_CHAAMA_FIREBASE_API_KEY ?? "",
  authDomain: process.env.NEXT_PUBLIC_CHAAMA_FIREBASE_AUTH_DOMAIN ?? "",
  projectId: process.env.NEXT_PUBLIC_CHAAMA_FIREBASE_PROJECT_ID ?? "",
  storageBucket: process.env.NEXT_PUBLIC_CHAAMA_FIREBASE_STORAGE_BUCKET ?? "",
  messagingSenderId:
    process.env.NEXT_PUBLIC_CHAAMA_FIREBASE_MESSAGING_SENDER_ID ?? "",
  appId: process.env.NEXT_PUBLIC_CHAAMA_FIREBASE_APP_ID ?? ""
};

function getOrInitApp(name: string, config: FirebaseOptions): FirebaseApp {
  const existing = getApps().find((app) => app.name === name);
  if (existing) return existing;
  return initializeApp(config, name);
}

export const engaajaApp = getOrInitApp("engaaja", engaajaConfig);
export const chaamaApp = getOrInitApp("chaama", chaamaConfig);


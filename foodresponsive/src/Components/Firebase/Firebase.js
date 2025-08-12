

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const Firebase = {
  apiKey: "AIzaSyDEbNs5qSHo3FmWd5_tu7lMaKgYuUCKH9Q",
  authDomain: "food-otp-20aa2.firebaseapp.com",
  projectId: "food-otp-20aa2",
  storageBucket: "food-otp-20aa2.appspot.com",
  messagingSenderId: "733844293985",
  appId: "1:733844293985:web:4f23187e0f3e7cc1225d20"
};

const app = initializeApp(Firebase);

export const auth = getAuth(app);



// export const auth = initializeAuth(app, {
//   persistence: [],
//   popupRedirectResolver: undefined,
// });


// firebaseConfig.js



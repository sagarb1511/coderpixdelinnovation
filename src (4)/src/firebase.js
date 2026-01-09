// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";

// const firebaseConfig = {
//   apiKey: "AIzaSyAGpznqp-blzbe076TnNpxLFXh3mawsTQY",
//   authDomain: "nodejs-2d35a.firebaseapp.com",
//   databaseURL: "https://nodejs-2d35a-default-rtdb.firebaseio.com",
//   projectId: "nodejs-2d35a",
//   storageBucket: "nodejs-2d35a.appspot.com",
//   messagingSenderId: "794426375729",
//   appId: "1:794426375729:web:252f3e69d8eed8de9e9f10",
//   measurementId: "G-HSEHMJLNV1"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);


// src/firebase.js (or wherever your config file is)







// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAGpznqp-blzbe076TnNpxLFXh3mawsTQY",
  authDomain: "nodejs-2d35a.firebaseapp.com",
  databaseURL: "https://nodejs-2d35a-default-rtdb.firebaseio.com",
  projectId: "nodejs-2d35a",
  storageBucket: "nodejs-2d35a.appspot.com",
  messagingSenderId: "794426375729",
  appId: "1:794426375729:web:252f3e69d8eed8de9e9f10",
  measurementId: "G-HSEHMJLNV1"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const database = getDatabase(app);
const storage = getStorage(app);

export { auth, database, storage, analytics };
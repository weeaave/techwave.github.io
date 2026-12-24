import { initializeApp } from 'firebase/app'

// Public client config. Access is restricted by Firestore rules, not by this key.
const firebaseConfig = {
  apiKey: 'AIzaSyAEYNAwLhIbMm1AN4jqUQBXlvyz8ZkI1lM',
  authDomain: 'techwave-demo-cc.firebaseapp.com',
  projectId: 'techwave-demo-cc',
  storageBucket: 'techwave-demo-cc.firebasestorage.app',
  messagingSenderId: '905112704170',
  appId: '1:905112704170:web:7bc4fbbb4a679520d5acd3',
}

const app = initializeApp(firebaseConfig)

export type DemoRequest = {
  name: string
  email: string
  message: string
}

// Auth and Firestore load on demand so they stay out of the initial bundle.
export async function saveDemoRequest(input: DemoRequest) {
  const [{ getAuth, signInAnonymously }, { addDoc, collection, getFirestore, serverTimestamp }] =
    await Promise.all([import('firebase/auth'), import('firebase/firestore')])

  const auth = getAuth(app)
  if (!auth.currentUser) await signInAnonymously(auth)

  const db = getFirestore(app)
  return addDoc(collection(db, 'demoRequests'), {
    ...input,
    createdAt: serverTimestamp(),
    source: 'techwave-demo-site',
  })
}

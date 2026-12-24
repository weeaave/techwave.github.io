import { initializeApp } from 'firebase/app'
import { getAnalytics, isSupported } from 'firebase/analytics'

const firebaseConfig = {
  apiKey: 'AIzaSyAEYNAwLhIbMm1AN4jqUQBXlvyz8ZkI1lM',
  authDomain: 'techwave-demo-cc.firebaseapp.com',
  projectId: 'techwave-demo-cc',
  storageBucket: 'techwave-demo-cc.firebasestorage.app',
  messagingSenderId: '905112704170',
  appId: '1:905112704170:web:7bc4fbbb4a679520d5acd3',
  measurementId: 'G-M8W298TMYH',
}

const app = initializeApp(firebaseConfig)

if (typeof window !== 'undefined') {
  void isSupported().then((supported) => {
    if (supported) getAnalytics(app)
  }).catch(() => undefined)
}

export async function saveDemoRequest(input: { name: string; email: string; message: string }) {
  const [{ getAuth, signInAnonymously }, { addDoc, collection, getFirestore, serverTimestamp }] = await Promise.all([
    import('firebase/auth'),
    import('firebase/firestore'),
  ])
  const auth = getAuth(app)
  const db = getFirestore(app)
  if (!auth.currentUser) await signInAnonymously(auth)
  return addDoc(collection(db, 'demoRequests'), {
    ...input,
    createdAt: serverTimestamp(),
    source: 'techwave-demo-site',
  })
}

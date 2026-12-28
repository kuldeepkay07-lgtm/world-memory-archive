import { firebaseConfig } from './firebase-config.js';

let authApi;
let authClient;
let firebaseApp;

const isConfigured = () => Boolean(
  firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith('YOUR_') &&
  firebaseConfig.authDomain && !firebaseConfig.authDomain.startsWith('YOUR_') &&
  firebaseConfig.projectId && !firebaseConfig.projectId.startsWith('YOUR_') &&
  firebaseConfig.appId && !firebaseConfig.appId.startsWith('YOUR_')
);

async function loadFirebase() {
  if (authApi) return;
  if (!isConfigured()) throw new Error('Firebase settings are missing. Add your web app config to firebase-config.js.');

  const version = '13.5.1';
  const [appSdk, authSdk] = await Promise.all([
    import(`https://www.gstatic.com/firebasejs/${version}/firebase-app.js`),
    import(`https://www.gstatic.com/firebasejs/${version}/firebase-auth.js`),
  ]);
  firebaseApp = appSdk.getApps().length ? appSdk.getApp() : appSdk.initializeApp(firebaseConfig);
  authClient = authSdk.getAuth(firebaseApp);
  authApi = authSdk;
}

export async function initializeAccount() {
  if (!isConfigured()) return { configured: false, user: null, watch: null };
  try {
    await loadFirebase();
    const user = await new Promise((resolve, reject) => {
      const unsubscribe = authApi.onAuthStateChanged(authClient, (currentUser) => {
        unsubscribe();
        resolve(currentUser);
      }, reject);
    });
    return {
      configured: true,
      user,
      watch: (callback) => authApi.onAuthStateChanged(authClient, callback),
    };
  } catch (error) {
    // Keep the private archive usable when auth services are unavailable.
    console.warn('World account service is unavailable; continuing in local mode.', error);
    return { configured: true, user: null, watch: null, error };
  }
}

export async function signInWithEmail(email, password) {
  await loadFirebase();
  return authApi.signInWithEmailAndPassword(authClient, email, password);
}

export async function createEmailAccount(email, password, name) {
  await loadFirebase();
  const credential = await authApi.createUserWithEmailAndPassword(authClient, email, password);
  if (name) await authApi.updateProfile(credential.user, { displayName: name });
  return credential;
}

export async function signInWithGoogle() {
  await loadFirebase();
  return authApi.signInWithPopup(authClient, new authApi.GoogleAuthProvider());
}

export async function signInWithGitHub() {
  await loadFirebase();
  return authApi.signInWithPopup(authClient, new authApi.GithubAuthProvider());
}

export async function signOutAccount() {
  await loadFirebase();
  return authApi.signOut(authClient);
}

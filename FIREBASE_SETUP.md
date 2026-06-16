# Firebase Setup Guide

This guide will help you set up Firebase as your backend with Authentication and Firestore for your agricultural app.

## 📋 Prerequisites

- Firebase project ID: `628501534471`
- Node.js and npm/pnpm installed

## 🔧 Step 1: Install Firebase Dependencies

Run the following command in your frontend directory:

```bash
cd src/frontend
pnpm install
```

Or if using npm:

```bash
cd src/frontend
npm install
```

## 🔑 Step 2: Get Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project (ID: `628501534471`)
3. Click on the gear icon ⚙️ → Project settings
4. Scroll down to "Your apps" section
5. Click on the web app icon (</>)
6. Register your app if not already registered
7. Copy the Firebase configuration object

Your config should look like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "628501534471",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```

## 🔐 Step 3: Enable Authentication Providers

1. In Firebase Console, go to **Build** → **Authentication**
2. Click **Get Started**
3. Enable **Email/Password** sign-in method:
   - Click on Email/Password
   - Enable it
   - Click Save
4. Enable **Google** sign-in method:
   - Click on Google
   - Enable it
   - Add your project domain to authorized domains
   - Click Save

## 🗄️ Step 4: Set Up Firestore Database

1. In Firebase Console, go to **Build** → **Firestore Database**
2. Click **Create Database**
3. Choose a location (preferably closest to your users)
4. Start in **Test Mode** (for development)
5. Click **Create**

## 📝 Step 5: Update Environment Variables

Add the Firebase configuration values to your `.env.production` file:

```bash
# Firebase Configuration (Project ID: 628501534471)
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=628501534471
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Also update `.env.local` for local development.

## 🚀 Step 6: Use Firebase in Your Application

### Authentication Component

Import and use the `FirebaseAuth` component in your app:

```tsx
import { FirebaseAuth } from './components/FirebaseAuth';

function App() {
  return (
    <div>
      <FirebaseAuth />
    </div>
  );
}
```

### Using the Authentication Hook

```tsx
import { useFirebaseAuth } from './lib/hooks/useFirebaseAuth';

function MyComponent() {
  const { user, isAuthenticated, signIn, logout } = useFirebaseAuth();
  
  if (isAuthenticated) {
    return <div>Welcome, {user?.email}</div>;
  }
  
  return <div>Please sign in</div>;
}
```

### Using Firestore

```tsx
import { addDocument, getDocument, updateDocument } from './lib/firestore';

// Add a user profile
await addDocument('users', {
  name: 'John Doe',
  email: 'john@example.com',
  farmSize: '5 acres'
});

// Get user data
const userData = await getDocument('users', userId);

// Update user data
await updateDocument('users', userId, {
  farmSize: '10 acres'
});
```

## 🔒 Step 7: Configure Firestore Security Rules

For development, you can use test mode rules. For production, update your Firestore security rules in the Firebase Console:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 📱 Step 8: Test Your Setup

1. Start your development server
2. Navigate to the page with `FirebaseAuth` component
3. Test email/password sign-up
4. Test email/password sign-in
5. Test Google sign-in
6. Verify data is stored in Firestore

## 🎯 Common Use Cases

### User Profile Management

```tsx
import { createUserProfile, getUserData, updateUserData } from './lib/firestore';

// Create user profile after sign-up
const userId = user.uid;
await createUserProfile(userId, {
  email: user.email,
  displayName: user.displayName,
  createdAt: new Date()
});

// Get user data
const profile = await getUserData(userId);

// Update user profile
await updateUserData(userId, {
  farmLocation: 'Punjab, India',
  crops: ['Wheat', 'Rice']
});
```

### Store Farm Data

```tsx
// Add farm data
await addDocument('farms', {
  userId: user.uid,
  name: 'My Farm',
  location: 'Punjab',
  size: 5,
  crops: ['Wheat', 'Rice']
});

// Query user's farms
const userFarms = await queryDocuments('farms', [
  { field: 'userId', operator: '==', value: user.uid }
]);
```

## 🐛 Troubleshooting

### Firebase not initialized
- Ensure all environment variables are set correctly
- Check that Firebase is installed: `pnpm list firebase`

### Authentication errors
- Verify authentication providers are enabled in Firebase Console
- Check that your domain is added to authorized domains
- Ensure API key is correct

### Firestore permission errors
- Check Firestore security rules
- Ensure user is authenticated before accessing data
- Verify collection names match in your code

## 📚 Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [Authentication Documentation](https://firebase.google.com/docs/auth)

## ✅ Next Steps

1. Complete the Firebase Console setup
2. Add your Firebase config to environment variables
3. Install dependencies
4. Test authentication flow
5. Implement Firestore operations for your agricultural data
6. Set up proper security rules for production

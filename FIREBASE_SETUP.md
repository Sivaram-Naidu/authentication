# Firebase Setup Guide for Beginners

Follow these simple steps to set up the backend for your application using Firebase. This will allow users to sign up and log in.

## Step 1: Create a Firebase Project
1.  Go to the [Firebase Console](https://console.firebase.google.com/).
2.  Click on **"Create a project"** (or "Add project").
3.  **Enter a project name** (e.g., `MyAuthApp`).
4.  (Optional) You can disable Google Analytics for this simple project to save time.
5.  Click **"Create project"** and wait for it to finish.
6.  Click **"Continue"**.

## Step 2: Enable Authentication
1.  In your project dashboard, look for **"Build"** in the left menu and click **"Authentication"**.
2.  Click **"Get started"**.
3.  In the **"Sign-in method"** tab, click on **"Email/Password"**.
4.  Toggle the **"Enable"** switch to **On**.
5.  (Optional) Leave "Email link (passwordless sign-in)" disabled.
6.  Click **"Save"**.

## Step 3: Get Your Configuration Keys
1.  Click on the **Gear icon** (Settings) next to "Project Overview" in the top-left sidebar and select **"Project settings"**.
2.  Scroll down to the **"Your apps"** section (it might say "There are no apps in your project yet").
3.  Click on the **Web icon** `</>` (it looks like open/close brackets).
4.  **Register app**: Enter a nickname (e.g., `MyWebApp`) and click **"Register app"**.
5.  You will see a code block under "Add Firebase SDK". Look for the `firebaseConfig` object:
    ```javascript
    const firebaseConfig = {
      apiKey: "AIzaSy...",
      authDomain: "...",
      projectId: "...",
      storageBucket: "...",
      messagingSenderId: "...",
      appId: "..."
    };
    ```
6.  **Copy this entire object** (or keep the tab open).

## Step 4: Connect to Your Code
1.  Open the file `src/firebase.js` in your code editor.
2.  Find the section that looks like this:
    ```javascript
    const firebaseConfig = {
      apiKey: "PASTE_YOUR_API_KEY_HERE",
      authDomain: "PASTE_YOUR_AUTH_DOMAIN_HERE",
      projectId: "PASTE_YOUR_PROJECT_ID_HERE",
      storageBucket: "PASTE_YOUR_STORAGE_BUCKET_HERE",
      messagingSenderId: "PASTE_YOUR_MESSAGING_SENDER_ID_HERE",
      appId: "PASTE_YOUR_APP_ID_HERE"
    };
    ```
3.  Replace the `"PASTE_..."` text with the actual values from Step 3.
    *   Example: `apiKey: "AIzaSyD5..."` (make sure to keep the quotes!).

## Step 5: Test It!
1.  Save the `src/firebase.js` file.
2.  Run your app with `npm run dev` (if it's not already running).
3.  Try to Sign Up with an email and password.

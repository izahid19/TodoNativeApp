# Todo Mobile Application

This is a full-stack Todo application built with React Native (Expo) and Node.js (Express + MongoDB).

## Structure

- `frontend/`: React Native Expo application
- `backend/`: Node.js Express API

## Prerequisites

- Node.js installed
- MongoDB Atlas account (or local MongoDB)
- Expo Go app on your phone (or Android Studio/Xcode for emulators)

## Setup & Running

### Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
   The server will run on `http://localhost:5000`.

### Frontend

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. **Important**: Update the API URL in `src/api/axios.js` if needed.
   - For Android Emulator: Use `http://10.0.2.2:5000/api`
   - For iOS Simulator / Web: Use `http://localhost:5000/api`
   - For Physical Device: Use your computer's local IP address (e.g., `http://192.168.1.5:5000/api`)

4. Start the Expo app:
   ```bash
   npx expo start
   ```
5. Scan the QR code with Expo Go or press `a` for Android / `i` for iOS simulator.

## Features

- **Authentication**: Login and Signup with JWT.
- **Dashboard**: View, Create, Delete, and Mark todos as completed.
- **Profile**: View user details and Logout.
- **Persistent Login**: Uses `expo-secure-store` to persist the auth token.

## Tech Stack

- **Frontend**: React Native, Expo, React Navigation, Axios
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT, Bcryptjs

## Demo Video

[![Watch Application Demo](screenshots/photo_2025-12-01_00-38-54.jpg)](screenshots/video_2025-12-01_00-46-16.mp4)

*Click the image above to watch the demo video*

## Screenshots

| Login / Signup | Dashboard |
|:---:|:---:|
| <img src="screenshots/photo_2025-12-01_00-38-54.jpg" width="250" /> | <img src="screenshots/photo_2025-12-01_00-38-54 (2).jpg" width="250" /> |
| <img src="screenshots/photo_2025-12-01_00-38-54 (3).jpg" width="250" /> | <img src="screenshots/photo_2025-12-01_00-38-54 (4).jpg" width="250" /> |

| Features | Profile & Settings |
|:---:|:---:|
| <img src="screenshots/photo_2025-12-01_00-38-54 (5).jpg" width="250" /> | <img src="screenshots/photo_2025-12-01_00-38-54 (6).jpg" width="250" /> |
| <img src="screenshots/photo_2025-12-01_00-38-54 (7).jpg" width="250" /> | <img src="screenshots/photo_2025-12-01_00-38-54 (8).jpg" width="250" /> |

### Additional Views
<div style="display: flex; flex-wrap: wrap; gap: 10px;">
<img src="screenshots/photo_2025-12-01_00-38-54 (9).jpg" width="200" />
<img src="screenshots/photo_2025-12-01_00-38-55.jpg" width="200" />
<img src="screenshots/photo_2025-12-01_00-38-55 (2).jpg" width="200" />
<img src="screenshots/photo_2025-12-01_00-38-55 (3).jpg" width="200" />
</div>

# React Native To-Do App with User Authentication

## Project Overview

This project is a mobile To-Do list application built using **React Native CLI** with **TypeScript**. It features user registration and login, task creation with title, description, date-time, deadline, and priority fields, along with the ability to mark tasks as completed or delete them.

## Features

- User Registration and Login with email/password
- Add, Edit, and Delete tasks
- Mark tasks as Completed (which deletes task)
- View task list with status indicators
- Clean and maintainable code with custom reusable components
- Simple state handled locally with React hooks and navigation params
- Backend API integration with Node.js and MongoDB deployed on Render

## Setup Instructions

### Prerequisites

- Node.js and npm installed
- React Native CLI environment set up (for Android/iOS)
- Android Studio or Xcode installed for device emulators or physical devices
- Internet connection to reach backend API hosted on Render

### Installation

1. Clone the repo:
git clone 
cd 

text

2. Install dependencies:
npm install

text

3. Start Metro bundler and run app on device or emulator:
npx react-native run-android

Or for iOS
npx react-native run-ios

text

## Important Notes

- The backend API is deployed on the **free Render.com tier**:
- The server may go to sleep during inactivity, causing initial delay on API calls.
- API may be unavailable or slow if backend is offline or during maintenance.
- Ensure stable internet connectivity for API functions to work reliably.
- You may run a local backend server for offline or faster testing if needed.

## How This Assignment Differs from Others

- Implements full **user authentication** flow, not limited to simple to-do list actions.
- Supports **rich task data**: description, date/time, deadline, priority fields.
- Uses modern React Native practices with **custom modal dialogs** and reusable components.
- Integrates with a real backend API, simulating a production-level application.
- Includes thoughtful UX improvements such as loading indicators, validation, and modals.
- State management is efficiently handled with React hooks and navigation params, avoiding unnecessary complexity.

## Suggestions for Future Improvements

- Add sorting and filtering options for tasks by deadline, priority, or status
- Enhance UI with animations and improved design system
- Add offline support and local data sync
- Implement push notifications for task reminders
- Expand backend to support task categories or tags

## Contact

For questions, feedback, or support, please reach out at **sarfarazahmedkl@modulusseventeen.com**

---

Thank you for reviewing my assignment submission!
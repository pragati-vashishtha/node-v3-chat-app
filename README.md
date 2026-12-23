# Real-Time Chat Application

A real-time web-based chat application built with Node.js, Express, and Socket.IO. Users can join chat rooms, exchange messages instantly, view room participants, and share their locations.

## Features

- **Room-Based Chat:** Join chat rooms using a username and room name.
- **Real-Time Messaging:** Exchange messages instantly using Socket.IO.
- **User Management:** Validate usernames and prevent duplicate usernames within a room.
- **Join & Leave Notifications:** Display notifications when users enter or leave a room.
- **Profanity Filtering:** Filter inappropriate language in messages.
- **Location Sharing:** Share a Google Maps location link with room participants.
- **Active Users:** View users currently connected to a room.

## Technology Stack

- Node.js
- Express.js
- Socket.IO
- JavaScript
- HTML
- CSS
- bad-words

## Project Structure

```text
nodejs-realtime-chat-app/
├── public/
│   ├── css/
│   ├── img/
│   ├── js/
│   ├── chat.html
│   └── index.html
├── src/
│   ├── utils/
│   └── index.js
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
npm install
```

### Run in Development

```bash
npm run dev
```

### Run the Application

```bash
npm start
```

Open:

http://localhost:3000

## How It Works

1. Users provide a username and room name.
2. The server validates the user and joins them to the selected room.
3. Messages are broadcast to participants in that room.
4. Socket.IO handles real-time communication.
5. User and room information is maintained during active connections.

## Implementation Notes

- Connected users are maintained in server-side memory.
- Messages are not stored in a persistent database.
- The application does not currently implement user authentication.
- Location sharing sends a Google Maps link to the selected room.

## Project Focus

Demonstrates real-time communication, event-driven application development, room-based user management, and Node.js backend fundamentals.

# Smart Classroom Analytics System

A comprehensive MERN stack application for smart classroom management with AI-powered analytics, real-time notifications, and student performance tracking.

## Features

### Core Features
- **Student & Faculty Management**: Role-based access control
- **Class Scheduling**: Section-wise class management with location tracking
- **Subject Management**: Syllabus tracking, faculty assignment, reference materials
- **Assignment System**: Submission tracking with deadline warnings
- **Real-time Notifications**: Class reminders, assignment alerts, performance updates
- **AI-Powered Analytics**: Performance prediction and improvement suggestions

### Advanced Features
- **Attendance Tracking**: Automated scoring based on attendance
- **Performance Analytics**: Subject-wise progress tracking
- **AI Scoring System**: Intelligent internal marks allocation
- **Question Banks**: Subject-wise question repositories
- **Reference Materials**: Digital library for each subject
- **Topic Tracking**: Previous and upcoming class topics

## Tech Stack

- **Frontend**: React.js, Bootstrap, Chart.js
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **AI/ML**: TensorFlow.js, Custom algorithms
- **Real-time**: Socket.io
- **Notifications**: NodeMailer, Email alerts

## Installation

### Prerequisites
- Node.js (v14+)
- MongoDB
- Git

### Backend Setup
```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your configurations

# Start MongoDB service
# Windows: net start MongoDB
# Linux/Mac: sudo systemctl start mongod

# Run backend
npm run dev
```

### Frontend Setup
```bash
cd client
npm install
npm start
```

## Project Structure
```
smart_classrooms_Analytics/
├── server.js              # Main server file
├── package.json           # Backend dependencies
├── .env                   # Environment variables
├── models/                # Database models
│   ├── User.js
│   ├── Class.js
│   ├── Subject.js
│   ├── Assignment.js
│   ├── Performance.js
│   └── Notification.js
├── routes/                # API routes
│   ├── auth.js
│   ├── analytics.js
│   └── notifications.js
└── client/                # React frontend
    ├── package.json
    ├── src/
    │   ├── App.js
    │   ├── pages/
    │   └── components/
    └── public/
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Analytics
- `GET /api/analytics/performance/:studentId` - Get student performance
- `GET /api/analytics/subject/:subjectId` - Subject analytics
- `POST /api/analytics/update-scores` - Update AI scores

### Notifications
- `GET /api/notifications/:userId` - Get user notifications
- `POST /api/notifications` - Create notification
- `POST /api/notifications/check-deadlines` - Check assignment deadlines

## Key Features Implementation

### 1. AI-Powered Scoring
- Attendance-based scoring (40%)
- Assignment performance (40%)
- Class participation (20%)
- Predictive analytics for grade forecasting

### 2. Smart Notifications
- Class reminders (15 minutes before)
- Assignment deadline warnings
- Performance alerts
- Real-time updates via Socket.io

### 3. Analytics Dashboard
- Performance trends
- Subject-wise analytics
- Attendance patterns
- AI-generated insights

### 4. Class Management
- Section-wise organization
- Faculty assignment
- Location tracking
- Topic progression

## Usage

1. **Login**: Students/Faculty login with credentials
2. **Dashboard**: View analytics, upcoming classes, pending assignments
3. **Classes**: Check schedule, attendance, topics
4. **Assignments**: Submit work, track deadlines
5. **Performance**: View AI-generated scores and suggestions
6. **Notifications**: Real-time alerts and reminders

## AI Features

- **Performance Prediction**: Based on attendance and assignment patterns
- **Weakness Identification**: Subject-wise improvement areas
- **Personalized Suggestions**: AI-generated study recommendations
- **Automated Scoring**: Internal marks calculation
- **Trend Analysis**: Performance trajectory prediction

## Deployment

### Development
```bash
# Backend
npm run dev

# Frontend
cd client && npm start
```

### Production
```bash
# Build frontend
cd client && npm run build

# Start production server
npm start
```

## Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## License

This project is licensed under the MIT License.
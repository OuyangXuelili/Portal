# PTIT Portal - Cổng Thông Tin Điện Tử Học viện Công nghệ Bưu chính Viễn thông

A full-stack PTIT portal application built with Node.js/Express backend and React frontend, designed specifically for Posts and Telecommunications Institute of Technology.

## 🎯 Features

- **User Authentication & Authorization**: JWT-based login system with role-based access control
- **Role Management**: Support for Admin, Quản Lý Giảng Viên, Quản Lý Sinh Viên, Giảng Viên, Sinh Viên
- **User Management**: Complete CRUD operations for user accounts (Admin only)
- **News Management**: Create, read, update, delete news articles
- **Responsive Design**: Modern UI that works on desktop and mobile devices
- **Vietnamese Language Support**: Full Vietnamese interface and content

## 🖥️ Tech Stack

- **Backend**: Node.js, Express.js, MongoDB Atlas, Mongoose
- **Frontend**: React.js, React Router, Axios
- **Authentication**: JWT (JSON Web Tokens)
- **Database**: MongoDB Atlas (Cloud)
- **Styling**: CSS3 with responsive design

## 📁 Project Structure

```
ptit-portal/
├── backend/                     # API Server (Port 5000)
│   ├── models/                  # Mongoose schemas
│   │   ├── User.js             # User model with roles and authentication
│   │   └── News.js             # News/Articles model
│   ├── routes/                  # Express routers
│   │   ├── auth.js             # Authentication routes
│   │   ├── users.js            # User management routes
│   │   └── news.js             # News management routes
│   ├── middleware/              # JWT authentication & authorization
│   │   └── auth.js             # Authentication middleware
│   ├── server.js               # Main server file
│   ├── .env                    # Environment variables
│   └── package.json
│
├── client/                      # React Frontend (Port 3000)
│   ├── src/
│   │   ├── components/          # Reusable React components
│   │   │   ├── Header.js       # Top navigation bar
│   │   │   ├── Sidebar.js      # Left sidebar navigation
│   │   │   └── DashboardLayout.js # Main layout wrapper
│   │   ├── contexts/           # React Context for state management
│   │   │   └── AuthContext.js  # Authentication context
│   │   ├── pages/              # Main page components
│   │   │   ├── Login.js        # Login page
│   │   │   ├── Home.js         # Dashboard home page
│   │   │   └── AdminDashboard.js # Admin user management
│   │   ├── services/           # API service functions
│   │   │   ├── api.js          # Axios configuration
│   │   │   ├── auth.js         # Authentication services
│   │   │   ├── userService.js  # User management API calls
│   │   │   └── newsService.js  # News management API calls
│   │   ├── App.js              # Main App component
│   │   └── index.js            # React entry point
│   └── package.json
├── README.md
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Internet connection (for MongoDB Atlas)

### Environment Setup

The project is pre-configured to use MongoDB Atlas. The connection string is already set in the backend `.env` file:

```env
MONGO_URI=mongodb+srv://relifegs5:qazqaz123@cluster0.txdxn3j.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=your_jwt_secret_ptit_portal_2025
PORT=5000
NODE_ENV=development
```

### Installation & Running

1. **Clone/Navigate to the project directory**:
   ```bash
   cd ptit-portal
   ```

2. **Install Backend Dependencies**:
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**:
   ```bash
   cd ../client
   npm install
   ```

4. **Start the Backend Server** (Port 5000):
   ```bash
   cd ../backend
   npm start
   ```
   The server will connect to MongoDB Atlas and create a default admin user.

5. **Start the Frontend Development Server** (Port 3000):
   ```bash
   cd ../client
   npm start
   ```

6. **Access the Application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api

## 🔐 Default Login Credentials

The system automatically creates a default admin account on first startup:

- **Email**: `admin@university.edu.vn`
- **Password**: `admin123`
- **Role**: Admin

## 👥 User Roles & Permissions

1. **Admin**: 
   - Full access to user management (create, read, update, delete users)
   - News management (create, edit, delete articles)
   - Access to admin dashboard with user statistics

2. **Quản Lý Giảng Viên**: 
   - View dashboard and news
   - Limited management functions

3. **Quản Lý Sinh Viên**: 
   - View dashboard and news
   - Limited management functions

4. **Giảng Viên**: 
   - View personal dashboard
   - View news and announcements

5. **Sinh Viên**: 
   - View personal dashboard
   - View news and announcements

## 🎨 UI Features

The interface matches the provided screenshots with:

- **Login Page**: Clean login form with PTIT branding
- **Dashboard Layout**: Sidebar navigation with role-based menu items
- **User Management Table**: Sortable, searchable table with pagination
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Vietnamese Language**: Full Vietnamese language support

## 📊 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user info
- `POST /api/auth/logout` - User logout
- `POST /api/auth/register` - Register new user (Admin only)

### User Management
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get user by ID (Admin only)
- `PUT /api/users/:id` - Update user (Admin only)
- `PUT /api/users/:id/role` - Update user role (Admin only)
- `DELETE /api/users/:id` - Delete user (Admin only)
- `GET /api/users/stats/summary` - Get user statistics (Admin only)

### News Management
- `GET /api/news` - Get published news (Public)
- `GET /api/news/admin` - Get all news including drafts (Admin only)
- `GET /api/news/:id` - Get single news article
- `POST /api/news` - Create news article (Admin only)
- `PUT /api/news/:id` - Update news article (Admin only)
- `DELETE /api/news/:id` - Delete news article (Admin only)
- `GET /api/news/stats/summary` - Get news statistics (Admin only)

## 🛠️ Development

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
cd client
npm start  # React development server with hot reload
```

### Adding New Features

1. **New API Routes**: Add to `backend/routes/`
2. **New React Components**: Add to `client/src/components/`
3. **New Pages**: Add to `client/src/pages/`
4. **New Services**: Add to `client/src/services/`

## 🌐 Deployment

For production deployment:

1. Build the React app:
   ```bash
   cd client
   npm run build
   ```

2. Update environment variables for production
3. Deploy backend to your server (Heroku, DigitalOcean, etc.)
4. Deploy frontend build folder to static hosting (Netlify, Vercel, etc.)

## 📝 Notes

- The application uses MongoDB Atlas, so no local database setup is required
- Default admin credentials are created automatically on first run
- All API responses are in Vietnamese for better user experience
- The UI is designed to match PTIT portal standards
- Role-based access control ensures secure user management

## 🤝 Contributing

To contribute to this project:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

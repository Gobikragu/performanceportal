## Project Structure
```
backend/
├── src/
│   ├── config/
│   │   ├── db.js          # MongoDB connection
│   │   └── seed.js        # Database seeder
│   ├── models/
│   │   ├── User.js        # User/Employee model
│   │   ├── Task.js        # Task model
│   │   └── Attendance.js  # Attendance model
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── employeeController.js
│   │   ├── taskController.js
│   │   ├── attendanceController.js
│   │   └── dashboardController.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── employees.js
│   │   ├── tasks.js
│   │   ├── attendance.js
│   │   └── dashboard.js
│   ├── middleware/
│   │   └── auth.js        # JWT protect + role guard
│   └── server.js          # Entry point
├── .env
├── .gitignore
├── package.json
├── FRONTEND_API_SERVICE.js  # Copy to React src/api.js
└── README.md
```
```
my-performance-portal/
│
├── public/
│   └── vite.svg                 # Static assets
│
├── src/
│   ├── AdminDashboard.jsx       # Admin dashboard UI
│   ├── Employeedashboard.jsx    # Employee dashboard UI
│   ├── Loginpage.jsx            # Login page
│   ├── App.jsx                  # Main application component
│   ├── App.css                  # Global styling
│   ├── index.css                # Base CSS styles
│   ├── main.jsx                 # React entry point
│   ├── api.js                   # API service for backend calls
│   ├── theme.js                 # Theme configuration
│   ├── ThemeToggle.jsx          # Dark/light theme toggle
│   │
│   └── assets/
│       └── react.svg            # React logo asset
│
├── index.html                   # Main HTML template
├── vite.config.js               # Vite configuration
├── eslint.config.js             # ESLint configuration
├── package.json                 # Project dependencies
├── package-lock.json            # Dependency lock file
├── README.md                    # Project documentation
└── .gitignore                   # Git ignore rules
```
## ER diagram
<img width="1413" height="735" alt="Screenshot 2026-03-04 233436" src="https://github.com/user-attachments/assets/98f32930-e64d-4dcf-be53-962b3c8f7a3f" />

## Database Scheme
<img width="1305" height="556" alt="Screenshot 2026-03-04 221003" src="https://github.com/user-attachments/assets/31a5fddd-61ea-4a01-ba62-6c35b08ae346" />

## Flow chart
<img width="864" height="737" alt="Screenshot 2026-03-04 215059" src="https://github.com/user-attachments/assets/ed018f03-17c8-437a-afcc-4f85bc67ae45" />

## Employee dashboard
<img width="15631" height="9414" alt="Frame 34" src="https://github.com/user-attachments/assets/ced4f1bc-455a-4529-a972-c7d8467f7bca" />

## Admin Dashboard
<img width="2795" height="1505" alt="Frame 33" src="https://github.com/user-attachments/assets/d3862c31-b558-485a-997b-11b65de9966e" />

## 🎨Wireframe (Figma)

View full design here:
https://www.figma.com/design/jbs6cthi2PWm1DEHaNb8Rx/Untitled?node-id=75-177&t=1ww3WGYU6c7lbLUj-0

Expense Tracker

A full-stack expense management application that allows users to securely manage, track, and analyze their personal income and expenses.

 Features

* User registration and login
* JWT-based authentication
* Protected routes
* User-specific transaction management
* Add, edit, and delete transactions
* Income and expense tracking
* Automatic balance calculation
* Recent transactions
* Search transactions
* Filter by income or expense
* Sort transactions by date and amount
* Expense distribution analytics
* Category-wise expense analytics
* User name displayed on dashboard
* Responsive navigation
* Light and dark mode
* Logout functionality

##  Technologies Used

### Frontend

* React.js
* React Router
* Axios
* React Toastify
* CSS

### Backend

* Node.js
* Express.js
* JWT Authentication
* PostgreSQL

##  Project Structure

```text
Expense-Tracker/
│
├── expense-tracker-frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── expense-tracker-backend/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── db/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Authentication

The application uses JWT-based authentication.

After successful login:

1. The backend generates a JWT token.
2. The frontend stores the token in `localStorage`.
3. Protected routes verify the user's authentication.
4. The authenticated user's ID is used to associate transactions with that user.

This ensures that users can only access their own transactions.

##  Dashboard

The dashboard provides an overview of the user's financial activity, including:

* Total balance
* Total income
* Total expenses
* Recent transactions
* Expense analytics

## Transaction Management

Users can manage their transactions through CRUD operations:

* **Create** a transaction
* **Read** transactions
* **Update** existing transactions
* **Delete** transactions

Transactions can also be searched, filtered, and sorted.

##  User Interface

The application includes:

* Clean dashboard layout
* Navigation between pages
* Styled login and registration pages
* Light/dark theme toggle
* Toast notifications for user actions
* Responsive card-based components

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/nothatone/Expense-tracker.git
cd Expense-Tracker
```

### 2. Install frontend dependencies

```bash
cd expense-tracker-frontend
npm install
```

### 3. Install backend dependencies

```bash
cd /expense-tracker-backend
npm install
```

### 4. Configure environment variables

Create a `.env` file in the backend directory



### 5. Start the backend

```bash
node server.js
```

### 6. Start the frontend

Open another terminal:

```bash
cd expense-tracker-frontend
npm run dev
```

The frontend will normally be available at:

```text
http://localhost:5173
```

## 🔄 Application Flow

```text
Register
   ↓
Login
   ↓
JWT Token
   ↓
Dashboard
   ↓
Manage Transactions
   ↓
View Analytics
```

## 🧠 Key Concepts Implemented

This project demonstrates practical experience with:

* React components and reusable UI
* React Hooks (`useState`, `useEffect`)
* React Router
* REST API communication
* Axios
* JWT authentication
* Protected routes
* PostgreSQL database integration
* CRUD operations
* User-specific data handling
* State management
* API error handling
* Search, filtering, and sorting
* CSS theming with CSS variables




**Gokul A R**

MCA Graduate | Fresher
Interested in Software Development, Data Science, Machine Learning, and AI.

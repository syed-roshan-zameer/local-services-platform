Local Services Booking Platform

A full-stack web application that connects customers with local service providers, making it easier to discover services, book appointments, and manage service requests online.

About the Project

The Local Services Booking Platform is designed to simplify the process of finding and booking local home services.

Customers can explore available services, book appointments, track their bookings, and submit reviews. Service providers can manage their services, handle customer bookings, and monitor their activity through a dashboard.

This project was developed to gain practical experience in full-stack web development and understand how frontend, backend, APIs, and databases work together.

Key Features

Customer Features

- User registration and login
- Browse available services
- Search services by name
- Filter services by category
- Sort services by price
- Book available services
- View and manage personal bookings
- Cancel bookings
- Receive booking notifications
- Submit reviews for completed bookings

Service Provider Features

- Provider registration and login
- Add and manage services
- Edit and deactivate own services
- View bookings for their services
- Update booking status
- Receive booking notifications
- View dashboard statistics
- View customer reviews

Additional Features

- Role-based access for customers and providers
- JWT-based authentication
- REST API integration
- Service search and filtering
- Booking management
- Review and notification management

Technology Stack

Area| Technology
Frontend| React.js
Backend| Python, Django
API Development| Django REST Framework
Database| PostgreSQL
Authentication| JWT
Development Tools| VS Code, Git, GitHub

Project Structure

local-services-platform/
│
├── backend/
│   ├── accounts/
│   ├── services/
│   ├── bookings/
│   ├── notifications/
│   ├── reviews/
│   ├── config/
|   ├── requirements.txt
│   └── manage.py
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md

Note: The folder structure above highlights the main project components.

Getting Started

Prerequisites

Make sure you have installed:

- Python
- Node.js and npm
- PostgreSQL
- Git

1. Clone the Repository

git clone https://github.com/YOUR-USERNAME/local-services-platform.git

cd local-services-platform

2. Set Up the Backend

cd backend

Create and activate a virtual environment:

python -m venv venv

On Windows:

venv\Scripts\activate

Install the backend dependencies:

pip install -r requirements.txt

Configure your environment variables and PostgreSQL database settings before running migrations.

python manage.py migrate

Start the Django development server:

python manage.py runserver

Backend runs at:

"http://127.0.0.1:8000/"

3. Set Up the Frontend

Open another terminal:

cd frontend

Install dependencies:

npm install

Start the development server:

npm run dev

Frontend runs at:

"http://localhost:5173/"

Learning Outcomes

Through this project, I gained practical exposure to:

- Full-stack web application development
- Building REST APIs
- Frontend and backend integration
- Database connectivity and management
- User authentication and role-based access
- Git and GitHub version control
- Implementing real-world application features

Future Improvements

- Online payment integration
- Email and SMS notifications
- Service provider ratings and advanced search
- Deployment to a cloud platform

Author

Syed Roshan Zameer

B.Tech – Computer Science and Engineering

Aspiring Software Engineer

---

This project is part of my learning journey in full-stack web development.

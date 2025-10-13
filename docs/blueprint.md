# **App Name**: BitMoney

## Core Features:

- User Authentication: Secure user authentication with email/password using Firebase Authentication. Implement two roles: 'Client' and 'Admin'.
- Login Redirection: Automatic redirection to /panel-admin for admins and /panel-cliente for clients after login.
- Client Dashboard: Display key loan metrics (Amount, Installment, Total to Pay, Next Payment) and a loan progress bar on the client dashboard.
- Payment History: Implement a table displaying the payment history for each loan on the client dashboard, with security rules to show only authenticated user's data from Firestore.
- Admin Dashboard Metrics: Display summary cards on the admin dashboard for Total Loaned, Active Clients, Monthly Revenue, and Upcoming Payments (7 days).
- Admin Loan Management: Implement a comprehensive table of clients/loans and CRUD functionality (Create, Read, Update, Delete) for loan data, and record payments in Firestore.

## Style Guidelines:

- Primary color: Dark purple/magenta (#A40058) for main buttons and interactive elements, providing a corporate identity feel.
- Accent color: Bright magenta (#D61A7F) for headings and highlights, creating visual interest and guiding user attention.
- Background color: Light gray (#F8F8F8) for cards and general background, offering a clean and modern look.
- Headline font: 'Poppins' sans-serif for titles and headings, providing a contemporary and precise feel.
- Body font: 'Inter' sans-serif for paragraphs, ensuring readability and a modern, neutral appearance.
- Card-based layout to organize information effectively in both client and admin dashboards.
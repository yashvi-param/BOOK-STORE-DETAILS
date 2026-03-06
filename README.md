📚 Book Store Management System API

HOME ROUTE

<img width="1920" height="1080" alt="Screenshot 2026-03-06 114230" src="https://github.com/user-attachments/assets/51f9fcb6-7ae3-4c6b-a0b0-31ea6b0fe9a1" />

CREATE BOOK

<img width="1920" height="1080" alt="Screenshot 2026-03-06 171726" src="https://github.com/user-attachments/assets/96e60712-d638-4662-a8ab-0368c41130cb" />

GET ALL BOOKS
<img width="1920" height="1080" alt="Screenshot 2026-03-06 183044" src="https://github.com/user-attachments/assets/47a1b4a8-3a45-4460-99dd-3e4f576cfb15" />

GET BOOK BY ID

<img width="1920" height="1080" alt="Screenshot 2026-03-06 183535" src="https://github.com/user-attachments/assets/ced4ea6d-26bc-4058-abe3-9d68a2ff1b13" />

UPDATE BOOK

<img width="1920" height="1080" alt="Screenshot 2026-03-06 184053" src="https://github.com/user-attachments/assets/8d844bf1-8424-4c84-9979-79aef29a71ca" />

DELETE BOOK

<img width="1920" height="1080" alt="Screenshot 2026-03-06 184306" src="https://github.com/user-attachments/assets/7b2925e7-2e27-4504-831f-a084865b3cf3" />

A RESTful API built using Node.js, Express.js, and MongoDB to manage books in a bookstore.

This API allows users to create, read, update, and delete books (CRUD operations).

🚀 Features

Create a new book

Get all books

Get a single book by ID

Update book details

Delete a book

MongoDB database connection

Custom error handling middleware

🛠️ Technologies Used

Node.js

Express.js

MongoDB

Mongoose

dotenv

Nodemon

📂 Project Structure
book-store-management
│
├── config
│   └── db.js
│
├── models
│   └── BookModel.js
│
├── routes
│   └── bookRoutes.js
│
├── controllers
│   └── BookController.js
│
├── middleware
│   └── HttpError.js
│
├── .env
├── app.js
├── package.json
└── README.md
⚙️ Installation

1️⃣ Clone the repository

git clone https://github.com/your-username/book-store-api.git

2️⃣ Go to the project folder

cd book-store-api

3️⃣ Install dependencies

npm install
🔑 Environment Variables

Create a .env file in the root folder.

PORT=5000
MONGO_URI=your_mongodb_connection_string

Example:

MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/bookstore
▶️ Run the Server

Start the development server:

npm run dev

Server will run on:

http://localhost:5000
📌 API Endpoints
Get All Books
GET /books
Get Book by ID
GET /books/:id
Create Book
POST /books

Example JSON body:

{
  "title": "Atomic Habits",
  "author": "James Clear",
  "price": 499,
  "category": "Self Help",
  "stock": 20,
  "publishedYear": 2018
}
Update Book
PATCH /books/:id
Delete Book
DELETE /books/:id
❌ Error Handling

The API uses custom middleware to handle errors.

Example response:

{
  "message": "Route not found"
}
🧪 Testing

You can test the API using:

Postman

Thunder Client (VS Code)

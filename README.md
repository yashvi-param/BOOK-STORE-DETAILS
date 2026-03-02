📚 Book Store API

A RESTful Book Store API built using Node.js, Express.js, and MongoDB.
This API allows users to perform CRUD operations on books.

🚀 Features

📖 Create a new book

📚 Get all books

🔍 Get a single book by ID

✏️ Update a book

❌ Delete a book

⚠️ Centralized error handling

🔐 Environment variable configuration using dotenv

🛠️ Tech Stack

Node.js

Express.js

MongoDB

Mongoose

dotenv

📁 Folder Structure
config/
│   └── db.js

controllers/
│   └── bookController.js

middleware/
│   ├── HttpError.js
│   └── upload.js

models/
│   └── Book.js

routes/
│   └── bookRoutes.js

.env
server.js
package.json
README.md
⚙️ Installation & Setup
1️⃣ Clone the repository
git clone <your-repository-url>
cd book-store-api
2️⃣ Install dependencies
npm install
3️⃣ Create .env file

Create a .env file in the root directory:

PORT=3000
MONGO_URI=your_mongodb_connection_string
4️⃣ Start the server
npm run dev

or

npm start
🌐 API Endpoints
Base URL
http://localhost:3000
📘 Book Routes
Method	Endpoint	Description
GET	/books	Get all books
GET	/books/:id	Get single book
POST	/books	Create new book
PUT	/books/:id	Update book
DELETE	/books/:id	Delete book
❗ Error Handling

The API uses a custom HttpError middleware for handling:

Route not found (404)

Validation errors

Database errors

Internal server errors (500)

Example error response:

{
  "message": "Route not found"
}
🧠 How It Works

connectDb() connects to MongoDB before server starts.

If DB connection fails, server will not start.

Unknown routes return a 404 error.

All errors are handled by centralized middleware.

📌 Scripts (package.json)
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}

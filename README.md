# 📚 My Reading Log

A beautiful web application to keep track of all the books you've read. Add books with details like title, author, reading date, rating, and personal notes.

## Features

- ✅ Add books you've read with details
- ⭐ Rate books from 1 to 5 stars
- 📅 Track when you read each book
- 📝 Add personal notes about each book
- ✏️ Edit existing book entries
- 🗑️ Delete books from your log
- 📊 View all your books in a beautiful grid layout

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

3. Open your browser and navigate to:
```
http://localhost:3001
```

## Usage

1. **Add a Book**: Fill in the form on the left side with:
   - Title (required)
   - Author (required)
   - Date Read (optional)
   - Rating 1-5 stars (optional)
   - Notes (optional)

2. **View Books**: All your books are displayed on the right side in a grid layout.

3. **Edit a Book**: Click the "Edit" button on any book card to modify its details.

4. **Delete a Book**: Click the "Delete" button on any book card to remove it from your log.

## Technology Stack

- **Backend**: Node.js with Express.js
- **Database**: SQLite
- **Frontend**: Vanilla JavaScript with modern CSS
- **Styling**: Custom CSS with gradient backgrounds and animations

## Database

The application uses SQLite to store your books. The database file (`books.db`) will be created automatically when you first run the server.

## License

MIT








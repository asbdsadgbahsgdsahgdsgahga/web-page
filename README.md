# College Website Project

## Features
- Home, About, Courses, and Contact pages
- Contact form submits to Python backend (Flask)
- Admin endpoint to view contact submissions

## Project Structure
```
frontend/
  index.html
  about.html
  courses.html
  contact.html
  style.css
  main.js
backend/
  app.py
  requirements.txt
```

## How to Run

### 1. Backend (Python)
1. Open a terminal and navigate to `backend/`:
   ```
   cd backend
   ```
2. Install dependencies:
   ```
   pip install -r requirements.txt
   ```
3. Run the Flask server:
   ```
   python app.py
   ```
   The backend will run on [http://localhost:5000](http://localhost:5000).

### 2. Frontend
1. Open `frontend/index.html` in your browser.
2. The contact form will submit to the backend.

### 3. View Contact Submissions
- Go to [http://localhost:5000/api/contacts](http://localhost:5000/api/contacts) to see all contact form submissions (JSON).

---

**Note:** For production, you should serve the frontend with a proper web server and secure the backend endpoints. 
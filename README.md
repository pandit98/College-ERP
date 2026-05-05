# BBDNIIT ERP System

This is a complete ERP (Enterprise Resource Planning) system for Babu Banarasi Das Northern India Institute of Technology, featuring a modern web frontend, Node.js backend with Express, and SQLite database.

## 📁 Project Structure

- `index.html` - Modern web frontend with responsive design
- `index.js` - Node.js Express backend server
- `erp.db` - SQLite database (created automatically)
- `package.json` - Node.js dependencies and scripts
- `JavaExamples.java` - Java programming examples (legacy)

## 🚀 Features

### Frontend
- Modern UI with dark theme
- Responsive design
- Chart.js integration for data visualization
- Student management interface

### Backend API
- RESTful API endpoints for student management
- CRUD operations (Create, Read, Update, Delete)
- CORS enabled for frontend integration

### Database
- SQLite database for data persistence
- Students table with id, name, email, course fields

## 🛠️ Setup and Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Server**
   ```bash
   npm start
   ```
   The server will run on http://localhost:3000

3. **Access the Application**
   - Open http://localhost:3000 in your browser
   - The frontend will load, and you can interact with the API

## 📡 API Endpoints

- `GET /api/students` - Get all students
- `POST /api/students` - Add a new student (body: {name, email, course})
- `PUT /api/students/:id` - Update a student
- `DELETE /api/students/:id` - Delete a student

## 🔧 Development

- Frontend: Pure HTML/CSS/JS with Chart.js
- Backend: Node.js + Express
- Database: SQLite3

## 🐛 Troubleshooting

- Ensure Node.js is installed (version 14+ recommended)
- If port 3000 is busy, set PORT environment variable
- Database file `erp.db` is created automatically on first run

## 📚 Legacy Java Examples

The project also includes Java programming examples for educational purposes. See the original README content for Java compilation instructions.

# Run
C:\Users\priya\.jdk\jdk-17.0.16\bin\java.exe YourFile
```

### Option 3: Using the Batch Script for Any Java File
```bash
run_java.bat YourProgram.java
```

## 📚 Learning Objectives

These examples cover fundamental Java concepts:

- **Basic Syntax**: Variables, loops, conditionals
- **Methods**: Static and instance methods, parameters, return values
- **OOP Principles**: Classes, objects, encapsulation
- **Data Structures**: Arrays, strings
- **Error Handling**: Exceptions and validation
- **Algorithms**: Sorting, searching, mathematical calculations

## 🎯 Assignment Solutions

### Assignment 1: Factorial Program
```java
// Use the calculateFactorial() or calculateFactorialRecursive() methods
// Example: calculateFactorial(5) returns 120
```

### Assignment 2: OOP Concepts
```java
// Study the Student class implementation
// Create similar classes for other entities like Teacher, Course, etc.
```

### Assignment 3: Array Operations
```java
// Use ArrayOperations class methods
// Implement additional operations like searching, filtering, etc.
```

## 🔧 Development Environment

### For Web Application (ERP System)
```bash
npm install
npm start
```
Then open `http://localhost:3000`

### For Java Development
- Use any Java IDE (Eclipse, IntelliJ IDEA, VS Code with Java extensions)
- Or use the provided batch script for command-line development

## 📖 Additional Resources

- [Oracle Java Documentation](https://docs.oracle.com/en/java/)
- [Java Tutorials](https://docs.oracle.com/javase/tutorial/)
- [GeeksforGeeks Java](https://www.geeksforgeeks.org/java/)
- [W3Schools Java](https://www.w3schools.com/java/)

## 🤝 Contributing

Feel free to add more Java examples or improve existing code!
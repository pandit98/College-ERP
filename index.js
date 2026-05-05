const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('.')); // Serve static files like index.html

// Database setup
const db = new sqlite3.Database('./erp.db', (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database.');
    // Create tables if they don't exist
    db.serialize(() => {
      db.run(`CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE,
        course TEXT,
        performance TEXT,  -- JSON string of grades/subjects
        interests TEXT     -- Comma-separated interests
      )`);
      db.run(`CREATE TABLE IF NOT EXISTS placements (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        student_id INTEGER,
        company TEXT,
        role TEXT,
        salary REAL,
        year INTEGER,
        FOREIGN KEY (student_id) REFERENCES students(id)
      )`);
      db.run(`CREATE TABLE IF NOT EXISTS courses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        category TEXT,
        description TEXT
      )`);
      // Insert sample courses if not exist
      db.run(`INSERT OR IGNORE INTO courses (name, category, description) VALUES 
        ('Data Science Certification', 'Technology', 'Learn data analysis and machine learning'),
        ('Web Development Bootcamp', 'Technology', 'Full-stack web development skills'),
        ('Business Administration', 'Business', 'Management and leadership skills'),
        ('Digital Marketing', 'Marketing', 'Online marketing strategies'),
        ('Cybersecurity Fundamentals', 'Technology', 'Network security basics')`);
    });
  }
});

// Routes
app.get('/api/students', (req, res) => {
  db.all('SELECT * FROM students', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ students: rows });
  });
});

app.post('/api/students', (req, res) => {
  const { name, email, course, performance, interests } = req.body;
  const performanceValue = typeof performance === 'object' ? JSON.stringify(performance) : performance;
  db.run('INSERT INTO students (name, email, course, performance, interests) VALUES (?, ?, ?, ?, ?)', [name, email, course, performanceValue, interests], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ id: this.lastID });
  });
});

app.put('/api/students/:id', (req, res) => {
  const { name, email, course, performance, interests } = req.body;
  const performanceValue = typeof performance === 'object' ? JSON.stringify(performance) : performance;
  db.run('UPDATE students SET name = ?, email = ?, course = ?, performance = ?, interests = ? WHERE id = ?', [name, email, course, performanceValue, interests, req.params.id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ changes: this.changes });
  });
});

app.delete('/api/students/:id', (req, res) => {
  db.run('DELETE FROM students WHERE id = ?', req.params.id, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ changes: this.changes });
  });
});

// AI Recommendation System
function generateRecommendations(student) {
  const recommendations = { courses: [], certifications: [], careerPaths: [] };
  
  // Parse interests and performance
  const interests = student.interests ? student.interests.split(',').map(i => i.trim().toLowerCase()) : [];
  const performance = student.performance ? JSON.parse(student.performance) : {};
  
  // Sample course mappings
  const courseMappings = {
    technology: ['Data Science Certification', 'Web Development Bootcamp', 'Cybersecurity Fundamentals'],
    business: ['Business Administration'],
    marketing: ['Digital Marketing']
  };
  
  // Recommend based on interests
  interests.forEach(interest => {
    if (courseMappings[interest]) {
      recommendations.courses.push(...courseMappings[interest]);
    }
  });
  
  // Recommend based on performance (if low grades in tech subjects, suggest tech courses)
  if (performance.math < 70 || performance.computer_science < 70) {
    recommendations.courses.push('Data Science Certification', 'Web Development Bootcamp');
  }
  
  // Career paths based on interests and performance
  if (interests.includes('technology') && performance.computer_science > 80) {
    recommendations.careerPaths.push('Software Engineer', 'Data Scientist');
  }
  if (interests.includes('business')) {
    recommendations.careerPaths.push('Business Analyst', 'Project Manager');
  }
  
  // Certifications based on trends (simplified)
  recommendations.certifications = ['AWS Certified Developer', 'Google Analytics', 'PMP Certification'];
  
  return recommendations;
}

app.get('/api/recommendations/:studentId', (req, res) => {
  const studentId = req.params.studentId;
  db.get('SELECT * FROM students WHERE id = ?', [studentId], (err, student) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!student) {
      res.status(404).json({ error: 'Student not found' });
      return;
    }
    const recommendations = generateRecommendations(student);
    res.json(recommendations);
  });
});

// Placements endpoints
app.get('/api/placements', (req, res) => {
  db.all('SELECT * FROM placements', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ placements: rows });
  });
});

app.post('/api/placements', (req, res) => {
  const { student_id, company, role, salary, year } = req.body;
  db.run('INSERT INTO placements (student_id, company, role, salary, year) VALUES (?, ?, ?, ?, ?)', [student_id, company, role, salary, year], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ id: this.lastID });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Fichiers statiques
app.use(express.static('public'));

// Configurer EJS
app.set('view engine', 'ejs');

// Liste de tâches (fake data)
let tasks = [
  { id: 1, title: 'Apprendre Express', done: false },
  { id: 2, title: 'Créer une application de démonstration', done: false },
];

// Routes pages
app.get('/', (req, res) => {
  res.render('index', { user: 'Salsabil' });
});

app.get('/tasks', (req, res) => {
  res.render('tasks', { tasks });
});

// API JSON
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/api/tasks', (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    done: false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Start server
app.listen(PORT, () =>
  console.log(`Serveur en cours sur http://localhost:${PORT}`)
);

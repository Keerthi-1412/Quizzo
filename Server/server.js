const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
  },
});

// In-memory state, reset whenever the server restarts
let students = [];
let currentQuestion = null;
let pollResults = {};
let correctAnswer = '';

io.on('connection', (socket) => {
  console.log('New client connected');

  // Student joins with a name
  socket.on('setName', (name) => {
    students.push({ id: socket.id, name });
    io.emit('students', students.map(student => student.name));
  });

  // Teacher posts a new question, so reset the vote counts
  socket.on('submitQuestion', (questionData) => {
    currentQuestion = questionData;
    correctAnswer = questionData.correctOption;
    pollResults = questionData.options.reduce((acc, option) => {
      acc[option] = 0;
      return acc;
    }, {});
    io.emit('question', questionData);
  });

  // Student votes, then everyone gets the updated counts
  socket.on('submitAnswer', (answer) => {
    if (pollResults.hasOwnProperty(answer)) {
      pollResults[answer]++;
    }
    io.emit('pollResults', pollResults);
  });

  // Teacher removes a student from the poll
  socket.on('kickStudent', (studentName) => {
    const student = students.find(s => s.name === studentName);
    if (student) {
      io.to(student.id).emit('kicked');
      students = students.filter(s => s.id !== student.id);
      io.emit('students', students.map(student => student.name));
    }
  });

  // Broadcast chat messages to everyone
  socket.on('chatMessage', (msg) => {
    io.emit('chatMessage', msg);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected');
    students = students.filter(s => s.id !== socket.id);
    io.emit('students', students.map(student => student.name));
  });

  // Reveal the correct answer every 60 seconds
  setInterval(() => {
    if (currentQuestion) {
      io.emit('correctAnswer', correctAnswer);
    }
  }, 60000);
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`Server is running on port ${PORT}`));

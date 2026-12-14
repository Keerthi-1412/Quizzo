# Quizo

Quizo is a small live polling app I built for classrooms. A teacher posts a question with a few options, students answer from their own browsers, and everyone sees the votes come in without refreshing the page.

## What it does

There are two roles. A teacher creates questions and marks the right answer. A student joins with a name, gets the question as soon as it is posted and has 60 seconds to pick an option. Once they submit, they see how the class voted and what the correct answer was.

Teachers can also look at the results of earlier polls, see who is currently connected and kick someone out if needed. There is a shared chat window for both roles too.

## Built with

The frontend is React with Vite and Tailwind CSS. The backend is a plain Node and Express server, and Socket.io handles all the real time parts between the two.

## Screenshots

![Home page](Client/public/images/home.png)
![Student page](Client/public/images/student.png)
![Teacher page](Client/public/images/teacher1.png)
![Student answering a question](Client/public/images/student2.png)
![Student waiting for the next question](Client/public/images/waiting.png)
![Chat](Client/public/images/chat.png)
![Participants list](Client/public/images/participants.png)
![Kicked out screen](Client/public/images/kicked.png)
![Poll history](Client/public/images/pollhist.png)
![Results on the student side](Client/public/images/student3.png)

## Running it locally

You need Node.js installed. Clone the repo and open two terminals.

Start the server first. It listens on port 4000 unless you set PORT.

```bash
cd Server
npm install
npm start
```

Then start the client.

```bash
cd Client
npm install
npm run dev
```

Open http://localhost:5173 in your browser. Pick Teacher in one tab and Student in another to try it out.

If your server is running somewhere other than localhost:4000, copy Client/.env.example to Client/.env and change VITE_SERVER_URL to point at it.

## Things to know

All state lives in memory on the server, so restarting it clears the connected students and the current poll. There is no database and no login.

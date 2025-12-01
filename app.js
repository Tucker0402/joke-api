const express = require('express');
const app = express();
const port = 3000;
const path = require('path');
const root = path.join(__dirname, 'public');

const joke = [
    { id: 1, joke: "Why don't programmers like nature?", punchline: "Too many bugs." },
    { id: 2, joke: "Why did the computer go to therapy?", punchline: "It had too many processing issues." },
    { id: 3, joke: "Why was the math book sad?", punchline: "It had too many problems." },
    { id: 4, joke: "Why did the cookie go to the doctor?", punchline: "Because it felt crumby." },
    { id: 5, joke: "Why can't you trust stairs?", punchline: "They're always up to something." }
]

app.use(express.json())
app.use(express.static('public'))

app.get('/', (request, response) => {
  //res.send('<h2>HI</h2>')
  response.sendFile('index.html', { root })
})

app.get('/api/v1/random-joke', (request, response) => {
  const r = Math.floor(Math.random() * 5)
  response.json(joke[r]);
})

app.listen(port, () => console.log(`http://localhost:${port}/`))
const express = require('express');
const fs = require('fs');
const { exec } = require('child_process');
const bodyParser = require('body-parser');
const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('.'));
app.use(express.json());

let numCandidates = 0;
let numVoters = 0;
let candidates = [];

app.post('/setup', (req, res) => {
    numCandidates = parseInt(req.body.numCandidates);
    numVoters = parseInt(req.body.numVoters);
    res.redirect(`/step1.html?num=${numCandidates}`);
});

app.post('/candidates', (req, res) => {
    candidates = [];
    for (let i = 0; i < numCandidates; i++) {
        candidates.push(req.body[`candidate${i}`]);
    }
    fs.writeFileSync("candidates.txt", candidates.join("\n"));
    res.redirect("/step2.html");
});

app.get('/getCandidates', (req, res) => {
    res.json({ candidates: candidates, voters: numVoters });
});

app.post('/vote', (req, res) => {
    let votes = [];
    for (let i = 0; i < numVoters; i++) {
        votes.push(req.body[`vote${i}`]);
    }
    fs.writeFileSync("votes.txt", votes.join("\n"));
    exec("gcc voting.c -o voting && ./voting", (err, stdout, stderr) => {
        fs.writeFileSync("result.txt", stdout);
        res.redirect("/result.html");
    });
});

app.get('/result', (req, res) => {
    const result = fs.readFileSync("result.txt", "utf8");
    res.send(result);
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
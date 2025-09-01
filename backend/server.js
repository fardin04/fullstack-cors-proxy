const express = require('express');

const app = express();

app.get('/' , (req, res) => {
    res.send("server is ready")
})

// 5 stories

app.get('/api/stories', (req, res) => {
    const stories = [
        { id: 1, title: "Story 1", content: "This is the first story." },
        { id: 2, title: "Story 2", content: "This is the second story." },
        { id: 3, title: "Story 3", content: "This is the third story." },
        { id: 4, title: "Story 4", content: "This is the fourth story." },
        { id: 5, title: "Story 5", content: "This is the fifth story." }
    ];
    res.json(stories);
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
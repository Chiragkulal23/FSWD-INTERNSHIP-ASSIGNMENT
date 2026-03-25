const express = require('express');
const app = express();
const PORT = 3000;

// Setup a basic route on the root path '/' -> Hello message
app.get('/', (req, res) => {
    res.send(`
        <h1>Hello from Chirag's Node.js Server!</h1>
        <p>Welcome to my Express server assignment.</p>
        <p><a href="/about">Go to About</a> | <a href="/contact">Go to Contact</a></p>
    `);
});

// Setup '/about' -> About message
app.get('/about', (req, res) => {
    res.send(`
        <h1>About Chirag</h1>
        <p>Aspiring software developer studying B.E. Computer Science at Srinivas Institute of Technology.</p>
        <h3>Skills:</h3>
        <ul>
            <li>Python, C, Java</li>
            <li>React.js, Node.js, Flask</li>
            <li>MongoDB, SQL</li>
        </ul>
        <p><a href="/">Back to Home</a></p>
    `);
});

// Setup '/contact' -> Contact message
app.get('/contact', (req, res) => {
    res.send(`
        <h1>Contact Chirag</h1>
        <p><strong>Email:</strong> chiragkulal44@gmail.com</p>
        <p><strong>Phone:</strong> +91 8197628721</p>
        <p><strong>LinkedIn:</strong> linkedin.com/in/chirag-kulal-58858727b</p>
        <p><strong>GitHub:</strong> github.com/ChiragKulal</p>
        <p><a href="/">Back to Home</a></p>
    `);
});

// Start the server on the defined port
app.listen(PORT, () => {
    console.log(`Server is running beautifully on http://localhost:${PORT}`);
});

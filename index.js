require('dotenv').config();
express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/about', (req, res) => {
    res.json({ title: 'About Us', content: 'This is the about page.' });
});

app.get('/login', (req, res) => {
    res.send('Login Page');
});

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
}); 
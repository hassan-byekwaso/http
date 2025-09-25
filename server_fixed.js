const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/form.html');
});

app.post('/user', (req, res) => {
  const { firstName, secondName, email, password, confirmPassword } = req.body;

  if (password !== confirmPassword) {
    return res.send('Passwords do not match!');
  }

  res.send(`
    <h1>Form Submitted Successfully!</h1>
    <p>First Name: ${firstName}</p>
    <p>Second Name: ${secondName}</p>
    <p>Email: ${email}</p>
  `);
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});

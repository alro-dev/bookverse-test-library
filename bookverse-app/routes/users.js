const express = require('express');
const router = express.Router();

router.post('/login', (req, res) => {
  console.log('Login request body:', req.body); // sprawdź co przychodzi

  const { username, password } = req.body;

  if (username === 'admin' && password === '123') {
    res.json({ message: 'Login successful' });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

module.exports = router;

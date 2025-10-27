const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
  const { bookId, review } = req.body;
  res.status(201).json({ message: 'Review submitted', bookId, review });
});

module.exports = router;

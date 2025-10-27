const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json([{ id: 1, title: 'The Hobbit' }, { id: 2, title: '1984' }]);
});

module.exports = router;

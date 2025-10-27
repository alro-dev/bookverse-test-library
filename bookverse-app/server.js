const express = require('express');
const app = express();
const booksRouter = require('./routes/books');
const reviewsRouter = require('./routes/reviews');
const usersRouter = require('./routes/users');
const loginRouter = require('./routes/login');

app.use(express.json());
app.use('/books', booksRouter);
app.use('/reviews', reviewsRouter);
app.use('/users', usersRouter);
app.use('/api', loginRouter);

app.listen(3000, () => {
  console.log('BookVerse API running on port 3000');
});

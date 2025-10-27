CREATE TABLE Books (
  id INT PRIMARY KEY,
  title VARCHAR(255)
);

CREATE TABLE Users (
  id INT PRIMARY KEY,
  username VARCHAR(255),
  password VARCHAR(255)
);

CREATE TABLE Reviews (
  id INT PRIMARY KEY,
  bookId INT,
  review TEXT,
  FOREIGN KEY (bookId) REFERENCES Books(id)
);

INSERT INTO Books VALUES (1, 'The Hobbit'), (2, '1984');

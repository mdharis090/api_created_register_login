const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect((err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("MySQL Connected");
  }
});

app.post('/register', (req, res) => {
  const { name, email, password } = req.body;

  db.query(
    'INSERT INTO users(name,email,password) VALUES(?,?,?)',
    [name, email, password],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        success: true,
        message: 'User Registered'
      });
    }
  );
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;

  db.query(
    'SELECT * FROM users WHERE email=? AND password=?',
    [email, password],
    (err, result) => {

      if (result.length > 0) {
        res.json({
          success: true,
          user: result[0]
        });
      } else {
        res.status(401).json({
          success: false,
          message: 'Invalid Credentials'
        });
      }
    }
  );
});

app.listen(process.env.PORT, () => {
  console.log(`Server Running on ${process.env.PORT}`);
});
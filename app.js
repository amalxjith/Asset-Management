const express = require('express');
const app = express();
const cors = require('cors');
const path = require('path');
const morgan = require("morgan");
const employeeRoutes = require('./routes/employees');
const assetRoutes = require('./routes/assets');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'pug');

app.use((req, res, next) => {
  res.locals.currentPath = req.path;
  next();
});

app.get('/', (req, res) => res.redirect('/assets'));
app.use('/assets', assetRoutes);
app.use('/employees', employeeRoutes);

module.exports = app;
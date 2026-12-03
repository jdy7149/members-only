const path = require('node:path');
const express = require('express');
const session = require('express-session');
const passport = require('./utils/passport');

const indexRouter = require('./routes/index');
const signupRouter = require('./routes/signup');
const loginRouter = require('./routes/login');
const joinRouter = require('./routes/join');

const app = express();

// Set view template
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Set asset path
const assetsPath = path.join(__dirname, 'public');
app.use(express.static(assetsPath));

// Set encoding
app.use(express.urlencoded({ extended: false }));

// Set session
app.use(
  session({
    secret: 'cats',
    resave: false,
    saveUninitialized: false,
  }),
);

app.use(passport.session());

// Set routers
app.use('/', indexRouter);
app.use('/signup', signupRouter);
app.use('/login', loginRouter);
app.use('/join', joinRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }

  console.log(`app listening on port ${PORT}!`);
});

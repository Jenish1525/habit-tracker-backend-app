const express = require('express');
const { signupUser, loginUser } = require('../controller/authController');
const route = express.Router();

route.post('/auth/signup', signupUser);
route.post('/auth/login', loginUser);

module.exports = route;

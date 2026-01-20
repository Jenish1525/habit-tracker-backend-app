const express = require('express');
const { create } = require('../models/UserSchema');
const route = express.Router();

route.post('/habits',createHabit);
route.get('/habits',getHabits);
route.post('/habits/:id/complete',completeHabit);
route.get('/habits/:id/status',getHabitStatus);

module.exports =route;
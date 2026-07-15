const express = require('express');
const asyncHandler = require('../utils/asyncHandler');
const User = require('../models/User');

const router = express.Router();

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const users = await User.find().select('name email role').sort({ name: 1 });
    res.json(users);
  })
);

module.exports = router;

const express = require('express');
const router = express.Router();

const { createProgram } = require('../controllers/program.controllers');

router.post('/', createProgram);

module.exports = router;
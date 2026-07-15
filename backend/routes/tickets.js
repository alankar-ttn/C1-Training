const express = require('express');
const asyncHandler = require('../utils/asyncHandler');
const {
  createTicket,
  listTickets,
  getTicketById,
  updateTicket,
  addComment,
} = require('../controllers/ticketController');

const router = express.Router();

router.post('/', asyncHandler(createTicket));
router.get('/', asyncHandler(listTickets));
router.get('/:id', asyncHandler(getTicketById));
router.patch('/:id', asyncHandler(updateTicket));
router.post('/:id/comments', asyncHandler(addComment));

module.exports = router;

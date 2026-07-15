const Ticket = require('../models/Ticket');
const Comment = require('../models/Comment');
const User = require('../models/User');
const { PRIORITIES } = require('../models/Ticket');
const { validateStatusTransition } = require('../utils/ticketStateMachine');
const { AppError, isValidObjectId } = require('../middleware/errorHandler');

const populateTicketFields = [
  { path: 'assignedTo', select: 'name email role' },
  { path: 'createdBy', select: 'name email role' },
];

const createTicket = async (req, res) => {
  const { title, description, priority, assignedTo, createdBy } = req.body;

  if (!title?.trim()) {
    throw new AppError('Title is required.');
  }

  if (!description?.trim()) {
    throw new AppError('Description is required.');
  }

  if (!createdBy) {
    throw new AppError('createdBy is required.');
  }

  if (!isValidObjectId(createdBy)) {
    throw new AppError('createdBy must be a valid user ID.');
  }

  const creator = await User.findById(createdBy);
  if (!creator) {
    throw new AppError('createdBy user not found.', 404);
  }

  if (priority && !PRIORITIES.includes(priority)) {
    throw new AppError(`Priority must be one of: ${PRIORITIES.join(', ')}.`);
  }

  if (assignedTo) {
    if (!isValidObjectId(assignedTo)) {
      throw new AppError('assignedTo must be a valid user ID.');
    }

    const assignee = await User.findById(assignedTo);
    if (!assignee) {
      throw new AppError('assignedTo user not found.', 404);
    }
  }

  const ticket = await Ticket.create({
    title: title.trim(),
    description: description.trim(),
    priority,
    assignedTo: assignedTo || null,
    createdBy,
  });

  const populatedTicket = await Ticket.findById(ticket._id).populate(populateTicketFields);
  res.status(201).json(populatedTicket);
};

const listTickets = async (req, res) => {
  const { keyword, status } = req.query;
  const filter = {};

  if (status) {
    filter.status = status;
  }

  if (keyword?.trim()) {
    const searchRegex = new RegExp(keyword.trim(), 'i');
    filter.$or = [{ title: searchRegex }, { description: searchRegex }];
  }

  const tickets = await Ticket.find(filter)
    .populate(populateTicketFields)
    .sort({ updatedAt: -1 });

  res.json(tickets);
};

const getTicketById = async (req, res) => {
  const { id } = req.params;

  if (!isValidObjectId(id)) {
    throw new AppError('Invalid ticket ID.');
  }

  const ticket = await Ticket.findById(id).populate(populateTicketFields);

  if (!ticket) {
    throw new AppError('Ticket not found.', 404);
  }

  const comments = await Comment.find({ ticketId: id })
    .populate({ path: 'createdBy', select: 'name email role' })
    .sort({ createdAt: 1 });

  res.json({ ...ticket.toJSON(), comments });
};

const updateTicket = async (req, res) => {
  const { id } = req.params;
  const { title, description, priority, status, assignedTo } = req.body;

  if (!isValidObjectId(id)) {
    throw new AppError('Invalid ticket ID.');
  }

  const ticket = await Ticket.findById(id);

  if (!ticket) {
    throw new AppError('Ticket not found.', 404);
  }

  if (title !== undefined) {
    if (!title?.trim()) {
      throw new AppError('Title cannot be empty.');
    }
    ticket.title = title.trim();
  }

  if (description !== undefined) {
    if (!description?.trim()) {
      throw new AppError('Description cannot be empty.');
    }
    ticket.description = description.trim();
  }

  if (priority !== undefined) {
    if (!PRIORITIES.includes(priority)) {
      throw new AppError(`Priority must be one of: ${PRIORITIES.join(', ')}.`);
    }
    ticket.priority = priority;
  }

  if (status !== undefined) {
    validateStatusTransition(ticket.status, status);
    ticket.status = status;
  }

  if (assignedTo !== undefined) {
    if (assignedTo === null || assignedTo === '') {
      ticket.assignedTo = null;
    } else {
      if (!isValidObjectId(assignedTo)) {
        throw new AppError('assignedTo must be a valid user ID.');
      }

      const assignee = await User.findById(assignedTo);
      if (!assignee) {
        throw new AppError('assignedTo user not found.', 404);
      }

      ticket.assignedTo = assignedTo;
    }
  }

  await ticket.save();

  const updatedTicket = await Ticket.findById(id).populate(populateTicketFields);
  res.json(updatedTicket);
};

const addComment = async (req, res) => {
  const { id } = req.params;
  const { message, createdBy } = req.body;

  if (!isValidObjectId(id)) {
    throw new AppError('Invalid ticket ID.');
  }

  const ticket = await Ticket.findById(id);
  if (!ticket) {
    throw new AppError('Ticket not found.', 404);
  }

  if (!message?.trim()) {
    throw new AppError('Message is required.');
  }

  if (!createdBy) {
    throw new AppError('createdBy is required.');
  }

  if (!isValidObjectId(createdBy)) {
    throw new AppError('createdBy must be a valid user ID.');
  }

  const author = await User.findById(createdBy);
  if (!author) {
    throw new AppError('createdBy user not found.', 404);
  }

  const comment = await Comment.create({
    ticketId: id,
    message: message.trim(),
    createdBy,
  });

  const populatedComment = await Comment.findById(comment._id).populate({
    path: 'createdBy',
    select: 'name email role',
  });

  res.status(201).json(populatedComment);
};

module.exports = {
  createTicket,
  listTickets,
  getTicketById,
  updateTicket,
  addComment,
};

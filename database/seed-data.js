const User = require('../backend/models/User');
const Ticket = require('../backend/models/Ticket');
const Comment = require('../backend/models/Comment');

const seedUsers = [
  {
    name: 'Alice Admin',
    email: 'alice.admin@example.com',
    role: 'Admin',
  },
  {
    name: 'Bob Agent',
    email: 'bob.agent@example.com',
    role: 'Agent',
  },
  {
    name: 'Carol Customer',
    email: 'carol.customer@example.com',
    role: 'Customer',
  },
];

const resolveSeedUsers = async () => {
  const resolved = [];

  for (const userData of seedUsers) {
    const existing = await User.findOne({ email: userData.email });
    if (existing) {
      resolved.push(existing);
      continue;
    }

    try {
      const created = await User.create(userData);
      resolved.push(created);
    } catch {
      // Existing collection may use a different schema (e.g. unique uid index).
    }
  }

  if (resolved.length >= 3) {
    const admin = resolved.find((user) => user.role === 'Admin') || resolved[0];
    const agent = resolved.find((user) => user.role === 'Agent') || resolved[1];
    const customer = resolved.find((user) => user.role === 'Customer') || resolved[2];
    return [admin, agent, customer];
  }

  const fallbackUsers = await User.find().limit(3);
  if (fallbackUsers.length === 0) {
    throw new Error('No users available for seeding tickets.');
  }

  while (fallbackUsers.length < 3) {
    fallbackUsers.push(fallbackUsers[0]);
  }

  return fallbackUsers.slice(0, 3);
};

const seedData = async () => {
  const existingTickets = await Ticket.countDocuments();
  if (existingTickets > 0) {
    console.log('Tickets already exist. Skipping seed.');
    return;
  }

  const [admin, agent, customer] = await resolveSeedUsers();

  const tickets = await Ticket.insertMany([
    {
      title: 'Cannot reset password',
      description: 'Customer is unable to receive password reset emails.',
      priority: 'High',
      status: 'Open',
      assignedTo: agent._id,
      createdBy: customer._id,
    },
    {
      title: 'Billing discrepancy on invoice',
      description: 'Invoice #4521 shows a duplicate charge for the monthly plan.',
      priority: 'Medium',
      status: 'In Progress',
      assignedTo: agent._id,
      createdBy: customer._id,
    },
    {
      title: 'Feature request: dark mode',
      description: 'Customer would like a dark mode option in the dashboard.',
      priority: 'Low',
      status: 'Open',
      assignedTo: null,
      createdBy: customer._id,
    },
  ]);

  await Comment.insertMany([
    {
      ticketId: tickets[0]._id,
      message: 'I have checked the mail server logs and found delivery failures.',
      createdBy: agent._id,
    },
    {
      ticketId: tickets[1]._id,
      message: 'Escalated to billing team for review.',
      createdBy: admin._id,
    },
  ]);

  console.log(`Seeded ${tickets.length} tickets and 2 comments.`);
};

module.exports = { seedData };

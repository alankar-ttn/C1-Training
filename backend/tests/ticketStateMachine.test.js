const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/app');
const connectDatabase = require('../config/database');
const Ticket = require('../models/Ticket');
const User = require('../models/User');

const TEST_TICKET_TITLE = 'TEST_STATE_MACHINE_TICKET';

let testTicket;
let testUser;

beforeAll(async () => {
  await connectDatabase();

  testUser = await User.findOne();
  if (!testUser) {
    throw new Error('No users found in database. Seed data before running tests.');
  }

  testTicket = await Ticket.create({
    title: TEST_TICKET_TITLE,
    description: 'Integration test ticket for state machine validation.',
    priority: 'Medium',
    status: 'Open',
    createdBy: testUser._id,
  });
});

beforeEach(async () => {
  await Ticket.findByIdAndUpdate(testTicket._id, { status: 'Open' });
});

afterAll(async () => {
  await Ticket.deleteOne({ _id: testTicket._id });
  await mongoose.disconnect();
});

describe('Ticket Status State Machine Integration', () => {
  it('allows a valid transition from Open to In Progress (200 OK)', async () => {
    const response = await request(app)
      .patch(`/api/tickets/${testTicket._id}`)
      .send({ status: 'In Progress' });

    expect(response.status).toBe(200);
    expect(response.body.status).toBe('In Progress');
  });

  it('blocks an invalid transition from Open to Closed (400 Bad Request)', async () => {
    const response = await request(app)
      .patch(`/api/tickets/${testTicket._id}`)
      .send({ status: 'Closed' });

    expect(response.status).toBe(400);
    expect(response.body.error).toMatch(/Invalid status transition from "Open" to "Closed"/);
  });

  it('allows a valid transition from In Progress to Resolved (200 OK)', async () => {
    await Ticket.findByIdAndUpdate(testTicket._id, { status: 'In Progress' });

    const response = await request(app)
      .patch(`/api/tickets/${testTicket._id}`)
      .send({ status: 'Resolved' });

    expect(response.status).toBe(200);
    expect(response.body.status).toBe('Resolved');
  });

  it('blocks an invalid transition from Resolved to Open (400 Bad Request)', async () => {
    await Ticket.findByIdAndUpdate(testTicket._id, { status: 'Resolved' });

    const response = await request(app)
      .patch(`/api/tickets/${testTicket._id}`)
      .send({ status: 'Open' });

    expect(response.status).toBe(400);
    expect(response.body.error).toMatch(/Invalid status transition/);
  });
});

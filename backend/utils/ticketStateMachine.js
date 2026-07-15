const VALID_TRANSITIONS = {
  Open: ['In Progress', 'Cancelled'],
  'In Progress': ['Resolved', 'Cancelled'],
  Resolved: ['Closed'],
  Closed: [],
  Cancelled: [],
};

class InvalidStatusTransitionError extends Error {
  constructor(currentStatus, newStatus) {
    super(`Invalid status transition from "${currentStatus}" to "${newStatus}".`);
    this.name = 'InvalidStatusTransitionError';
    this.statusCode = 400;
  }
}

const validateStatusTransition = (currentStatus, newStatus) => {
  if (currentStatus === newStatus) {
    return;
  }

  const allowedTransitions = VALID_TRANSITIONS[currentStatus] || [];

  if (!allowedTransitions.includes(newStatus)) {
    throw new InvalidStatusTransitionError(currentStatus, newStatus);
  }
};

const getAllowedTransitions = (currentStatus) => VALID_TRANSITIONS[currentStatus] || [];

module.exports = {
  VALID_TRANSITIONS,
  InvalidStatusTransitionError,
  validateStatusTransition,
  getAllowedTransitions,
};

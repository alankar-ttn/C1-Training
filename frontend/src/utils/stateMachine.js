export const VALID_TRANSITIONS = {
  Open: ['In Progress', 'Cancelled'],
  'In Progress': ['Resolved', 'Cancelled'],
  Resolved: ['Closed'],
  Closed: [],
  Cancelled: [],
};

export const getAllowedTransitions = (currentStatus) => VALID_TRANSITIONS[currentStatus] || [];

export const isStatusDisabled = (currentStatus, optionStatus) => {
  if (currentStatus === optionStatus) {
    return false;
  }

  return !getAllowedTransitions(currentStatus).includes(optionStatus);
};

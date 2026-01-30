const VALID_VISA_TYPES = ['Tourist', 'Business', 'Student'];
const VALID_STATUS = ['Active', 'Booked', 'Expired'];

function validateAlertPayload(payload, isPartial = false) {
  const errors = [];

  const checkRequired = (field) => {
    if (!isPartial && (payload[field] === undefined || payload[field] === null || payload[field] === '')) {
      errors.push(`${field} is required`);
    }
  };

  checkRequired('country');
  checkRequired('city');
  checkRequired('visaType');

  if (payload.country !== undefined && typeof payload.country !== 'string') {
    errors.push('country must be a string');
  }

  if (payload.city !== undefined && typeof payload.city !== 'string') {
    errors.push('city must be a string');
  }

  if (payload.visaType !== undefined && !VALID_VISA_TYPES.includes(payload.visaType)) {
    errors.push(`visaType must be one of: ${VALID_VISA_TYPES.join(', ')}`);
  }

  if (payload.status !== undefined && !VALID_STATUS.includes(payload.status)) {
    errors.push(`status must be one of: ${VALID_STATUS.join(', ')}`);
  }

  return errors;
}

module.exports = {
  VALID_VISA_TYPES,
  VALID_STATUS,
  validateAlertPayload
};


import {
  validateEmail,
  validateMobileNumber,
  validateGSTNumber,
  validateFSSAINumber,
  validateRequiredField,
  validateYear,
  validateNumber,
  validateDate,
  validateDropdown,
} from './validation';

export interface SectionErrors {
  [key: string]: string;
}

export const validateSection1 = (data: any): SectionErrors => {
  const errors: SectionErrors = {};

  if (!validateRequiredField(data.restaurantName)) {
    errors.restaurantName = 'Restaurant name is required';
  }

  if (!validateRequiredField(data.restaurantAddress)) {
    errors.restaurantAddress = 'Restaurant address is required';
  }

  if (!validateRequiredField(data.landmark)) {
    errors.landmark = 'Landmark is required';
  }

  if (!validateRequiredField(data.gstNumber)) {
    errors.gstNumber = 'GST number is required';
  } else if (!validateGSTNumber(data.gstNumber)) {
    errors.gstNumber = 'Invalid GST number format';
  }

  if (!validateRequiredField(data.fssaiNumber)) {
    errors.fssaiNumber = 'FSSAI number is required';
  } else if (!validateFSSAINumber(data.fssaiNumber)) {
    errors.fssaiNumber = 'FSSAI number must be 14 digits';
  }

  if (!validateRequiredField(data.yearStarted)) {
    errors.yearStarted = 'Year is required';
  } else if (!validateYear(data.yearStarted)) {
    errors.yearStarted = 'Please enter a valid year';
  }

  if (!validateRequiredField(data.avgOrdersPerDay)) {
    errors.avgOrdersPerDay = 'Average orders per day is required';
  } else if (!validateNumber(data.avgOrdersPerDay)) {
    errors.avgOrdersPerDay = 'Must be a valid number';
  }

  return errors;
};

export const validateSection2 = (data: any): SectionErrors => {
  const errors: SectionErrors = {};

  if (!validateRequiredField(data.ownerName)) {
    errors.ownerName = 'Owner name is required';
  }

  if (!validateRequiredField(data.ownerEmail)) {
    errors.ownerEmail = 'Email is required';
  } else if (!validateEmail(data.ownerEmail)) {
    errors.ownerEmail = 'Please enter a valid email address';
  }

  if (!validateRequiredField(data.ownerMobile)) {
    errors.ownerMobile = 'Mobile number is required';
  } else if (!validateMobileNumber(data.ownerMobile)) {
    errors.ownerMobile = 'Mobile number must be 10 digits';
  }

  return errors;
};

export const validateSection3 = (data: any): SectionErrors => {
  const errors: SectionErrors = {};

  if (!validateRequiredField(data.primaryContactName)) {
    errors.primaryContactName = 'Contact name is required';
  }

  if (!validateRequiredField(data.primaryContactMobile)) {
    errors.primaryContactMobile = 'Mobile number is required';
  } else if (!validateMobileNumber(data.primaryContactMobile)) {
    errors.primaryContactMobile = 'Mobile number must be 10 digits';
  }

  if (!validateRequiredField(data.alternateContactNumber)) {
    errors.alternateContactNumber = 'Alternate contact number is required';
  } else if (!validateMobileNumber(data.alternateContactNumber)) {
    errors.alternateContactNumber = 'Mobile number must be 10 digits';
  }

  if (!validateDropdown(data.preferredOrderMethod)) {
    errors.preferredOrderMethod = 'Please select a preferred method';
  }

  if (!validateDate(data.nextFollowUpDate)) {
    errors.nextFollowUpDate = 'Follow-up date is required';
  }

  return errors;
};

export const validateSection4 = (data: any): SectionErrors => {
  const errors: SectionErrors = {};

  if (!validateDropdown(data.documentSubmissionMethod)) {
    errors.documentSubmissionMethod = 'Please select a document submission method';
  }

  return errors;
};

export const validateSection5 = (data: any): SectionErrors => {
  const errors: SectionErrors = {};

  if (!validateRequiredField(data.accountHolderName)) {
    errors.accountHolderName = 'Account holder name is required';
  }

  if (!validateRequiredField(data.bankAccountNumber)) {
    errors.bankAccountNumber = 'Bank account number is required';
  }

  if (!validateRequiredField(data.bankName)) {
    errors.bankName = 'Bank name is required';
  }

  if (!validateRequiredField(data.ifscCode)) {
    errors.ifscCode = 'IFSC code is required';
  }

  return errors;
};

export const validateSection6 = (data: any): SectionErrors => {
  const errors: SectionErrors = {};

  if (!validateDropdown(data.zomatoListed)) {
    errors.zomatoListed = 'Please select yes or no';
  }

  if (data.zomatoListed === 'yes' && !validateRequiredField(data.zomatoMonths)) {
    errors.zomatoMonths = 'Please enter number of months';
  } else if (data.zomatoListed === 'yes' && !validateNumber(data.zomatoMonths)) {
    errors.zomatoMonths = 'Must be a valid number';
  }

  if (!validateDropdown(data.swiggyListed)) {
    errors.swiggyListed = 'Please select yes or no';
  }

  if (data.swiggyListed === 'yes' && !validateRequiredField(data.swiggyMonths)) {
    errors.swiggyMonths = 'Please enter number of months';
  } else if (data.swiggyListed === 'yes' && !validateNumber(data.swiggyMonths)) {
    errors.swiggyMonths = 'Must be a valid number';
  }

  return errors;
};

export const validateSection7 = (data: any): SectionErrors => {
  const errors: SectionErrors = {};

  if (!validateRequiredField(data.remarks)) {
    errors.remarks = 'Please enter remarks or notes';
  }

  return errors;
};

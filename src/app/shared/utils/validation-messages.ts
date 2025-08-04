export const validationMessages = {
  name: {
    required: 'The name field is required.',
  },
  email: {
    required: 'The email field is required.',
    email: 'The email gotta be a valid email.',
  },
  password: {
    required: 'The password field is required.',
    minlength: 'The password gotta have at least 6 characters.',
  },
  confirmPassword: {
    required: 'The password confirm field is required.',
    passwordMismatch: 'The passwords mismatch.',
  },
};

export type ValidationMessagesType = keyof typeof validationMessages;

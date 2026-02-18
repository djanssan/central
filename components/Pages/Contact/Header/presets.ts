export const formFields = [
  {
    label: 'First name',
    name: 'First name',
    autocomplete: 'given-name',
    type: 'text',
    required: false,
  },
  {
    label: 'Last name',
    name: 'Last name',
    autocomplete: 'family-name',
    type: 'text',
    required: false,
  },
  {
    label: 'Email Address',
    name: 'Email',
    autocomplete: 'email',
    type: 'email',
    required: true,
  },
  {
    label: 'Phone number',
    name: 'Phone',
    autocomplete: 'tel',
    type: 'tel',
    required: false,
  },
  {
    label: "What's on your mind?",
    name: 'Message',
    type: 'textarea',
    required: true,
    isTwoColumn: true,
  },
]

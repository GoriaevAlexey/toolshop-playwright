// Seeded demo users of practicesoftwaretesting.com (public test accounts).
export const USERS = {
  customer: {
    email: 'customer@practicesoftwaretesting.com',
    password: 'welcome01',
  },
  customer2: {
    email: 'customer2@practicesoftwaretesting.com',
    password: 'welcome01',
  },
} as const;

export const INVALID_USER = {
  email: 'nobody@example.com',
  password: 'WrongPassword123',
} as const;

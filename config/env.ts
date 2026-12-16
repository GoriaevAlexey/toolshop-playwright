// Central place for environment URLs.
// Override with environment variables to run against a local Docker copy of Toolshop.
export const ENV = {
  baseUrl: process.env.BASE_URL ?? 'https://practicesoftwaretesting.com',
  apiUrl: process.env.API_URL ?? 'https://api.practicesoftwaretesting.com',
};

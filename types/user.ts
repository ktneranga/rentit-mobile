export interface User {
  id: string;
  phone: string;
  name: string;
  avatar?: string;
  role: 'renter' | 'owner';
  email?: string;
}

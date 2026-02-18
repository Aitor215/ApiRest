export interface User {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  phone: string;
  age: number;
  gender: string;
  image: string;
  role: string;
  university: string;
  address: {
    city: string;
    state: string;
  };
  company: {
    name: string;
    title: string;
  };
}

export interface UserResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}
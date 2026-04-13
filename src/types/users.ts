export interface User {
  id: number;
  name: string;
  email: string;
  age?: number;
  createdAt: string;
  updatedAt: string;
}

export interface GetUsersQuery {
  users: User[];
}

export interface GetUserQuery {
  user: User;
}

export interface CreateUserMutation {
  createUser: User;
}

export interface UpdateUserMutation {
  updateUser: User;
}

export interface RemoveUserMutation {
  removeUser: boolean;
}
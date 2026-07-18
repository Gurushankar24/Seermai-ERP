export interface LoginModel {
  username: string;
  password: string;
  remember: boolean;
}

export interface UserModel {
  id: number;
  username: string;
  password?: string;
  role: 'manager' | 'employee' | 'supervisor';
  employeeId: number;
}

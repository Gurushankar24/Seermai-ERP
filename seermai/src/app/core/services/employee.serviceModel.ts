
export interface Employee {
  id: number;
  name: string;
  email: string;
  departmentId: number;
  managerId: number | null;
  status: 'active' | 'inactive';
  joiningDate: string;
}
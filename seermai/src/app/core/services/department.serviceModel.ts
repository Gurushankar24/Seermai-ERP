export interface Department {
  id: number;
  name: string;
  code: string;
  headEmployeeId: number | null;
  active: boolean;
}
import { Role } from './constants';

export interface Department {
  id: string;
  name: string;
  code: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  department_id?: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
}

export interface Classroom {
  id: string;
  name: string;
}

export interface TimetableEntry {
  id: string;
  day: string;
  time: string;
  subject: Subject;
  faculty: User;
  classroom: Classroom;
  department_id?: string;
}

export interface AttendanceRecord {
  id: string;
  student: User;
  subject: Subject;
  date: string;
  status: 'Present' | 'Absent';
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  faculty: User;
  date: string;
}
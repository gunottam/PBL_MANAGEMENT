import { User, Student, Faculty, Admin } from '@/types';

export const mockUsers: User[] = [
  {
    id: 'student-1',
    name: 'Rahul Sharma',
    email: 'rahul.sharma@student.edu',
    role: 'student',
    avatar: '/avatars/student1.jpg',
  },
  {
    id: 'student-2',
    name: 'Priya Patel',
    email: 'priya.patel@student.edu',
    role: 'student',
    avatar: '/avatars/student2.jpg',
  },
  {
    id: 'faculty-1',
    name: 'Dr. Amit Kumar',
    email: 'amit.kumar@faculty.edu',
    role: 'faculty',
    avatar: '/avatars/faculty1.jpg',
  },
  {
    id: 'admin-1',
    name: 'Admin User',
    email: 'admin@edu.in',
    role: 'admin',
    avatar: '/avatars/admin1.jpg',
  },
];

export const mockStudents: Student[] = [
  {
    id: 'student-1',
    name: 'Rahul Sharma',
    email: 'rahul.sharma@student.edu',
    role: 'student',
    rollNumber: '21CS001',
    teamId: 'team-1',
    mentorId: 'faculty-1',
  },
  {
    id: 'student-2',
    name: 'Priya Patel',
    email: 'priya.patel@student.edu',
    role: 'student',
    rollNumber: '21CS002',
    teamId: 'team-1',
    mentorId: 'faculty-1',
  },
  {
    id: 'student-3',
    name: 'Arjun Reddy',
    email: 'arjun.reddy@student.edu',
    role: 'student',
    rollNumber: '21CS003',
    teamId: 'team-2',
    mentorId: 'faculty-2',
  },
  {
    id: 'student-4',
    name: 'Sneha Iyer',
    email: 'sneha.iyer@student.edu',
    role: 'student',
    rollNumber: '21CS004',
    teamId: 'team-2',
    mentorId: 'faculty-2',
  },
];

export const mockFaculty: Faculty[] = [
  {
    id: 'faculty-1',
    name: 'Dr. Amit Kumar',
    email: 'amit.kumar@faculty.edu',
    role: 'faculty',
    department: 'Computer Science',
    allocatedTeams: ['team-1', 'team-3'],
  },
  {
    id: 'faculty-2',
    name: 'Dr. Sunita Verma',
    email: 'sunita.verma@faculty.edu',
    role: 'faculty',
    department: 'Computer Science',
    allocatedTeams: ['team-2', 'team-4'],
  },
  {
    id: 'faculty-3',
    name: 'Prof. Rajesh Gupta',
    email: 'rajesh.gupta@faculty.edu',
    role: 'faculty',
    department: 'Information Technology',
    allocatedTeams: ['team-5'],
  },
];

export const mockAdmins: Admin[] = [
  {
    id: 'admin-1',
    name: 'Admin User',
    email: 'admin@edu.in',
    role: 'admin',
  },
];

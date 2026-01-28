import { Team } from '@/types';

export const mockTeams: Team[] = [
  {
    id: 'team-1',
    name: 'Team Alpha',
    projectTitle: 'AI-Powered Learning Management System',
    members: ['student-1', 'student-2'],
    mentorId: 'faculty-1',
    facultyId: 'faculty-1',
    turnNumber: 1,
  },
  {
    id: 'team-2',
    name: 'Team Beta',
    projectTitle: 'Smart Campus Navigation App',
    members: ['student-3', 'student-4'],
    mentorId: 'faculty-2',
    facultyId: 'faculty-2',
    turnNumber: 2,
  },
  {
    id: 'team-3',
    name: 'Team Gamma',
    projectTitle: 'Blockchain-Based Certificate Verification',
    members: ['student-5', 'student-6'],
    mentorId: 'faculty-1',
    facultyId: 'faculty-3',
    turnNumber: 3,
  },
  {
    id: 'team-4',
    name: 'Team Delta',
    projectTitle: 'IoT Home Automation System',
    members: ['student-7', 'student-8'],
    mentorId: 'faculty-2',
    facultyId: 'faculty-1',
    turnNumber: 4,
  },
  {
    id: 'team-5',
    name: 'Team Epsilon',
    projectTitle: 'ML-Based Attendance System',
    members: ['student-9', 'student-10'],
    mentorId: 'faculty-3',
    facultyId: 'faculty-2',
    turnNumber: 5,
  },
];

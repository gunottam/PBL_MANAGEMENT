export type UserRole = 'student' | 'faculty' | 'admin';

export type SessionStatus = 'upcoming' | 'active' | 'completed' | 'delayed';

export type SubmissionStatus = 'pending' | 'approved' | 'rejected';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Student extends User {
  role: 'student';
  rollNumber: string;
  teamId: string;
  mentorId: string;
}

export interface Faculty extends User {
  role: 'faculty';
  department: string;
  allocatedTeams: string[];
}

export interface Admin extends User {
  role: 'admin';
}

export interface Team {
  id: string;
  name: string;
  projectTitle: string;
  members: string[]; // student IDs
  mentorId: string;
  facultyId?: string; // evaluator
  turnNumber?: number;
}

export interface EvaluationSession {
  id: string;
  teamId: string;
  facultyId: string;
  date: string;
  timeSlot: string;
  venue: string;
  status: SessionStatus;
  turnNumber: number;
  currentTeamInSession?: string;
  attendanceMarked: boolean;
  delayReason?: string;
}

export interface MentorMeeting {
  id: string;
  teamId: string;
  mentorId: string;
  date: string;
  timeSlot: string;
  venue: string;
  status: SessionStatus;
  attendanceMarked: boolean;
  notes?: string;
}

export interface Submission {
  id: string;
  teamId: string;
  studentId: string;
  sessionId: string;
  sessionType: 'evaluation' | 'mentor-meeting';
  reportUrl?: string;
  pptUrl?: string;
  submittedAt: string;
  status: SubmissionStatus;
  feedback?: string;
  reviewedBy?: string;
  reviewedAt?: string;
}

export interface Feedback {
  id: string;
  sessionId: string;
  teamId: string;
  facultyId: string;
  content: string;
  createdAt: string;
}

export interface Attendance {
  id: string;
  sessionId: string;
  sessionType: 'evaluation' | 'mentor-meeting';
  studentId: string;
  present: boolean;
  markedAt: string;
  markedBy: string;
}

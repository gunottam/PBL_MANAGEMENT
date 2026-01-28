import { Submission, Feedback } from '@/types';

export const mockSubmissions: Submission[] = [
  {
    id: 'sub-1',
    teamId: 'team-1',
    studentId: 'student-1',
    sessionId: 'eval-5',
    sessionType: 'evaluation',
    reportUrl: '/uploads/team1-report.pdf',
    pptUrl: '/uploads/team1-presentation.pptx',
    submittedAt: '2026-01-19T10:30:00Z',
    status: 'approved',
    feedback: 'Excellent work! Well-structured report and presentation.',
    reviewedBy: 'faculty-1',
    reviewedAt: '2026-01-20T14:30:00Z',
  },
  {
    id: 'sub-2',
    teamId: 'team-2',
    studentId: 'student-3',
    sessionId: 'eval-2',
    sessionType: 'evaluation',
    reportUrl: '/uploads/team2-report.pdf',
    pptUrl: '/uploads/team2-presentation.pptx',
    submittedAt: '2026-02-04T15:20:00Z',
    status: 'pending',
  },
  {
    id: 'sub-3',
    teamId: 'team-4',
    studentId: 'student-7',
    sessionId: 'eval-4',
    sessionType: 'evaluation',
    reportUrl: '/uploads/team4-report.pdf',
    submittedAt: '2026-01-27T09:00:00Z',
    status: 'rejected',
    feedback: 'Report needs more detailed technical analysis. Please revise.',
    reviewedBy: 'faculty-1',
    reviewedAt: '2026-01-28T11:00:00Z',
  },
];

export const mockFeedback: Feedback[] = [
  {
    id: 'fb-1',
    sessionId: 'eval-5',
    teamId: 'team-1',
    facultyId: 'faculty-1',
    content: 'Great presentation skills. The technical implementation is solid.',
    createdAt: '2026-01-20T14:35:00Z',
  },
  {
    id: 'fb-2',
    sessionId: 'meet-3',
    teamId: 'team-1',
    facultyId: 'faculty-1',
    content: 'Make sure to complete the API integration by next week.',
    createdAt: '2026-01-25T15:30:00Z',
  },
];

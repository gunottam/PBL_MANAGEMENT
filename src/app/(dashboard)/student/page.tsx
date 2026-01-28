'use client';

import { useAuth } from '@/contexts/auth-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SessionCard } from '@/components/dashboard/session-card';
import { StatusBadge } from '@/components/common/status-badge';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  User,
} from 'lucide-react';
import { mockEvaluationSessions, mockMentorMeetings } from '@/data/sessions';
import { mockSubmissions } from '@/data/submissions';
import { mockStudents, mockFaculty } from '@/data/users';
import { mockTeams } from '@/data/teams';
import { Student } from '@/types';

export default function StudentDashboard() {
  const { user } = useAuth();
  const student = mockStudents.find((s) => s.id === user?.id) as Student;
  const team = mockTeams.find((t) => t.id === student?.teamId);
  const mentor = mockFaculty.find((f) => f.id === student?.mentorId);

  // Get student's sessions
  const evaluationSessions = mockEvaluationSessions.filter((s) => s.teamId === student?.teamId);
  const mentorMeetings = mockMentorMeetings.filter((m) => m.teamId === student?.teamId);

  // Get submissions
  const submissions = mockSubmissions.filter((s) => s.studentId === user?.id);

  const upcomingEvaluation = evaluationSessions.find((s) => s.status === 'upcoming');
  const upcomingMeeting = mentorMeetings.find((m) => m.status === 'upcoming');

  const stats = [
    {
      title: 'Total Sessions',
      value: evaluationSessions.length + mentorMeetings.length,
      icon: Calendar,
      color: 'text-blue-600 dark:text-blue-400',
    },
    {
      title: 'Completed',
      value: [...evaluationSessions, ...mentorMeetings].filter((s) => s.status === 'completed')
        .length,
      icon: CheckCircle2,
      color: 'text-green-600 dark:text-green-400',
    },
    {
      title: 'Submissions',
      value: submissions.length,
      icon: FileText,
      color: 'text-purple-600 dark:text-purple-400',
    },
    {
      title: 'Pending Reviews',
      value: submissions.filter((s) => s.status === 'pending').length,
      icon: AlertCircle,
      color: 'text-orange-600 dark:text-orange-400',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Welcome, {user?.name}!</h1>
        <p className="text-muted-foreground mt-1">
          Here's an overview of your PBL activities
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Team & Mentor Info */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Team Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div>
              <p className="text-sm text-muted-foreground">Team Name</p>
              <p className="font-medium">{team?.name}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Project Title</p>
              <p className="font-medium">{team?.projectTitle}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Roll Number</p>
              <p className="font-medium">{student?.rollNumber}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Assigned Mentor
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div>
              <p className="text-sm text-muted-foreground">Name</p>
              <p className="font-medium">{mentor?.name}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{mentor?.email}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Department</p>
              <p className="font-medium">{mentor?.department}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Sessions */}
      <div className="grid gap-4 md:grid-cols-2">
        {upcomingEvaluation && (
          <Card>
            <CardHeader>
              <CardTitle>Next Evaluation Session</CardTitle>
              <CardDescription>Prepare your presentation and report</CardDescription>
            </CardHeader>
            <CardContent>
              <SessionCard
                session={upcomingEvaluation}
                teamName={team?.name}
                facultyName={mockFaculty.find((f) => f.id === upcomingEvaluation.facultyId)?.name}
              />
            </CardContent>
          </Card>
        )}

        {upcomingMeeting && (
          <Card>
            <CardHeader>
              <CardTitle>Next Mentor Meeting</CardTitle>
              <CardDescription>Discuss your progress with mentor</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>{upcomingMeeting.date}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>{upcomingMeeting.timeSlot}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span>{mentor?.name}</span>
                </div>
                <StatusBadge status={upcomingMeeting.status} />
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Recent Submissions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Submissions</CardTitle>
          <CardDescription>Track your submission status and feedback</CardDescription>
        </CardHeader>
        <CardContent>
          {submissions.length > 0 ? (
            <div className="space-y-4">
              {submissions.slice(0, 3).map((submission) => (
                <div
                  key={submission.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">
                          {submission.sessionType === 'evaluation'
                            ? 'Evaluation Submission'
                            : 'Meeting Submission'}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Submitted on {new Date(submission.submittedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    {submission.feedback && (
                      <p className="text-sm text-muted-foreground ml-8">{submission.feedback}</p>
                    )}
                  </div>
                  <StatusBadge status={submission.status} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <Upload className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No submissions yet</p>
              <Button variant="link" className="mt-2">
                Upload your first submission
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

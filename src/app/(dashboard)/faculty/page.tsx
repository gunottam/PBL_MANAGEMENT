'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/auth-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { motion } from 'framer-motion';
import {
  Users,
  Calendar,
  ClipboardCheck,
  FileText,
  Play,
  StopCircle,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { mockEvaluationSessions, mockMentorMeetings } from '@/data/sessions';
import { mockSubmissions } from '@/data/submissions';
import { mockFaculty } from '@/data/users';
import { mockTeams } from '@/data/teams';
import { Faculty } from '@/types';
import { SessionCard } from '@/components/dashboard/session-card';
import { StatusBadge } from '@/components/common/status-badge';
import { toast } from 'sonner';

export default function FacultyDashboard() {
  const { user } = useAuth();
  const faculty = mockFaculty.find((f) => f.id === user?.id) as Faculty;

  // Get faculty's teams and sessions
  const allocatedTeams = mockTeams.filter((t) => faculty?.allocatedTeams.includes(t.id));
  const evaluationSessions = mockEvaluationSessions.filter((s) => s.facultyId === user?.id);
  const mentorMeetings = mockMentorMeetings.filter((m) => m.mentorId === user?.id);
  const pendingSubmissions = mockSubmissions.filter((s) => s.status === 'pending');

  const [activeSession, setActiveSession] = useState<string | null>(
    evaluationSessions.find((s) => s.status === 'active')?.id || null
  );

  const stats = [
    {
      title: 'Allocated Teams',
      value: allocatedTeams.length,
      icon: Users,
      color: 'text-blue-600 dark:text-blue-400',
    },
    {
      title: 'Total Sessions',
      value: evaluationSessions.length + mentorMeetings.length,
      icon: Calendar,
      color: 'text-purple-600 dark:text-purple-400',
    },
    {
      title: 'Pending Reviews',
      value: pendingSubmissions.length,
      icon: FileText,
      color: 'text-orange-600 dark:text-orange-400',
    },
    {
      title: 'Completed',
      value: [...evaluationSessions, ...mentorMeetings].filter((s) => s.status === 'completed')
        .length,
      icon: CheckCircle2,
      color: 'text-green-600 dark:text-green-400',
    },
  ];

  const handleStartSession = (sessionId: string) => {
    setActiveSession(sessionId);
    toast.success('Session started successfully!');
  };

  const handleEndSession = () => {
    setActiveSession(null);
    toast.success('Session ended successfully!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Faculty Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Manage your teams, sessions, and evaluations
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

      {/* Active Session Alert */}
      {activeSession && (
        <Card className="border-primary bg-primary/5">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse" />
                <div>
                  <p className="font-medium">Session in Progress</p>
                  <p className="text-sm text-muted-foreground">
                    Session ID: {activeSession}
                  </p>
                </div>
              </div>
              <Button variant="destructive" size="sm" onClick={handleEndSession}>
                <StopCircle className="mr-2 h-4 w-4" />
                End Session
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tabs for Sessions */}
      <Tabs defaultValue="evaluations" className="space-y-4">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="evaluations">Evaluations</TabsTrigger>
          <TabsTrigger value="meetings">Meetings</TabsTrigger>
          <TabsTrigger value="teams">Teams</TabsTrigger>
        </TabsList>

        <TabsContent value="evaluations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Evaluation Sessions</CardTitle>
              <CardDescription>Manage and conduct evaluation sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {evaluationSessions.length > 0 ? (
                  evaluationSessions.map((session) => {
                    const team = mockTeams.find((t) => t.id === session.teamId);
                    return (
                      <SessionCard
                        key={session.id}
                        session={session}
                        teamName={team?.name}
                        showActions
                        actions={
                          <div className="flex gap-2">
                            {session.status === 'upcoming' && !activeSession && (
                              <Button
                                size="sm"
                                onClick={() => handleStartSession(session.id)}
                              >
                                <Play className="mr-2 h-4 w-4" />
                                Start Session
                              </Button>
                            )}
                            {session.status === 'active' && (
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={handleEndSession}
                              >
                                <StopCircle className="mr-2 h-4 w-4" />
                                End Session
                              </Button>
                            )}
                            {session.status === 'completed' && (
                              <Badge variant="outline" className="bg-green-500/10">
                                <CheckCircle2 className="mr-1 h-3 w-3" />
                                Completed
                              </Badge>
                            )}
                          </div>
                        }
                      />
                    );
                  })
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Calendar className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>No evaluation sessions scheduled</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="meetings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Mentor Meetings</CardTitle>
              <CardDescription>Track and manage mentor-mentee meetings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mentorMeetings.length > 0 ? (
                  mentorMeetings.map((meeting) => {
                    const team = mockTeams.find((t) => t.id === meeting.teamId);
                    return (
                      <div
                        key={meeting.id}
                        className="p-4 border rounded-lg space-y-3"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-medium">{team?.name}</h4>
                            <p className="text-sm text-muted-foreground">
                              {team?.projectTitle}
                            </p>
                          </div>
                          <StatusBadge status={meeting.status} />
                        </div>
                        <div className="flex gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {meeting.date}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {meeting.timeSlot}
                          </div>
                        </div>
                        {meeting.notes && (
                          <p className="text-sm border-l-2 pl-3">{meeting.notes}</p>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Calendar className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>No mentor meetings scheduled</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="teams" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {allocatedTeams.map((team) => (
              <Card key={team.id}>
                <CardHeader>
                  <CardTitle>{team.name}</CardTitle>
                  <CardDescription>Turn #{team.turnNumber}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Project</p>
                    <p className="font-medium">{team.projectTitle}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Members</p>
                    <Badge variant="secondary">{team.members.length} students</Badge>
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Pending Submissions */}
      <Card>
        <CardHeader>
          <CardTitle>Pending Submissions Review</CardTitle>
          <CardDescription>
            Review and provide feedback on student submissions
          </CardDescription>
        </CardHeader>
        <CardContent>
          {pendingSubmissions.length > 0 ? (
            <div className="space-y-3">
              {pendingSubmissions.map((submission) => {
                const team = mockTeams.find((t) => t.id === submission.teamId);
                return (
                  <div
                    key={submission.id}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{team?.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Submitted {new Date(submission.submittedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        Review
                      </Button>
                      <StatusBadge status={submission.status} />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <CheckCircle2 className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No pending submissions</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

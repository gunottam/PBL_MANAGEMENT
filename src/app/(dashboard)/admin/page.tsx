'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import {
  Users,
  BookOpen,
  Calendar,
  TrendingUp,
  FileText,
  CheckCircle2,
  Clock,
  AlertCircle,
} from 'lucide-react';
import { mockFaculty, mockStudents } from '@/data/users';
import { mockTeams } from '@/data/teams';
import { mockEvaluationSessions, mockMentorMeetings } from '@/data/sessions';
import { mockSubmissions } from '@/data/submissions';
import { StatusBadge } from '@/components/common/status-badge';

export default function AdminDashboard() {
  const totalStudents = mockStudents.length;
  const totalFaculty = mockFaculty.length;
  const totalTeams = mockTeams.length;
  const totalSessions = mockEvaluationSessions.length + mockMentorMeetings.length;

  const completedSessions = [...mockEvaluationSessions, ...mockMentorMeetings].filter(
    (s) => s.status === 'completed'
  ).length;

  const attendanceRate = totalSessions > 0 ? Math.round((completedSessions / totalSessions) * 100) : 0;

  const approvedSubmissions = mockSubmissions.filter((s) => s.status === 'approved').length;
  const pendingSubmissions = mockSubmissions.filter((s) => s.status === 'pending').length;

  const stats = [
    {
      title: 'Total Students',
      value: totalStudents,
      icon: Users,
      color: 'text-blue-600 dark:text-blue-400',
      change: '+12%',
    },
    {
      title: 'Total Faculty',
      value: totalFaculty,
      icon: Users,
      color: 'text-purple-600 dark:text-purple-400',
      change: '+5%',
    },
    {
      title: 'Active Teams',
      value: totalTeams,
      icon: BookOpen,
      color: 'text-green-600 dark:text-green-400',
      change: '+8%',
    },
    {
      title: 'Attendance Rate',
      value: `${attendanceRate}%`,
      icon: TrendingUp,
      color: 'text-orange-600 dark:text-orange-400',
      change: '+3%',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Overview of system-wide activities and analytics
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
                  <div className="flex items-baseline gap-2">
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <Badge variant="secondary" className="text-xs">
                      {stat.change}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Overview Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Sessions Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Total Sessions</span>
              <Badge variant="outline">{totalSessions}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Completed</span>
              <Badge className="bg-green-500/10 text-green-600 border-green-500/20">
                {completedSessions}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Upcoming</span>
              <Badge className="bg-blue-500/10 text-blue-600 border-blue-500/20">
                {totalSessions - completedSessions}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Submissions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Total</span>
              <Badge variant="outline">{mockSubmissions.length}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Approved</span>
              <Badge className="bg-green-500/10 text-green-600 border-green-500/20">
                {approvedSubmissions}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Pending</span>
              <Badge className="bg-yellow-500/10 text-yellow-600 border-yellow-500/20">
                {pendingSubmissions}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5" />
              System Health
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Active Sessions</span>
              <Badge className="bg-green-500/10 text-green-600 border-green-500/20">
                <div className="h-2 w-2 bg-green-500 rounded-full mr-1 animate-pulse" />
                Live
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Delayed Sessions</span>
              <Badge className="bg-red-500/10 text-red-600 border-red-500/20">0</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Status</span>
              <Badge className="bg-green-500/10 text-green-600 border-green-500/20">
                Operational
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Faculty Allocation Table */}
      <Card>
        <CardHeader>
          <CardTitle>Faculty Allocation</CardTitle>
          <CardDescription>Overview of faculty and their allocated teams</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Faculty Name</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Allocated Teams</TableHead>
                <TableHead>Active Sessions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockFaculty.map((faculty) => {
                const activeSessions = mockEvaluationSessions.filter(
                  (s) => s.facultyId === faculty.id && s.status === 'active'
                ).length;
                return (
                  <TableRow key={faculty.id}>
                    <TableCell className="font-medium">{faculty.name}</TableCell>
                    <TableCell>{faculty.department}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{faculty.allocatedTeams.length}</Badge>
                    </TableCell>
                    <TableCell>
                      {activeSessions > 0 ? (
                        <Badge className="bg-green-500/10 text-green-600 border-green-500/20">
                          {activeSessions} Active
                        </Badge>
                      ) : (
                        <span className="text-muted-foreground">None</span>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Team Management Table */}
      <Card>
        <CardHeader>
          <CardTitle>Team Management</CardTitle>
          <CardDescription>Overview of all registered teams</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Team Name</TableHead>
                <TableHead>Project Title</TableHead>
                <TableHead>Members</TableHead>
                <TableHead>Mentor</TableHead>
                <TableHead>Turn</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockTeams.map((team) => {
                const mentor = mockFaculty.find((f) => f.id === team.mentorId);
                return (
                  <TableRow key={team.id}>
                    <TableCell className="font-medium">{team.name}</TableCell>
                    <TableCell className="max-w-xs truncate">{team.projectTitle}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{team.members.length}</Badge>
                    </TableCell>
                    <TableCell>{mentor?.name}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">#{team.turnNumber}</Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Evaluation Schedule */}
      <Card>
        <CardHeader>
          <CardTitle>Evaluation Schedule</CardTitle>
          <CardDescription>Upcoming and active evaluation sessions</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Team</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Time Slot</TableHead>
                <TableHead>Venue</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockEvaluationSessions.slice(0, 5).map((session) => {
                const team = mockTeams.find((t) => t.id === session.teamId);
                return (
                  <TableRow key={session.id}>
                    <TableCell className="font-medium">{team?.name}</TableCell>
                    <TableCell>{session.date}</TableCell>
                    <TableCell>{session.timeSlot}</TableCell>
                    <TableCell>{session.venue}</TableCell>
                    <TableCell>
                      <StatusBadge status={session.status} />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

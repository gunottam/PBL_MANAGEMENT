import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { StatusBadge } from '@/components/common/status-badge';
import { EvaluationSession } from '@/types';
import { Calendar, Clock, MapPin, Users } from 'lucide-react';
import { format } from 'date-fns';

interface SessionCardProps {
  session: EvaluationSession;
  teamName?: string;
  facultyName?: string;
  showActions?: boolean;
  actions?: React.ReactNode;
}

export function SessionCard({
  session,
  teamName,
  facultyName,
  showActions,
  actions,
}: SessionCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg">{teamName || `Team ${session.teamId}`}</CardTitle>
            <CardDescription>Turn #{session.turnNumber}</CardDescription>
          </div>
          <StatusBadge status={session.status} />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid gap-2">
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>{format(new Date(session.date), 'PPP')}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span>{session.timeSlot}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>{session.venue}</span>
          </div>
          {facultyName && (
            <div className="flex items-center gap-2 text-sm">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span>{facultyName}</span>
            </div>
          )}
        </div>

        {session.currentTeamInSession && (
          <div className="mt-3 p-2 rounded-md bg-primary/10 text-sm">
            <p className="font-medium text-primary">
              Currently in session: {session.currentTeamInSession}
            </p>
          </div>
        )}

        {showActions && actions && <div className="mt-4 pt-4 border-t">{actions}</div>}
      </CardContent>
    </Card>
  );
}

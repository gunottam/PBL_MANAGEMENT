import { Badge } from '@/components/ui/badge';
import { SessionStatus, SubmissionStatus } from '@/types';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: SessionStatus | SubmissionStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const getVariant = () => {
    switch (status) {
      case 'active':
        return 'default';
      case 'upcoming':
        return 'secondary';
      case 'completed':
        return 'outline';
      case 'delayed':
        return 'destructive';
      case 'approved':
        return 'default';
      case 'pending':
        return 'secondary';
      case 'rejected':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  const getColor = () => {
    switch (status) {
      case 'active':
        return 'bg-green-500/10 text-green-600 border-green-500/20 dark:text-green-400';
      case 'upcoming':
        return 'bg-blue-500/10 text-blue-600 border-blue-500/20 dark:text-blue-400';
      case 'completed':
        return 'bg-gray-500/10 text-gray-600 border-gray-500/20 dark:text-gray-400';
      case 'delayed':
        return 'bg-red-500/10 text-red-600 border-red-500/20 dark:text-red-400';
      case 'approved':
        return 'bg-green-500/10 text-green-600 border-green-500/20 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20 dark:text-yellow-400';
      case 'rejected':
        return 'bg-red-500/10 text-red-600 border-red-500/20 dark:text-red-400';
      default:
        return '';
    }
  };

  return (
    <Badge variant={getVariant()} className={cn(getColor(), className)}>
      {status}
    </Badge>
  );
}

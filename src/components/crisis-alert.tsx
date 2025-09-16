import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { PhoneOutgoing } from 'lucide-react';

interface CrisisAlertProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reason?: string;
}

export function CrisisAlert({ open, onOpenChange, reason }: CrisisAlertProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <PhoneOutgoing className="text-destructive" />
            Immediate Support is Available
          </AlertDialogTitle>
          <AlertDialogDescription>
            It sounds like you are going through a difficult time. Please know that there are people who want to support you.
            {reason && <p className="mt-2 text-xs italic text-muted-foreground">AI reason: {reason}</p>}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="my-4 p-4 bg-secondary rounded-lg">
            <h3 className="font-semibold">Crisis Text Line:</h3>
            <p>Text HOME to 741741 from anywhere in the US, anytime, about any type of crisis.</p>
            <h3 className="font-semibold mt-2">988 Suicide & Crisis Lifeline:</h3>
            <p>Call or text 988 anytime in the US and Canada.</p>
        </div>
        <AlertDialogFooter>
          <AlertDialogAction>Acknowledge</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

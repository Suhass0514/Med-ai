'use client';

import { AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';

interface EmergencyAlertProps {
    onReset: () => void;
}

export function EmergencyAlert({ onReset }: EmergencyAlertProps) {
  return (
    <div className="p-4 bg-destructive/10 border-b-2 border-destructive">
      <Alert variant="destructive" className="border-2 border-destructive bg-destructive/20">
        <AlertTriangle className="h-6 w-6" />
        <AlertTitle className="text-xl font-bold">Medical Emergency Warning</AlertTitle>
        <AlertDescription className="text-base mt-2 space-y-2">
          <p>The symptom you selected can be a sign of a serious medical condition.</p>
          <p className="font-bold">Please call 911 or go to the nearest emergency room immediately.</p>
        </AlertDescription>
        <div className="mt-4">
            <Button onClick={onReset} variant="outline" className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground">
                I understand, start new chat
            </Button>
        </div>
      </Alert>
    </div>
  );
}

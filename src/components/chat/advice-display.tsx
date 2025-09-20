'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Pill, Activity, Stethoscope } from 'lucide-react';

interface AdviceDisplayProps {
  advice: string;
  nextSteps: string;
}

export function AdviceDisplay({ advice, nextSteps }: AdviceDisplayProps) {
  return (
    <Card className="border-primary/50 bg-primary/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Pill className="h-5 w-5 text-primary" />
          <span>Your Personalized Advice</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div>
          <h3 className="font-semibold flex items-center gap-2 mb-1">
            <Activity className="h-4 w-4 text-primary/80"/>
            Recommendations
          </h3>
          <p className="text-foreground/80">{advice}</p>
        </div>
        <Separator />
        <div>
          <h3 className="font-semibold flex items-center gap-2 mb-1">
            <Stethoscope className="h-4 w-4 text-primary/80"/>
            Next Steps
          </h3>
          <p className="text-foreground/80">{nextSteps}</p>
        </div>
      </CardContent>
    </Card>
  );
}

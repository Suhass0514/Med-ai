'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Pill, Activity, Stethoscope, FilePlus } from 'lucide-react';

interface Medication {
  drugName: string;
  description: string;
}

interface AdviceDisplayProps {
  advice: string;
  nextSteps: string;
  medications: Medication[];
}

export function AdviceDisplay({ advice, nextSteps, medications }: AdviceDisplayProps) {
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
        {medications && medications.length > 0 && (
          <>
            <Separator />
            <div>
              <h3 className="font-semibold flex items-center gap-2 mb-2">
                <FilePlus className="h-4 w-4 text-primary/80"/>
                Over-the-Counter Suggestions
              </h3>
              <ul className="space-y-2 text-foreground/80">
                {medications.map((med) => (
                  <li key={med.drugName}>
                    <span className="font-semibold">{med.drugName}:</span> {med.description}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground mt-2">
                This is not a prescription. Always read the product label and consult a pharmacist or doctor before taking any medication.
              </p>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

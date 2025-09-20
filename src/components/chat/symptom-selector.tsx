'use client';

import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

interface SymptomSelectorProps {
  suggestions: string[];
  selectedSymptoms: string[];
  onSelect: (symptom: string) => void;
  onSubmit: () => void;
}

export function SymptomSelector({
  suggestions,
  selectedSymptoms,
  onSelect,
  onSubmit,
}: SymptomSelectorProps) {
  return (
    <div className="space-y-3">
      <p className="font-medium">
        Please confirm the symptoms you are experiencing:
      </p>
      <div className="flex flex-wrap gap-2">
        {suggestions.map((symptom) => {
          const isSelected = selectedSymptoms.includes(symptom);
          return (
            <Button
              key={symptom}
              variant={isSelected ? 'default' : 'outline'}
              size="sm"
              onClick={() => onSelect(symptom)}
              className="transition-all"
            >
              {isSelected && <Check className="mr-2 h-4 w-4" />}
              {symptom}
            </Button>
          );
        })}
      </div>
      <p className="text-sm text-muted-foreground">
        You can select multiple symptoms.
      </p>
      <div className="flex gap-2 pt-2">
        <Button onClick={onSubmit} variant="goo" className="bg-accent text-accent-foreground hover:bg-accent/90">
          Get Advice
        </Button>
      </div>
    </div>
  );
}

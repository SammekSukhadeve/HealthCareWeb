import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

interface PlaceholderPageProps {
  title: string;
  onBackToHome: () => void;
}

export function PlaceholderPage({ title, onBackToHome }: PlaceholderPageProps) {
  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center">
      <Card className="w-96">
        <CardHeader>
          <CardTitle className="text-center">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground mb-4">
            This page is coming soon. We're working hard to bring you the best healthcare experience.
          </p>
          <Button onClick={onBackToHome} className="w-full">
            Back to Home
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
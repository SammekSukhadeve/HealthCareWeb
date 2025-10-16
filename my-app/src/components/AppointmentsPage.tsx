import React from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
// import { Badge } from './ui/badge'; // Removed due to missing module
import { CheckCircle, Clock, RotateCcw } from 'lucide-react';
import { Badge } from './ui/badge';

export interface Appointment {
  id: string;
  hospitalName: string;
  doctor: string;
  date: string;
  time: string;
  status: 'confirmed' | 'pending';
  tokenNumber: string;
}

interface AppointmentsPageProps {
  appointments: Appointment[];
}

export function AppointmentsPage({ appointments }: AppointmentsPageProps) {
  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">My Appointments</h1>
        <div className="space-y-4">
          {appointments.map((appointment) => (
            <Card key={appointment.id}>
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold">{appointment.hospitalName}</h3>
                    <p className="text-muted-foreground">Dr. {appointment.doctor}</p>
                    <div className="flex items-center space-x-4 text-sm">
                      <span>{appointment.date}</span>
                      <span>{appointment.time}</span>
                      <Badge variant="outline">Token: {appointment.tokenNumber}</Badge>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge 
                      variant={appointment.status === 'confirmed' ? 'default' : 'secondary'}
                      className="flex items-center"
                    >
                      {appointment.status === 'confirmed' ? (
                        <CheckCircle className="mr-1 h-3 w-3" />
                      ) : (
                        <Clock className="mr-1 h-3 w-3" />
                      )}
                      {appointment.status}
                    </Badge>
                    <Button variant="outline" size="sm">
                      <RotateCcw className="mr-1 h-3 w-3" />
                      Reschedule
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
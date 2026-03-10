
"use client";

import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";

interface TimerOverlayProps {
  duration: number;
  message: string;
  onComplete: () => void;
}

export function TimerOverlay({ duration, message, onComplete }: TimerOverlayProps) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    if (timeLeft <= 0) {
      onComplete();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onComplete]);

  return (
    <div className="auth-timer-overlay animate-fade-in">
      <div className="text-center p-8 bg-card rounded-2xl shadow-2xl border border-primary/20 max-w-sm w-full">
        <Loader2 className="h-12 w-12 text-primary animate-spin mx-auto mb-6" />
        <h2 className="text-2xl font-headline font-bold text-primary mb-2">
          {message}
        </h2>
        <p className="text-muted-foreground mb-6">
          Please wait while we set up your global learning environment.
        </p>
        <div className="text-5xl font-headline font-bold text-secondary">
          {timeLeft}s
        </div>
      </div>
    </div>
  );
}

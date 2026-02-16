"use client";

import { useState, useEffect } from 'react';

type CountdownTimerProps = {
  targetDate: Date;
};

const CountdownTimer = ({ targetDate }: CountdownTimerProps) => {
  const calculateTimeLeft = () => {
    const difference = +targetDate - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft as { minutes: number; seconds: number } | null;
  };

  const [timeLeft, setTimeLeft] = useState<{ minutes: number; seconds: number } | null>(null);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      const newTimeLeft = calculateTimeLeft();
      if (newTimeLeft) {
        setTimeLeft(newTimeLeft);
      } else {
        clearInterval(timer);
        setTimeLeft({ minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const formatTime = (time: number) => {
    return time < 10 ? `0${time}` : time;
  };

  return (
    <div className="text-5xl md:text-6xl font-black text-white tracking-widest tabular-nums" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
      <span>{timeLeft ? formatTime(timeLeft.minutes) : '00'}</span>
      <span className='animate-pulse'>:</span>
      <span>{timeLeft ? formatTime(timeLeft.seconds) : '00'}</span>
    </div>
  );
};

export default CountdownTimer;

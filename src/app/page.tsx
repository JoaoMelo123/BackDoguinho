"use client";

import { useState, useEffect } from "react";
import OfferPopup from "@/components/offer-popup";

export default function Home() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [countdownTarget, setCountdownTarget] = useState<Date | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCountdownTarget(new Date(Date.now() + 10 * 60 * 1000)); // 10 minutes from now
      setIsPopupOpen(true);
    }, 2000); // Show popup after 2 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-center">
      <div className="max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-black font-headline text-primary">
          Bem-vindo ao Treinamento Doguinho Feliz
        </h1>
        <p className="mt-4 text-lg md:text-xl text-foreground/80">
          Transforme o comportamento do seu melhor amigo com métodos positivos e eficazes.
        </p>
        <p className="mt-8 text-lg animate-pulse font-bold text-accent">
          Uma oferta especial está sendo preparada para você...
        </p>
      </div>
      {countdownTarget && (
        <OfferPopup
          open={isPopupOpen}
          onOpenChange={setIsPopupOpen}
          targetDate={countdownTarget}
        />
      )}
    </main>
  );
}

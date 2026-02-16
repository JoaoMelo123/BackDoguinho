"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Award, BookOpen, Dog, Key } from "lucide-react";
import CountdownTimer from "@/components/countdown-timer";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const [countdownTarget, setCountdownTarget] = useState<Date | null>(null);

  useEffect(() => {
    setCountdownTarget(new Date(Date.now() + 10 * 60 * 1000)); // 10 minutes from now
  }, []);

  const backgroundImage = PlaceHolderImages.find(img => img.id === 'happy-dog');

  return (
    <main className="font-headline min-h-screen bg-black">
      <div className="relative w-full h-screen">
        {backgroundImage && (
          <Image
            src={backgroundImage.imageUrl}
            alt={backgroundImage.description}
            fill
            className="object-cover"
            data-ai-hint={backgroundImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center p-4 md:p-8 overflow-y-auto">
          <div className="max-w-2xl w-full bg-background/10 backdrop-blur-md rounded-2xl p-6 md:p-10 border border-white/20 shadow-2xl animate-fade-in-down">
            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Não saia ainda!
            </h1>
            <p className="text-lg md:text-xl mb-6">
              Essa é uma oferta exclusiva para você:
            </p>
            
            <div className="bg-primary/90 text-primary-foreground p-4 rounded-lg mb-6 border-2 border-accent shadow-lg">
              <p className="text-xl md:text-2xl font-bold">
                🎯 Adquira o treinamento completo de obediência para seu doguinho por apenas <span className="underline">R$29,90</span> com acesso vitalício! 🎯
              </p>
            </div>

            <ul className="text-left space-y-4 mb-8 text-lg">
              <li className="flex items-start gap-3">
                <BookOpen className="w-8 h-8 text-accent shrink-0 mt-1" />
                <span><span className="font-bold">Acesso vitalício</span> ao treinamento completo.</span>
              </li>
              <li className="flex items-start gap-3">
                <Dog className="w-8 h-8 text-accent shrink-0 mt-1" />
                <span><span className="font-bold">Métodos comprovados</span> para melhorar o comportamento do seu cachorro em pouco tempo.</span>
              </li>
              <li className="flex items-start gap-3">
                <Award className="w-8 h-8 text-accent shrink-0 mt-1" />
                <span><span className="font-bold">Resultados garantidos</span> e mudanças visíveis no comportamento do seu amigo de 4 patas.</span>
              </li>
            </ul>

            <div className="mb-6 bg-black/20 p-4 rounded-lg">
              <p className="font-bold text-xl mb-2">Garantia de Satisfação:</p>
              <p>
                Se você não ficar 100% satisfeito com os resultados, oferecemos uma garantia de devolução do dinheiro!
              </p>
            </div>
            
            {countdownTarget && (
              <div className="mb-8">
                <CountdownTimer targetDate={countdownTarget} />
              </div>
            )}

            <Button
              asChild
              size="lg"
              className="w-full h-auto text-lg md:text-xl font-bold py-4 px-6 bg-primary hover:bg-accent focus:bg-accent transition-all duration-300 transform hover:scale-105 shadow-xl ring-2 ring-offset-2 ring-offset-primary/50 ring-transparent focus:ring-accent"
            >
              <a href="https://pay.hotmart.com" target="_blank" rel="noopener noreferrer">
                <Key className="mr-2" />
                Sim, eu quero garantir meu acesso vitalício agora por R$29,90!
              </a>
            </Button>
            <p className="mt-4 text-sm text-white/80">
              Lembre-se, essa oferta é por tempo limitado, e você não vai querer perder!
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

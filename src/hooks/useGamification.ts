import { useCallback, useRef } from 'react';
import confetti from 'canvas-confetti';

export function useGamification() {
  const confettiRef = useRef<ReturnType<typeof confetti.create> | null>(null);

  const fireModuleConfetti = useCallback(() => {
    const end = Date.now() + 3000;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#3B82F6', '#F59E0B', '#10B981'],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#8B5CF6', '#EC4899', '#F59E0B'],
      });

      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, []);

  const fireMasterConfetti = useCallback(() => {
    const duration = 6000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 7,
        angle: 60,
        spread: 80,
        origin: { x: 0 },
        colors: ['#F59E0B', '#FBBF24', '#FCD34D', '#FDE68A'],
        gravity: 0.8,
        scalar: 1.2,
      });
      confetti({
        particleCount: 7,
        angle: 120,
        spread: 80,
        origin: { x: 1 },
        colors: ['#3B82F6', '#60A5FA', '#93C5FD', '#BFDBFE'],
        gravity: 0.8,
        scalar: 1.2,
      });
      confetti({
        particleCount: 5,
        angle: 90,
        spread: 120,
        origin: { x: 0.5, y: 0.3 },
        colors: ['#10B981', '#8B5CF6', '#EC4899'],
        gravity: 0.6,
        scalar: 1.5,
      });

      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();

    // Stars burst
    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 160,
        origin: { x: 0.5, y: 0.4 },
        colors: ['#F59E0B', '#FBBF24', '#FFF'],
        shapes: ['star'],
        scalar: 2,
      });
    }, 1000);
  }, []);

  const fireQuizConfetti = useCallback(() => {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#10B981', '#34D399', '#6EE7B7'],
    });
  }, []);

  return { fireModuleConfetti, fireMasterConfetti, fireQuizConfetti, confettiRef };
}

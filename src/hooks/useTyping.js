/**
 * hooks/useTyping.js
 * Custom hook that cycles through phrases with a typewriter effect.
 */
import { useState, useEffect, useRef } from 'react';

const useTyping = (phrases, typingSpeed = 75, deletingSpeed = 50, pauseMs = 1800) => {
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const phraseIndex = useRef(0);
  const charIndex   = useRef(0);

  useEffect(() => {
    let timer;

    const tick = () => {
      const current = phrases[phraseIndex.current];

      if (!isDeleting) {
        charIndex.current += 1;
        setDisplayed(current.slice(0, charIndex.current));

        if (charIndex.current === current.length) {
          // Finished typing — pause then start deleting
          timer = setTimeout(() => setIsDeleting(true), pauseMs);
          return;
        }
        timer = setTimeout(tick, typingSpeed);
      } else {
        charIndex.current -= 1;
        setDisplayed(current.slice(0, charIndex.current));

        if (charIndex.current === 0) {
          // Finished deleting — move to next phrase
          setIsDeleting(false);
          phraseIndex.current = (phraseIndex.current + 1) % phrases.length;
          timer = setTimeout(tick, 350);
          return;
        }
        timer = setTimeout(tick, deletingSpeed);
      }
    };

    timer = setTimeout(tick, isDeleting ? deletingSpeed : typingSpeed);
    return () => clearTimeout(timer);
  }, [isDeleting, phrases, typingSpeed, deletingSpeed, pauseMs]);

  return displayed;
};

export default useTyping;

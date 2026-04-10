import React, { useState } from 'react';
import { Volume2, VolumeX, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AudioTip({ text, lang = 'en' }) {
  const [playing, setPlaying] = useState(false);

  const speak = () => {
    if (!('speechSynthesis' in window)) return;

    if (playing) {
      window.speechSynthesis.cancel();
      setPlaying(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'twi' ? 'en-GH' : 'en-GH';
    utterance.rate = 0.9;
    utterance.pitch = 1;

    utterance.onstart = () => setPlaying(true);
    utterance.onend = () => setPlaying(false);
    utterance.onerror = () => setPlaying(false);

    window.speechSynthesis.speak(utterance);
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={speak}
      title={playing ? 'Stop audio' : 'Play audio tip'}
      className="text-purple-400 hover:text-purple-600 hover:bg-purple-50"
    >
      {playing ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
    </Button>
  );
}

import { useId, useState } from 'react';
import { assetUrl } from '@/lib/config';

export function TempleReveal() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="block w-full cursor-pointer rounded-lg focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        <img src={assetUrl('images/stemple.png')} alt="Carved temple pillars — select to reveal what this is" className="w-full" />
      </button>
      <div id={panelId} hidden={!open}>
        <h3 className="mt-4 text-lg font-bold">Vidyashankara Temple</h3>
        <p className="my-4">
          Twelve pillars surround the mantappa with figures of the twelve signs of the zodiac. They are constructed in
          such an ingenious way that the rays of the sun fall on each pillar in the chronological order of the twelve
          months of the Hindu calendar. Each column is topped by a Yali with a rolling stone ball in its mouth
        </p>
      </div>
    </div>
  );
}

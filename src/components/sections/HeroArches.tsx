'use client';

import { motion } from 'framer-motion';
import { IMAGES } from '../../data/siteData';
import { EDITORIAL_EASE } from '../ui/SectionEffects';

/* Rises left to right in the logo's own order and colours: seated, up and doing, walking. */
const ARCHES = [
  {
    caption: 'Comfort',
    image: IMAGES.heroCareHome,
    alt: 'Caregiver holding hands with a smiling older woman on her sofa',
    size: 'w-[26%] h-[61%]',
    position: 'object-[23%_50%]',
    bar: 'bg-[#D62828]',
  },
  {
    caption: 'Confidence',
    image: IMAGES.occupationalTherapy,
    alt: 'Older woman pouring her own tea with an occupational therapist beside her',
    size: 'w-[26%] h-[80%]',
    position: 'object-[53%_50%]',
    bar: 'bg-[#F5B841]',
  },
  {
    caption: 'Independence',
    image: IMAGES.heroAbilityMovement,
    alt: 'Smiling older woman walking with a walker alongside her caregiver on a sunlit Florida patio',
    size: 'w-[44%] h-full',
    position: 'object-[64%_50%]',
    bar: 'bg-[#5FA392]',
  },
];

export function HeroArches() {
  return (
    <div className="flex items-end justify-between w-full max-w-[640px] mx-auto aspect-[616/590]">
      {ARCHES.map((arch, idx) => (
        <figure key={arch.caption} className={`flex flex-col ${arch.size}`}>
          <motion.div
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 0.95, delay: 0.15 + idx * 0.2, ease: EDITORIAL_EASE }}
            className="flex-1 min-h-0"
          >
            <img
              src={arch.image}
              alt={arch.alt}
              className={`w-full h-full object-cover rounded-t-full ${arch.position}`}
            />
          </motion.div>
          <div className={`h-1.5 mt-2 rounded-full ${arch.bar}`} aria-hidden="true" />
          <figcaption className="pt-2.5 text-[13px] sm:text-[17px] font-bold text-white">
            {arch.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

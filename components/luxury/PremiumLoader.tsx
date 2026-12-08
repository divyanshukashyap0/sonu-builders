import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import BrandLogo from '../BrandLogo';

interface PremiumLoaderProps {
  onComplete?: () => void;
}

const PremiumLoader: React.FC<PremiumLoaderProps> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onComplete) onComplete();
    }, 950);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[99999] bg-[#FAF8F5] flex flex-col items-center justify-center overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-5 px-6"
      >
        <BrandLogo variant="full" size="xl" />
        <div className="w-44 h-[1.5px] bg-stone-200 overflow-hidden rounded-full">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full bg-[#B08D42]"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PremiumLoader;

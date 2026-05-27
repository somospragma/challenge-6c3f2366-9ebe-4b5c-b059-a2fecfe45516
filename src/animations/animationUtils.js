import { useAnimation } from 'framer-motion';

const useAnimation = () => {
  const slideIn = {
    x: [-100, 0],
    transition: { duration: 0.5 }
  };
  const slideOut = {
    x: [0, -100],
    transition: { duration: 0.5 }
  };

  return {
    slideIn,
    slideOut
  };
};

export default useAnimation;
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAnimation } from '../animations/animationUtils';

const AnimatedComponent = () => {
  const [animate, setAnimate] = useState(false);
  const animation = useAnimation();

  return (
    <div>
      <button onClick={() => setAnimate(!animate)}>Animar</button>
      <motion.div
        style={{ width: '100px', height: '100px', backgroundColor: 'blue' }}
        animate={animate? animation.slideIn : animation.slideOut}
      />
    </div>
  );
};

export default AnimatedComponent;
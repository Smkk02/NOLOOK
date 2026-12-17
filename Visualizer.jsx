import { motion } from 'framer-motion';

const bars = Array.from({ length: 64 }, (_, i) => ({
  id: i,
  height: 12 + Math.abs(Math.sin(i * 0.47) * 55)
}));

export function Visualizer() {
  return (
    <div className="visualizer">
      {bars.map((bar) => (
        <motion.div
          key={bar.id}
          className="visualizer-bar"
          animate={{
            height: [
              `${bar.height * 0.25}px`,
              `${bar.height}px`,
              `${bar.height * 0.45}px`
            ],
            opacity: [0.35, 0.9, 0.5]
          }}
          transition={{
            duration: 0.8 + (bar.id % 7) * 0.17,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: bar.id * 0.012
          }}
        />
      ))}
    </div>
  );
}


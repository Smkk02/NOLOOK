import { motion } from 'framer-motion';
import { ArrowUpRight, Play, Disc3, Volume2 } from 'lucide-react';
import { Visualizer } from './Visualizer';

export function HomeScreen({ onPlay, onLibrary }) {
  return (
    <section className="home-screen">
      <header className="topbar">
        <div className="brand-small">NOLOOK<span>.</span></div>

        <div className="topbar-status">
          <span className="status-dot" />
          MUSIC EXPERIENCE
        </div>
      </header>

      <div className="home-content">
        <motion.div
          className="hero-label"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <span className="hero-line" />
          THE MUSIC GUESSING GAME
        </motion.div>

        <motion.div
          className="hero-title-wrap"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="hero-title">
            NO<span>LOOK</span><i>.</i>
          </h1>
          <div className="hero-shadow">NOLOOK</div>
        </motion.div>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Слушай внимательно.
          <br />
          Узнавай то, что другие не могут.
        </motion.p>

        <motion.div
          className="visualizer-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Visualizer />
          <div className="visualizer-caption">
            <span>NOLOOK EXPERIENCE</span>
            <span>01 / MUSIC</span>
          </div>
        </motion.div>

        <motion.div
          className="home-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <button className="primary-action" onClick={onPlay}>
            <span className="action-icon">
              <Play size={17} fill="currentColor" />
            </span>
            <span>Играть</span>
            <ArrowUpRight size={20} className="action-arrow" />
          </button>

          <button className="secondary-action" onClick={onLibrary}>
            <Disc3 size={19} />
            <span>Библиотека</span>
            <ArrowUpRight size={18} className="action-arrow" />
          </button>
        </motion.div>

        <div className="home-note">
          <Volume2 size={15} />
          <span>ФОНОВАЯ МУЗЫКА БУДЕТ ПОДКЛЮЧЕНА</span>
        </div>
      </div>

      <footer className="home-footer">
        <span>NOLOOK © 2026</span>
        <span>LISTEN. RECOGNIZE. WIN.</span>
      </footer>
    </section>
  );
}


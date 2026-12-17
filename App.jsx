import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HomeScreen } from './components/HomeScreen';
import { GameScreen } from './components/GameScreen';
import { LibraryScreen } from './components/LibraryScreen';

export default function App() {
  const [screen, setScreen] = useState('home');
  const [tracks, setTracks] = useState([]);
  const [gameMode, setGameMode] = useState('song');

  const navigate = (nextScreen) => {
    setScreen(nextScreen);
  };

  const addTrack = (track) => {
    setTracks((previous) => [...previous, track]);
  };

  const deleteTrack = (id) => {
    setTracks((previous) => previous.filter((track) => track.id !== id));
  };

  return (
    <main className="app-shell">
      <div className="ambient-glow" />

      <AnimatePresence mode="wait">
        {screen === 'home' && (
          <motion.div
            key="home"
            className="screen"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            <HomeScreen
              onPlay={() => navigate('game')}
              onLibrary={() => navigate('library')}
            />
          </motion.div>
        )}

        {screen === 'game' && (
          <motion.div
            key="game"
            className="screen"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            <GameScreen
              tracks={tracks}
              mode={gameMode}
              setMode={setGameMode}
              onBack={() => navigate('home')}
            />
          </motion.div>
        )}

        {screen === 'library' && (
          <motion.div
            key="library"
            className="screen"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            <LibraryScreen
              tracks={tracks}
              onAdd={addTrack}
              onDelete={deleteTrack}
              onBack={() => navigate('home')}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

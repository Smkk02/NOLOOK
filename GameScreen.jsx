import { ArrowLeft, Music2, Mic2, Headphones, LockKeyhole } from 'lucide-react';
import { motion } from 'framer-motion';
import { Visualizer } from './Visualizer';

export function GameScreen({ tracks, mode, setMode, onBack }) {
  const modes = [
    {
      id: 'song',
      title: 'Угадать песню',
      description: 'Узнай название композиции',
      icon: Music2
    },
    {
      id: 'artist',
      title: 'Угадать исполнителя',
      description: 'Определи, кто стоит за музыкой',
      icon: Mic2
    }
  ];

  return (
    <section className="inner-screen">
      <header className="inner-header">
        <button className="back-button" onClick={onBack}>
          <ArrowLeft size={19} />
          <span>Назад</span>
        </button>
        <div className="brand-small">NOLOOK<span>.</span></div>
        <div className="header-index">GAME / 01</div>
      </header>

      <div className="inner-content">
        <div className="section-eyebrow">
          <span className="status-dot" />
          GAME MODE
        </div>

        <h1 className="section-title">
          Проверь свой
          <br />
          <span>музыкальный слух.</span>
        </h1>

        <p className="section-description">
          Выбери режим. Услышь фрагмент. Докажи, что знаешь музыку.
        </p>

        <div className="mode-list">
          {modes.map((item, index) => {
            const Icon = item.icon;
            const active = mode === item.id;

            return (
              <motion.button
                key={item.id}
                className={`mode-card ${active ? 'mode-card-active' : ''}`}
                onClick={() => setMode(item.id)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="mode-icon">
                  <Icon size={22} />
                </div>

                <div className="mode-info">
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </div>

                <div className="mode-radio">
                  {active && <span />}
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="game-preview">
          <div className="preview-top">
            <div className="preview-icon">
              <Headphones size={18} />
            </div>
            <span>ПРЕДПРОСМОТР ИГРЫ</span>
            <span className="preview-time">00:15</span>
          </div>

          <Visualizer />

          <div className="preview-bottom">
            <span>Аудиофрагмент</span>
            <span>Название скрыто</span>
          </div>
        </div>

        <div className="game-status">
          <LockKeyhole size={15} />
          <span>
            {tracks.length
              ? `В библиотеке ${tracks.length} треков. Игровой движок ещё не подключён.`
              : 'Сначала добавь музыку в библиотеку.'}
          </span>
        </div>

        <button
          className="primary-action game-start-button"
          disabled
        >
          <span>Начать игру</span>
          <LockKeyhole size={17} />
        </button>
      </div>
    </section>
  );
}


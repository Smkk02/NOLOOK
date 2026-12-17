import { useRef } from 'react';
import {
  ArrowLeft,
  Plus,
  Music2,
  Trash2,
  Upload,
  Disc3
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function LibraryScreen({ tracks, onAdd, onDelete, onBack }) {
  const fileInput = useRef(null);

  const handleFiles = (event) => {
    const files = Array.from(event.target.files || []);

    files.forEach((file) => {
      if (!file.type.startsWith('audio/')) return;

      const name = file.name.replace(/\.[^/.]+$/, '');
      const parts = name.split(' - ');

      onAdd({
        id: `${Date.now()}-${Math.random()}`,
        title: parts.length > 1 ? parts[1].trim() : name,
        artist: parts.length > 1 ? parts[0].trim() : 'Не указан',
        file,
        url: URL.createObjectURL(file)
      });
    });

    event.target.value = '';
  };

  const removeTrack = (track) => {
    URL.revokeObjectURL(track.url);
    onDelete(track.id);
  };

  return (
    <section className="inner-screen">
      <header className="inner-header">
        <button className="back-button" onClick={onBack}>
          <ArrowLeft size={19} />
          <span>Назад</span>
        </button>
        <div className="brand-small">NOLOOK<span>.</span></div>
        <div className="header-index">LIBRARY / 02</div>
      </header>

      <div className="inner-content">
        <div className="section-eyebrow">
          <span className="status-dot" />
          YOUR MUSIC
        </div>

        <div className="library-heading">
          <div>
            <h1 className="section-title">
              Музыкальная
              <br />
              <span>библиотека.</span>
            </h1>
            <p className="section-description">
              Здесь начинается твоя коллекция.
            </p>
          </div>

          <div className="track-counter">
            <strong>{String(tracks.length).padStart(2, '0')}</strong>
            <span>ТРЕКОВ</span>
          </div>
        </div>

        <button
          className="upload-zone"
          onClick={() => fileInput.current?.click()}
        >
          <div className="upload-icon">
            <Upload size={23} />
          </div>

          <div className="upload-copy">
            <strong>Добавить музыку</strong>
            <span>Выбери один или несколько аудиофайлов</span>
          </div>

          <Plus size={22} className="upload-plus" />

          <input
            ref={fileInput}
            type="file"
            accept="audio/*"
            multiple
            hidden
            onChange={handleFiles}
          />
        </button>

        <div className="library-list-heading">
          <span>ТВОЯ КОЛЛЕКЦИЯ</span>
          <span>{tracks.length} TRACKS</span>
        </div>

        <AnimatePresence mode="popLayout">
          {tracks.length > 0 ? (
            <div className="track-list">
              {tracks.map((track, index) => (
                <motion.div
                  key={track.id}
                  className="track-row"
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                >
                  <div className="track-number">
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  <div className="track-art">
                    <Music2 size={20} />
                  </div>

                  <div className="track-info">
                    <strong>{track.title}</strong>
                    <span>{track.artist}</span>
                  </div>

                  <button
                    className="delete-track"
                    onClick={() => removeTrack(track)}
                    aria-label={`Удалить ${track.title}`}
                  >
                    <Trash2 size={17} />
                  </button>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              className="empty-library"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <Disc3 size={37} strokeWidth={1.2} />
              <strong>Здесь пока тихо.</strong>
              <span>Добавь первые треки в свою коллекцию.</span>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="library-notice">
          <Music2 size={15} />
          <span>
            Сейчас файлы хранятся только в текущей сессии браузера.
            Общую библиотеку подключим через Supabase.
          </span>
        </div>
      </div>
    </section>
  );
}



import { useState } from 'react';
import './App.scss';

const TELEGRAM_LINK = 'https://t.me/stepcross_ua';

const benefits = [
  {
    icon: '👟',
    text: 'Стильні кросівки на будь-який смак',
  },
  {
    icon: '💳',
    text: 'Оплата при отриманні',
  },
  {
    icon: '⭐',
    text: '500+ реальних відгуків',
  },
  {
    icon: '🚚',
    text: 'Доставка 1–3 дні по Україні',
  },
];

export const App = () => {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(TELEGRAM_LINK);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="landing">
      {/* Animated background */}
      <div className="background">
        <div className="background__glow background__glow--one" />
        <div className="background__glow background__glow--two" />
        <div className="background__glow background__glow--three" />

        <div className="background__grid" />

        <span className="background__sneaker background__sneaker--one">
          👟
        </span>
        <span className="background__sneaker background__sneaker--two">
          👟
        </span>
        <span className="background__sneaker background__sneaker--three">
          👟
        </span>

        <div className="background__particles">
          {Array.from({ length: 20 }, (_, index) => (
            <span
              className="background__particle"
              key={index}
              style={{
                '--position': `${(index * 37) % 100}%`,
                '--delay': `${(index % 7) * -1.5}s`,
                '--duration': `${8 + (index % 6)}s`,
              } as React.CSSProperties}
            />
          ))}
        </div>
      </div>

      {/* Main content */}
      <section className="content">
        <div className="content__logo">
          <img src="/logo.jpg" alt="STEP SHOP" />
        </div>

        <h1 className="content__title">
          STEP SHOP
        </h1>

        <p className="content__subtitle">
          Telegram-канал ·<strong>200+</strong> підписників
        </p>

        <div className="benefits">
          {benefits.map((benefit) => (
            <div className="benefits__item" key={benefit.text}>
              <span className="benefits__icon">
                {benefit.icon}
              </span>

              <span className="benefits__text">
                {benefit.text}
              </span>
            </div>
          ))}
        </div>

        <a
          href={TELEGRAM_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="telegram-button"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M21.8 3.2 18.5 20c-.25 1.18-.93 1.47-1.88.92l-5.2-3.83-2.5 2.4c-.28.28-.52.52-1.07.52l.37-5.3 9.65-8.72c.42-.37-.1-.58-.65-.21L5.3 13.25.2 11.65c-1.1-.34-1.12-1.1.23-1.62L20.4 2.35c.92-.34 1.73.22 1.4.85Z" />
          </svg>

          <span>Відкрити канал у Telegram</span>
        </a>

        <button
          className={`copy-button ${copied ? 'copy-button--success' : ''}`}
          onClick={copyLink}
          type="button"
        >
          {copied ? 'Посилання скопійовано ✓' : 'Скопіювати посилання'}
        </button>

        <p className="content__hint">
          Канал відкриється в застосунку Telegram
        </p>

        <footer className="content__footer">
          STEP SHOP
        </footer>
      </section>
    </main>
  );
};

export default App;

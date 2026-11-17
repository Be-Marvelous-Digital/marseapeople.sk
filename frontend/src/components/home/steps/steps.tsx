import { STEPS } from '@/content/home';
import './steps.less';

export const Steps = () => (
  <section className="steps" aria-labelledby="steps-title">
    <div className="steps__inner">
      <h2 id="steps-title" className="steps__title" data-reveal="0">
        Od dopytu do vody za tri kroky.
      </h2>
      <ol className="steps__list">
        {STEPS.map((step, index) => (
          <li key={step.number} className="steps__item" data-reveal={String(index * 90)}>
            <div className="steps__number">{step.number}</div>
            <h3 className="steps__name">{step.title}</h3>
            <p className="steps__text">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';


const slides = [
  { title: 'Small gifts.', accent: 'Big love.', copy: 'Thoughtful baby-care sets for first visits, baby showers, and everyday moments.', image: 'gifting-hero.webp', button: 'Explore gift sets', to: '/shop?category=Gift%20Sets', label: 'The gifting collection' },
  { title: 'Ready for', accent: 'every change.', copy: 'Find soft-fit diapers and wipes for home and on the go.', image: 'baby-diapers.jpg', label: 'Changing essentials', button: 'Shop diapers', to: '/shop?category=Diapers' },
  { title: 'A little', accent: 'bath-time joy.', copy: 'Bring together baby wash, bubble bath and lotion.', image: 'baby-wash.jpg', label: 'Baby bath', button: 'Shop baby bath', to: '/shop?category=Baby%20Bath' },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const touchStart = useRef(null);
  const slide = slides[index];

  useEffect(() => {
    if (!playing || hovering || focused) return;
    const timer = window.setInterval(() => setIndex(current => (current + 1) % slides.length), 8500);
    return () => window.clearInterval(timer);
  }, [playing, hovering, focused]);

  function select(next) {
    setPlaying(false);
    setIndex((next + slides.length) % slides.length);
  }

  return (
    <section aria-label="Baby care highlights" aria-roledescription="carousel" className="hero-shell"
      onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}
      onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      <div className="hero-panel" data-featured={index === 0}
        onTouchStart={event => { touchStart.current = event.touches[0].clientX; }}
        onTouchCancel={() => { touchStart.current = null; }}
        onTouchEnd={event => {
          if (touchStart.current === null) return;
          const distance = event.changedTouches[0].clientX - touchStart.current;
          touchStart.current = null;
          if (Math.abs(distance) > 50) select(index + (distance < 0 ? 1 : -1));
        }}>
        <div className="hero-content">
          <div key={slide.title} className="carousel-slide hero-copy">
            <p className="eyebrow"><Sparkles size={16} aria-hidden="true" /> {slide.label}</p>
            <h1>{slide.title}<br /><em>{slide.accent}</em></h1>
            <p className="max-w-sm text-base leading-relaxed text-white/90 sm:text-lg">{slide.copy}</p>
            <div className="flex flex-wrap gap-3">
              <Link className="btn" to={slide.to}>{slide.button}</Link>
              <Link className="outline-btn" to="/shop">Shop all</Link>
            </div>
          </div>
          <div className="hero-controls" aria-label="Carousel controls">
            <button className="icon-button" type="button" aria-label="Previous banner" onClick={() => select(index - 1)}><ChevronLeft size={18} /></button>
            {slides.map((item, position) => (
              <button key={item.title} className="hero-dot" type="button" aria-label={item.title + ' ' + item.accent} aria-current={position === index ? 'true' : undefined} onClick={() => select(position)}><span /></button>
            ))}
            <button className="icon-button" type="button" aria-label="Next banner" onClick={() => select(index + 1)}><ChevronRight size={18} /></button>
            <button className="icon-button" type="button" aria-label={playing ? 'Pause banners' : 'Play banners'} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={15} /> : <Play size={15} />}</button>
          </div>
        </div>
        <div className="hero-image">
          <img key={slide.image} src={'/images/' + slide.image} alt="" fetchPriority={index === 0 ? 'high' : 'auto'} />
        </div>
      </div>
    </section>
  );
}


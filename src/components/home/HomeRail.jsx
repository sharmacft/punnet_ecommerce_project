import { useId } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { A11y, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide, useSwiper } from 'swiper/react';

export default function HomeRail({ title, items, renderItem, variant = 'standard', action }) {
  const headingId = useId();
  const compact = variant === 'compact';

  return (
    <section className="section section-motion" aria-labelledby={headingId}>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <h2 id={headingId} className="text-4xl md:text-5xl">{title}</h2>
        {action}
      </div>
      <Swiper
        className="home-rail"
        modules={[A11y, Pagination]}
        slidesPerView={compact ? 2.15 : 1.25}
        spaceBetween={14}
        speed={window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 380}
        pagination={{ clickable: true }}
        breakpoints={{
          520: { slidesPerView: compact ? 2.75 : 2 },
          768: { slidesPerView: compact ? 4 : 3, spaceBetween: 18 },
          1024: { slidesPerView: compact ? 4.5 : 3, spaceBetween: 20 },
        }}
      >
        {items.map(item => (
          <SwiperSlide key={item.id ?? item.title ?? item}>{renderItem(item)}</SwiperSlide>
        ))}
        <RailControls slot="container-end" />
      </Swiper>
    </section>
  );
}


function RailControls() {
  const swiper = useSwiper();
  return (
    <div className="relative z-10 mt-4 flex w-fit gap-1">
      <button type="button" className="icon-button border border-plum/20" aria-label="Previous items" onClick={() => swiper.slidePrev()}><ChevronLeft size={20} /></button>
      <button type="button" className="icon-button border border-plum/20" aria-label="Next items" onClick={() => swiper.slideNext()}><ChevronRight size={20} /></button>
    </div>
  );
}

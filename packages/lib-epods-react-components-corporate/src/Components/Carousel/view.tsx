import React from 'react';
import { Carousel as PrimeCarousel } from 'primereact/carousel';
import { CarouselStandardProps, CAROUSEL_TYPE, CLASS_LIST } from './types';
import meta from '../../meta-data.json';

export const View = React.forwardRef((props: CarouselStandardProps, ref: React.Ref<HTMLDivElement>) => {
  const {
    className,
    showNavigators = true,
    showIndicators = true,
    type = CAROUSEL_TYPE.DEFAULT,
    onPageChange,
    circular,
    page,
    ...rest
  } = props;

  const classNames = [CLASS_LIST.BASE, type === CAROUSEL_TYPE.INVERTED && CLASS_LIST.INVERTED]
    .filter(Boolean)
    .join(' ');

  const carouselProps = {
    ...rest,
    ...(page === undefined ? {} : { page }),
    showNavigators: showNavigators,
    showIndicators: showIndicators,
    onPageChange,
    circular,
    className: classNames,
  };

  return (
    <div
      data-testid="epo-carousel"
      data-epo={`epo-carousel-${meta.version}`}
      {...{ part: `epo-carousel-${meta.version}` }}
      ref={ref}
    >
      <div className={`carousel ${className ?? ''}`}>
        <PrimeCarousel {...carouselProps} />
      </div>
    </div>
  );
});

View.displayName = 'Carousel';

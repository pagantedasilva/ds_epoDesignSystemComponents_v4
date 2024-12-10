import React from 'react';
import { Carousel } from 'primereact/carousel';
import { PrimeCarouselStandardProps } from './types';
import meta from '../../meta-data.json';

export const PrimeCarousel = React.forwardRef((props: PrimeCarouselStandardProps, ref: React.Ref<HTMLDivElement>) => {
  const { className, disablePaddingX, ...rest } = props;

  return (
    <div
      data-testid="epo-primecarousel"
      data-epo={`epo-carousel-${meta.version}`}
      {...{ part: `epo-carousel-${meta.version}` }}
      ref={ref}
    >
      <div className={`prime-carousel ${disablePaddingX ? 'px-0' : ''} ${className || ''}`}>
        <Carousel {...rest} className={`epo-carousel`} />
      </div>
    </div>
  );
});

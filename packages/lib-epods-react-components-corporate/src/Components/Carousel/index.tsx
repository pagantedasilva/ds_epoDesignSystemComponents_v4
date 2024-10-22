import React from 'react';
import { Carousel } from 'primereact/carousel';
import { PrimeCarouselStandardProps } from './types';
import * as meta from '../../meta-data.json';

export const PrimeCarousel = React.forwardRef((props: PrimeCarouselStandardProps) => {
  const { className, disablePaddingX } = props;

  return (
    <div
      data-testid="epo-primecarousel"
      data-epo={`epo-carousel-${meta.version}`}
      {...{ part: `epo-carousel-${meta.version}` }}
    >
      <div className={`${className && className} prime-carousel ${disablePaddingX ? 'px-0' : ''}`}>
        <Carousel {...props} className={`epo-carousel`} />
      </div>
    </div>
  );
});

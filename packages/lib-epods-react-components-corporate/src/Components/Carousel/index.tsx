import React from 'react';
import { Carousel } from 'primereact/carousel';
import { PrimeCarouselStandardProps } from './types';
import * as meta from '../../meta-data.json';

export const PrimeCarousel = React.forwardRef((props: PrimeCarouselStandardProps) => {
  const { className, disablePaddingX, showNavigators, phantom, onPageChange, circular, page, ...rest } = props;

  return (
    <div
      data-testid="epo-primecarousel"
      data-epo={`epo-carousel-${meta.version}`}
      {...{ part: `epo-carousel-${meta.version}` }}
    >
      <div className={`${className && className} prime-carousel ${disablePaddingX ? 'px-0' : ''} border`}>
        <Carousel
          {...rest}
          circular={circular}
          page={page}
          className={`epo-carousel ${showNavigators ? '' : 'hide-indicators'} ${phantom ? '' : 'phantom-carousel'}`}
          onPageChange={onPageChange}
        />
      </div>
    </div>
  );
});

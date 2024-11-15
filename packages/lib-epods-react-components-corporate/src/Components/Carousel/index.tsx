import React, { ForwardedRef } from 'react';
import { Carousel } from 'primereact/carousel';
import { PrimeCarouselStandardProps } from './types';
import meta from '../../meta-data.json';

export const PrimeCarousel = React.forwardRef(
  (props: PrimeCarouselStandardProps, ref: ForwardedRef<HTMLDivElement>) => {
    const { className, disablePaddingX, showNavigators, phantom, onPageChange, circular, page, ...rest } = props;

    return (
      <div
        data-testid="epo-primecarousel"
        data-epo={`epo-carousel-${meta.version}`}
        {...{ part: `epo-carousel-${meta.version}` }}
        ref={ref}
      >
        <div className={`${className || ''} prime-carousel ${disablePaddingX ? 'px-0' : ''}`}>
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
  }
);

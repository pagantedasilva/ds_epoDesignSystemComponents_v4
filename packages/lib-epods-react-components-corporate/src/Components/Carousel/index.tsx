import React from 'react';
import { Carousel } from 'primereact/carousel';
import { PrimeCarouselStandardProps } from './types';

export const PrimeCarousel = React.forwardRef(
    (props: PrimeCarouselStandardProps) => {
        const { className } = props;
    
        return (
        <div className=" prime-carousel" data-testid="epo-primecarousel">
            <Carousel {...props} className={`epo-carousel ${className}`} />
            </div>
        )
    });

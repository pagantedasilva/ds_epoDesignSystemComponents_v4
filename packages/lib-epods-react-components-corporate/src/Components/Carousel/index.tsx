import React from 'react';
import { Carousel } from 'primereact/carousel';
import { PrimeCarouselStandardProps } from './types';

interface ExtendedCarouselProps extends PrimeCarouselStandardProps {
    // Add the new prop
    disablePaddingX?: boolean;
}

export const PrimeCarousel = React.forwardRef(
    (props: ExtendedCarouselProps) => {
        const { className, disablePaddingX } = props;

        return (
            <div className={`prime-carousel ${disablePaddingX ? 'no-padding-x' : ''}`} data-testid="epo-primecarousel">
                <Carousel {...props} className={`epo-carousel ${className}`} />
            </div>
        )
    });

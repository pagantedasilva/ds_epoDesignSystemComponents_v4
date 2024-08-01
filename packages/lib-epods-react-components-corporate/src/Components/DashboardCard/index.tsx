import { useStyletron } from '@epo/epods-react-components/src/Themes';
import { Carousel } from 'primereact/carousel';
import 'primereact/carousel/carousel.min.css';
import React, { ForwardedRef, useRef } from 'react';
import { DashboardCardStandardProps } from './types';

export const DashboardCardCarousel = React.forwardRef(
  (props: DashboardCardStandardProps, ref: ForwardedRef<HTMLElement>) => {
    const { children, className, overrides, infiniteLoop = true, ...rest } = props;
    const [css] = useStyletron();

    const carouselRef = useRef(null);
    const cards = React.Children.toArray(children);

    return (
      <div className={`${className || ''} ${css({ ...overrides?.style })} dashboard-card-carousel`} {...rest} ref={ref}>
        <Carousel
          ref={carouselRef}
          value={cards}
          itemTemplate={(card) => {
            return card;
          }}
          numVisible={1}
          numScroll={1}
          page={1}
          circular={infiniteLoop}
        />
      </div>
    );
  }
);

import React, { useState, useEffect, useRef } from 'react';
import { Carousel } from '../Carousel/view';
import { CarouselNavigator } from './CarouselNavigator';
import { useStyletron } from '@epo/epods-react-components';
import { primeCarouselStyles, carouselNavigatorStyles } from './styles';
import { Button } from '../Button';
import meta from '../../meta-data.json';

export interface CarouselHeroProps {
  items: any[];
  autoplayInterval?: number;
  circular?: boolean;
  responsiveOptions?: any;
  showIndicators?: boolean;
  showNavigators?: boolean;
}

export const CarouselHero: React.FC<CarouselHeroProps> = ({
  items = [],
  autoplayInterval = 2000,
  circular = true,
  showNavigators = false,
  showIndicators = false,
}) => {
  const [activePage, setActivePage] = useState(0);
  const [pauseActive, setPauseActive] = useState(false);
  const totalPages = items?.length || 0;

  const onPauseClick = () => {
    setPauseActive((prev) => !prev);
  };

  const [css] = useStyletron();

  const intervalRef = useRef<number | null>(null);

  const handleNavigatorClick = (newPage: number) => {
    setActivePage(newPage);
    setPauseActive(true);
  };

  if (activePage > items.length - 1) {
    setActivePage(0);
  }
  if (activePage < 0) {
    setActivePage(items.length - 1);
  }

  useEffect(() => {
    if (autoplayInterval && circular && !pauseActive) {
      intervalRef.current = window.setInterval(() => {
        setActivePage((prevPage) => (prevPage + 1) % totalPages);
      }, autoplayInterval);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [autoplayInterval, circular, totalPages, pauseActive]);

  if (totalPages === 0) {
    return <div>No items to display</div>;
  }

  return (
    <div
      data-testid="epo-controlled-carousel"
      data-epo={`epo-controlled-carousel-${meta.version}`}
      {...{ part: `epo-carousel-${meta.version}` }}
    >
      <div className={`position-relative ${css(primeCarouselStyles)}`}>
        <Button
          theme="inverted"
          shape="circular"
          onlyIcon
          size="large"
          style={{ position: 'absolute', top: '40%', left: '10px', zIndex: '2' }}
          onClick={() => setActivePage((activePage - 1) % items.length)}
          iconBefore="navigate_before"
        ></Button>
        <Button
          theme="inverted"
          shape="circular"
          onlyIcon
          size="large"
          style={{ position: 'absolute', top: '40%', right: '10px', zIndex: '2' }}
          onClick={() => setActivePage((activePage + 1) % items.length)}
          iconBefore="navigate_next"
        ></Button>
        <Carousel
          value={items}
          page={activePage}
          itemTemplate={(item) => <div>{item.src()}</div>}
          overrides={{ style: { maxWidth: '100%' } }}
          disablePaddingX={true}
          showNavigators={showNavigators}
          showIndicators={showIndicators}
          circular={true}
        />

        <div className={`position-absolute ${css(carouselNavigatorStyles)}`}>
          <CarouselNavigator
            labelTabs={items.map((item, index) => ({ id: index, content: `${item.label}` }))}
            infiniteLoop={circular}
            activePage={activePage}
            onTabClick={(index) => {
              handleNavigatorClick(index);
            }}
            pauseActive={pauseActive}
            togglePause={onPauseClick}
          />
        </div>
      </div>
    </div>
  );
};

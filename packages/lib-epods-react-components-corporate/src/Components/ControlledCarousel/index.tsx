import React, { useState, useEffect, useRef } from 'react';
import { PrimeCarousel } from '../Carousel';
import { CarouselNavigator } from '../CarouselNavigator';
import { useStyletron } from '@epo/epods-react-components';
import { controlledCarouselStyles, primeCarouselStyles, carouselNavigatorStyles } from './styles';
import { usePrevious } from '@epo/epods-react-components/lib/Components/Treeview/TreeView/utils';
import { Button } from '../Button';

export interface ControlledCarouselProps {
  items: any[];
  autoplayInterval?: number;
  circular?: boolean;
  responsiveOptions?: any;
  showNavigators?: boolean;
  phantom?: boolean;
}

export const ControlledCarousel: React.FC<ControlledCarouselProps> = ({
  items = [],
  autoplayInterval = 2000,
  circular = true,
  showNavigators = false,
  phantom = false,
}) => {
  const [activePage, setActivePage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prevActivePage = usePrevious(activePage);
  const totalPages = items?.length || 0;
  const [css] = useStyletron();

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const togglePause = (value) => {
    setIsPaused((prev) => !prev);
  };

  const handlePageChange = (newPage: number) => {
    setActivePage(newPage);
  };

  const onPageChange = (event: any) => {
    if (prevActivePage === 0 && activePage === event.page && isPaused) {
      handlePageChange(items.length - 1);
    } else {
      handlePageChange(event.page);
    }
    console.log('event', event);
  };

  if (activePage > items.length - 1) {
    setActivePage(0);
  }
  if (activePage < 0) {
    setActivePage(items.length - 1);
  }

  const handleUserInteraction = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    if (autoplayInterval && circular) {
      intervalRef.current = setInterval(() => {
        setActivePage((prevPage) => (prevPage + 1) % totalPages);
      }, autoplayInterval);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [autoplayInterval, circular, totalPages]);

  if (totalPages === 0) {
    return <div>No items to display</div>;
  }

  return (
    <div
      className={`controlled-carousel ${css(controlledCarouselStyles(showNavigators))}`}
      data-epo="epo-controlled-carousel"
    >
      <div className={`position-relative ${css(primeCarouselStyles)}`}>
        <Button
          theme="inverted"
          shape="pill"
          onlyIcon
          size="large"
          style={{ position: 'absolute', top: '40%', left: '10px', zIndex: '2' }}
          onClick={() => setActivePage((activePage - 1) % items.length)}
          iconBefore="navigate_before"
        ></Button>
        <Button
          theme="inverted"
          shape="pill"
          onlyIcon
          size="large"
          style={{ position: 'absolute', top: '40%', right: '10px', zIndex: '2' }}
          onClick={() => setActivePage((activePage + 1) % items.length)}
          iconBefore="navigate_next"
        ></Button>
        <PrimeCarousel
          value={items}
          page={activePage}
          itemTemplate={(item) => <div>{item.src()}</div>}
          overrides={{ style: { maxWidth: '100%' } }}
          disablePaddingX={true}
          showNavigators={showNavigators}
          phantom={phantom}
          circular={true}
        />

        <div className={`position-absolute ${css(carouselNavigatorStyles)}`}>
          <CarouselNavigator
            labelTabs={items.map((item, index) => ({ id: index, content: `${item.label}` }))}
            infiniteLoop={circular}
            activeTab={activePage}
            onTabClick={(index) => {
              handleUserInteraction();
              handlePageChange(index);
            }}
            mediaQuery={false}
            togglePause={togglePause}
          />
        </div>
      </div>
    </div>
  );
};

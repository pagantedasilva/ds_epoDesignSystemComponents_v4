import React, { useEffect, useRef, useState } from 'react';
import { CarouselNavigatorStandardProps } from './types';
import * as meta from '../../meta-data.json';
import { useStyletron } from '@epo/epods-react-components';
import {
  circleStyles,
  carouselNavigatorStyles,
  labelStyles,
  labelContentStyles,
  pauseButtonContainerStyles,
  pauseButtonCircleStyles,
  circleTextStyles,
  labelTextStyles,
  labelWrapper,
  circlePauseButtonTextStyles,
} from './styles';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

export const CarouselNavigator = React.forwardRef((props: CarouselNavigatorStandardProps) => {
  const { labelTabs, onTabClick, infiniteLoop, mediaQuery, activeTab, togglePause } = props;
  const [selectedTab, setSelectedTab] = useState(activeTab);
  const [pauseActive, setPauseActive] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | number | null>(null);

  const onPauseClick = () => {
    setPauseActive((prev) => !prev);
    togglePause();
  };

  const [css] = useStyletron();

  useEffect(() => {
    setSelectedTab(activeTab);
  }, [activeTab]);

  useEffect(() => {
    if (infiniteLoop && !pauseActive) {
      intervalRef.current = setInterval(() => {
        setSelectedTab((prevTab) => {
          const nextTab = (prevTab + 1) % labelTabs.length;
          if (onTabClick) {
            onTabClick(nextTab);
          }
          return nextTab;
        });
      }, 2000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current as number);
      }
    };
  }, [infiniteLoop, pauseActive, labelTabs.length, onTabClick]);

  return (
    <div
      data-testid="epo-carousel-navigator"
      data-epo={`epo-carousel-navigator-${meta.version}`}
      {...{ part: `epo-carousel-navigator-${meta.version}` }}
    >
      <div className={`carousel-navigator d-flex justify-content-center ${css(carouselNavigatorStyles)}`}>
        {labelTabs.map((label, index) => (
          <div
            key={label.id || index}
            className={`d-flex justify-content-start flex-grow-1  ${css(labelWrapper(activeTab === index))}`}
          >
            <button
              onClick={() => {
                if (onTabClick) {
                  onTabClick(index);
                }
                setSelectedTab(index);
              }}
              className={`w-100 d-flex justify-content-start align-items-center ${css(labelStyles(index === selectedTab, index, labelTabs.length, mediaQuery))}`}
            >
              <div className={`${css(circleStyles(index === selectedTab, mediaQuery))}`}>
                <span className={css(circleTextStyles)}>{index + 1}</span>
              </div>
              <div className={`label-content text-left  ${css(labelContentStyles)}`}>
                <span className={css(labelTextStyles)}>{label.content}</span>
              </div>
            </button>
          </div>
        ))}
        <button
          onClick={() => onPauseClick()}
          className={`d-flex justify-content-center align-items-center ${css(pauseButtonContainerStyles)}`}
        >
          <div className={`${css(pauseButtonCircleStyles(pauseActive))}`}>
            <span className={css(circlePauseButtonTextStyles(pauseActive))}>
              <MIcon icon="pause" size="12px" style={{ paddingTop: '1px' }} />
            </span>
          </div>
        </button>
      </div>
    </div>
  );
});

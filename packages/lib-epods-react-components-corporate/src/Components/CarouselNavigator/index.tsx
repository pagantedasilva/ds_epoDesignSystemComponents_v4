import { useStyletron } from '@epo/epods-react-components';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import React, { ForwardedRef } from 'react';
import meta from '../../meta-data.json';
import {
  carouselNavigatorStyles,
  circlePauseButtonTextStyles,
  circleStyles,
  circleTextStyles,
  labelContentStyles,
  labelStyles,
  labelTextStyles,
  labelWrapper,
  pauseButtonCircleStyles,
  pauseButtonContainerStyles,
} from './styles';
import { CarouselNavigatorStandardProps } from './types';

export const CarouselNavigator = React.forwardRef(
  (props: CarouselNavigatorStandardProps, ref: ForwardedRef<HTMLDivElement>) => {
    const { labelTabs, onTabClick, activePage, togglePause, pauseActive } = props;

    const [css] = useStyletron();

    return (
      <div
        data-testid="epo-carousel-navigator"
        data-epo={`epo-carousel-navigator-${meta.version}`}
        {...{ part: `epo-carousel-navigator-${meta.version}` }}
        ref={ref}
      >
        <div className={`carousel-navigator d-flex justify-content-center ${css(carouselNavigatorStyles)}`}>
          {labelTabs.map((label, index) => (
            <div
              key={label.id || index}
              className={`d-flex justify-content-start flex-grow-1  ${css(labelWrapper(activePage === index))}`}
            >
              <button
                onClick={() => {
                  onTabClick?.(index);
                }}
                className={`w-100 d-flex align-items-center ${css(labelStyles(index === activePage, index))}`}
              >
                <div className={`${css(circleStyles(index === activePage))}`}>
                  <span className={css(circleTextStyles)}>{index + 1}</span>
                </div>
                <div className={`label-content text-left  ${css(labelContentStyles)}`}>
                  <span className={css(labelTextStyles)}>{label.content}</span>
                </div>
              </button>
            </div>
          ))}
          <button
            onClick={() => togglePause?.()}
            className={`d-flex justify-content-center align-items-center ${css(pauseButtonContainerStyles)}`}
          >
            <div
              className={`d-flex justify-content-center align-items-center ${css(pauseButtonCircleStyles(pauseActive))}`}
            >
              <MIcon
                icon="pause"
                size="16px"
                color={pauseActive ? 'var(--epods--color-text-button)' : 'var(--epods--color-signal-info-icon)'}
              />
            </div>
          </button>
        </div>
      </div>
    );
  }
);

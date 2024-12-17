import React from 'react';
import meta from '../../meta-data.json';
import { useStyletron } from '../../Themes';
import { BannerProps } from './types';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import {
    leftContentStyles,
    leftSectionStyles,
    wrapperStyles,
  } from './styles';

export const Banner = (props: BannerProps) => {
  const { overrides, imageUrl, aspectRatio, captionAction, captionDescription, captionTitle } = props;
  const parsedAspectRatio = typeof aspectRatio === 'string' ? parseFloat(aspectRatio) : aspectRatio;
  const aspectRatioPercentage = parsedAspectRatio ? (1 / parsedAspectRatio) * 100 : 0;
    const [css] = useStyletron();

  return (
    <div
      data-testid="epo-banner"
      data-epo={`epo-banner${meta.version}`}
      {...{ part: `epo-banner-${meta.version}` }}
      className={`position-relative w-100 ${css(wrapperStyles)}`}
      style={{
        paddingTop: `${aspectRatioPercentage}%`,
        backgroundImage: `url(${imageUrl})`,
        aspectRatio: aspectRatio,
        ...overrides?.style,
      }}
    >
      <div
        className={`d-flex position-absolute`}
        style={{
          bottom: '10px',
          left: '10px',
          backgroundColor: '#fff',
          width: 'calc(100% - 20px)',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
          padding: '10px',
        }}
      >
        <div className="m-auto">
          <h5>{captionTitle}</h5>
          <p>{captionDescription}</p>
        </div>
        <div
          className="d-flex justify-content-center align-items-center"
          /* className={ `${css(itemListArrowStyles(disableResponsiveness))}` } */ style={{
            marginRight: '10px',
          }}
        >
          <MIcon icon={'navigate_next'} size="24px" />
        </div>
      </div>
    </div>
  );
};

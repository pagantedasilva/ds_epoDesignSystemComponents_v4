import React from 'react';
import meta from '../../meta-data.json';
import { BannerProps } from './types';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

export const Banner = (props: BannerProps) => {
  const { overrides, imageUrl, aspectRatio, captionAction, captionDescription, captionTitle } = props;
  const aspectRatioPercentage = aspectRatio ? (1 / aspectRatio) * 100 : 0;

  return (
    <div
      data-testid="epo-banner"
      data-epo={`epo-banner${meta.version}`}
      {...{ part: `epo-banner-${meta.version}` }}
      style={{
        position: 'relative',
        width: '100%',
/*         height: '300px', */
        paddingTop: `${aspectRatioPercentage}%`, 
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        aspectRatio: aspectRatio,
        ...overrides?.style,
      }}
    >
      <div
        className=""
        style={{
          position: 'absolute',
          bottom: '10px',
          left: '10px',
          backgroundColor: '#fff',
          width: 'calc(100% - 20px)',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
          padding: '5px',
        }}
      >
        <h5>{captionTitle}</h5>
        <p>{captionDescription}</p>
        <div /* className={ `${css(itemListArrowStyles(disableResponsiveness))}` } */ style={{ marginLeft: '50px' }}>
          <MIcon icon={'navigate_next'} size="16px" />
        </div>
      </div>
    </div>
  );
};

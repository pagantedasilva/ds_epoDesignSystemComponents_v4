import React from 'react';
import meta from '../../meta-data.json';
import { useStyletron } from '../../Themes';
import { BannerProps } from './types';
import { wrapperStyles, itemStyles } from './styles';
import { ListItem } from '../ListItem';

export const Banner = (props: BannerProps) => {
  const { captionAction, imageUrl, aspectRatio, captionTitle, captionDescription } = props;
  const parsedAspectRatio = typeof aspectRatio === 'string' ? parseFloat(aspectRatio) : aspectRatio;
  const aspectRatioPercentage = parsedAspectRatio ? (1 / parsedAspectRatio) * 100 : 0;
  const [css] = useStyletron();

  return (
    <div
      data-testid="epo-banner"
      data-epo={`epo-banner${meta.version}`}
      {...{ part: `epo-banner-${meta.version}` }}
      className={`position-relative w-100 ${css(wrapperStyles(imageUrl, aspectRatioPercentage, aspectRatio))}`}
    >
      <div className={`d-flex position-absolute rounded ${css(itemStyles(aspectRatioPercentage))}`}>
        <ListItem
          title={captionTitle}
          description={captionDescription}
          floatingActions
          onKeyDown={(e) => {
                  captionAction()
                }}
          className={`epo-banner-list border-0 m-0 ${css({
            cursor: 'pointer',
          })}`}
        />
      </div>
    </div>
  );
};

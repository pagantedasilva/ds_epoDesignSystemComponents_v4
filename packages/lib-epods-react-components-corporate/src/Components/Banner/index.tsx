import React from 'react';
import meta from '../../meta-data.json';
import { useStyletron } from '../../Themes';
import { BannerProps } from './types';
import { wrapperStyles, itemStyles } from './styles';
import { ListItem } from '../ListItem';

export const Banner = (props: BannerProps) => {
  const { captionAction, item } = props;
  const parsedAspectRatio = typeof item.aspectRatio === 'string' ? parseFloat(item.aspectRatio) : item.aspectRatio;
  const aspectRatioPercentage = parsedAspectRatio ? (1 / parsedAspectRatio) * 100 : 0;
  const [css] = useStyletron();

  return (
    <div
      data-testid="epo-banner"
      data-epo={`epo-banner${meta.version}`}
      {...{ part: `epo-banner-${meta.version}` }}
      className={`position-relative w-100 ${css(wrapperStyles(item.imageUrl, aspectRatioPercentage, item.aspectRatio))}`}
    >
      <div className={`d-flex position-absolute rounded ${css(itemStyles(aspectRatioPercentage))}`}>
        <ListItem
          title={item.title}
          description={item.description}
          floatingActions
          /* onKeyDown={(e) => {
                  handleKeyDown(e, index, items.length);
                }} */
          className={`epo-banner-list border-0 m-0 ${css({
            cursor: 'pointer',
          })}`}
        />
      </div>
    </div>
  );
};

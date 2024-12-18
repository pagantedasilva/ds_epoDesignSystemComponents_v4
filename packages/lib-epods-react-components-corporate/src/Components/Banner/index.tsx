import React from 'react';
import { useStyletron } from '../../Themes';
import { BannerProps } from './types';
import { wrapperStyles, itemStyles } from './styles';
import { ListItem } from '../ListItem';

export const Banner = (props: BannerProps) => {
  const { className, captionAction, imageUrl, aspectRatio, captionTitle, captionDescription } = props;
  const parsedAspectRatio = typeof aspectRatio === 'string' ? parseFloat(aspectRatio) : aspectRatio;
  const aspectRatioPercentage = parsedAspectRatio ? (1 / parsedAspectRatio) * 100 : 0;
  const [css] = useStyletron();

  return (
    <div
      className={`${className || ''} position-relative w-100 ${css(wrapperStyles(imageUrl, aspectRatioPercentage, aspectRatio))}`}
    >
      <div className={`d-flex position-absolute rounded ${css(itemStyles(aspectRatioPercentage))}`}>
        <ListItem
          title={captionTitle}
          description={captionDescription}
          floatingActions
          onClick={() => captionAction?.()}
          overrides={{
            title: { style: { color: 'var(--epods--color-corporate-cool-grey-15) !important' } },
            chevron: { size: '24px' },
          }}
          className={`border-0 m-0 ${css({
            cursor: 'pointer',
          })}`}
        />
      </div>
    </div>
  );
};

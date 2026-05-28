import { borderRadius } from '@epo/epods-react-components/lib/Utilities/utils/Theming';
import React from 'react';
import { useStyletron } from 'styletron-react';
import meta from '../../meta-data.json';
import { SocialMediaIcons } from '../SocialMediaIcons';
import { labelVariantsStyles } from './styles';
import { CategoryLabelProps, mediaIconMap } from './types';

export const CategoryLabel = React.forwardRef<HTMLSpanElement, CategoryLabelProps>((props, ref) => {
  const { type = 'regular', platform, children, className, position = 'left', ...rest } = props;

  const [css] = useStyletron();

  const dataProps = {
    'data-epo': `epo-categorylabel-${meta.version}`,
    part: `epo-categorylabel-${meta.version}`,
  };

  const renderLabel = () => {
    if (type === 'social-media' && platform) {
      return (
        <div
          className={css({
            height: 'inherit',
            overflow: 'hidden',
            ...borderRadius('var(--epods--border-radius)'),
          })}
        >
          <SocialMediaIcons
            variant={mediaIconMap[platform]}
            className={css({ height: 'var(--epods--icon-medium-2) !important' })}
          />
        </div>
      );
    }
    return children;
  };

  return (
    <span ref={ref} className={`${className} ${css(labelVariantsStyles(position)[type])}`} {...rest} {...dataProps}>
      {renderLabel()}
    </span>
  );
});

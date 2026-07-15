import { useStyletron } from 'styletron-react';
import React from 'react';
import meta from '../../meta-data.json';
import { getCaptionStyles, getEllipsisStyles } from './styles';
import { EllipsisTooltip } from './EllipsisTooltip';
import { CaptionProps } from './types';

export const Caption = React.forwardRef<HTMLSpanElement, CaptionProps>((props, ref) => {
  const {
    className = '',
    styles,
    limitWidth = false,
    truncate,
    color,
    tooltipIgnoreBoundary = true,
    tooltipPlacement = 'auto',
    tabIndex,
    observeContent = false,
    observeContentSubtree = false,
    size,
    children,
    ...rest
  } = props;
  const [css] = useStyletron();

  return (
    <EllipsisTooltip<HTMLSpanElement>
      ref={ref}
      tooltipContent={children}
      tooltipIgnoreBoundary={tooltipIgnoreBoundary}
      tooltipPlacement={tooltipPlacement}
      observeContent={observeContent}
      observeContentSubtree={observeContentSubtree}
    >
      {(mergedRef, tabIndex) => (
        <span
          ref={mergedRef}
          data-epo={`epo-caption-${meta.version}`}
          className={`${className} ${css({
            ...getCaptionStyles(size, limitWidth),
            ...getEllipsisStyles(truncate),
          })}`}
          tabIndex={tabIndex}
          {...rest}
        >
          {children}
        </span>
      )}
    </EllipsisTooltip>
  );
});

Caption.displayName = 'Caption';

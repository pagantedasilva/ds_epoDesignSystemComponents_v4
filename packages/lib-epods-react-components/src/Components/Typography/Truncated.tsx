import { useStyletron } from 'styletron-react';
import React from 'react';
import meta from '../../meta-data.json';
import { variantStyles, getEllipsisStyles, getColorStyle } from './styles';
import { EllipsisTooltip } from './EllipsisTooltip';
import { IParagraph, TruncatedProps } from './types';

export const Truncated = React.forwardRef<HTMLSpanElement, TruncatedProps & IParagraph>((props, ref) => {
  const {
    className = '',
    styles = 'P',
    color,
    truncate = 1,
    letterBreak = false,
    tooltipIgnoreBoundary = true,
    tooltipPlacement = 'auto',
    tabIndex,
    observeContent = false,
    observeContentSubtree = false,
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
          data-epo={`epo-span-${meta.version}`}
          className={`${className} ${css({
            ...variantStyles[styles],
            ...getEllipsisStyles(truncate, letterBreak),
            ...getColorStyle(color),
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
Truncated.displayName = 'Truncated';

/**
 * @deprecated Use Truncated component with styles='SPAN' instead
 * Will be removed in v5
 * */
export const SPAN = React.forwardRef<HTMLSpanElement, IParagraph>((props, ref) => {
  const { className = '', styles = 'P', color, ...rest } = props;
  const [css] = useStyletron();

  React.useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.warn('[Deprecated]: `SPAN` is deprecated. Use `Truncated` with "styles=\'SPAN\'" instead.');
    }
  }, []);

  return (
    <span
      ref={ref}
      data-epo={`epo-span-${meta.version}`}
      className={`${className} ${css({
        ...variantStyles[styles],
        ...getColorStyle(color),
      })}`}
      {...rest}
    >
      {props.children}
    </span>
  );
});
SPAN.displayName = 'SPAN';

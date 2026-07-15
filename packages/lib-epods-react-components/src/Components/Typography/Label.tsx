import React from 'react';
import { useStyletron } from 'styletron-react';
import meta from '../../meta-data.json';
import { getEllipsisStyles, getLabelStyles } from './styles';
import { EllipsisTooltip } from './EllipsisTooltip';
import { LabelProps, LabelTag } from './types';

type LabelRef = HTMLParagraphElement | HTMLAnchorElement | HTMLSpanElement | HTMLLabelElement;

const LABEL_TAG_MAP = { a: 'a', label: 'label', span: 'span', p: 'p' } as const satisfies Record<LabelTag, LabelTag>;

export const Label = React.forwardRef<HTMLElement, LabelProps>((props, ref) => {
  const {
    className = '',
    styles,
    color,
    limitWidth = false,
    truncate,
    size,
    $as = 'p',
    tooltipIgnoreBoundary = true,
    tooltipPlacement = 'auto',
    tabIndex,
    observeContent = false,
    observeContentSubtree = false,
    children,
    ...rest
  } = props;
  const [css] = useStyletron();

  const composedStyles = css({
    ...getLabelStyles(size, limitWidth),
    ...getEllipsisStyles(truncate),
    marginBottom: '0px',
  });

  const Tag = LABEL_TAG_MAP[$as] as React.ElementType;

  return (
    <EllipsisTooltip<LabelRef>
      ref={ref}
      tooltipContent={children}
      tooltipIgnoreBoundary={tooltipIgnoreBoundary}
      tooltipPlacement={tooltipPlacement}
      observeContent={observeContent}
      observeContentSubtree={observeContentSubtree}
    >
      {(mergedRef, tabIndex) => (
        <Tag
          data-epo={`epo-label-${meta.version}`}
          className={`${className} ${composedStyles}`}
          ref={mergedRef}
          tabIndex={$as === 'a' ? undefined : tabIndex}
          {...rest}
        >
          {children}
        </Tag>
      )}
    </EllipsisTooltip>
  );
});

Label.displayName = 'Label';

import React from 'react';
import { useStyletron } from 'styletron-react';
import meta from '../../meta-data.json';
import { getColorStyle, maxWidthMap, variantStyles } from './styles';
import { IParagraph, TypographyVariant } from './types';

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

// factory generates H1-H6 components
function createHeading(tag: HeadingTag, defaultVariant: TypographyVariant, dataEpoPrefix: string) {
  const Component = React.forwardRef<HTMLHeadingElement, IParagraph>(({ ref: _ref, ...props }, ref) => {
    const { className = '', styles = defaultVariant, color, limitWidth = false, ...rest } = props;
    const [css] = useStyletron();
    const Tag = tag;

    return (
      <Tag
        ref={ref}
        data-epo={`${dataEpoPrefix}-${meta.version}`}
        className={`${className} ${css({
          ...variantStyles[styles],
          ...getColorStyle(color),
          ...(limitWidth && maxWidthMap[styles] ? { maxWidth: maxWidthMap[styles] } : {}),
        })}`}
        {...rest}
      >
        {props.children}
      </Tag>
    );
  });

  Component.displayName = tag.toUpperCase();
  return Component;
}

export const H1 = createHeading('h1', 'H1', 'epo-h1');
export const H2 = createHeading('h2', 'H2', 'epo-h2');
export const H3 = createHeading('h3', 'H3', 'epo-h3');
export const H4 = createHeading('h4', 'H4', 'epo-h4');
export const H5 = createHeading('h5', 'H5', 'epo-h5');
export const H6 = createHeading('h6', 'H6', 'epo-h6');

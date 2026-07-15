import { useStyletron } from 'styletron-react';
import React from 'react';
import meta from '../../meta-data.json';
import { withLayerTooltip } from '../Layer';
import { variantStyles, getEllipsisStyles, getColumnStyles, getParagraphSizeStyles, getColorStyle } from './styles';
import { IParagraph, ParagraphProps } from './types';

export const BaseParagraph = React.forwardRef<HTMLParagraphElement, IParagraph>(
  (props, ref: React.Ref<HTMLParagraphElement>) => {
    const { className = '', styles = 'P', color, ...rest } = props;
    const [css] = useStyletron();

    return (
      <p
        ref={ref}
        data-epo={`epo-p-${meta.version}`}
        className={`${className} ${css({ ...variantStyles[styles], ...getColorStyle(color) })}`}
        {...rest}
      >
        {props.children}
      </p>
    );
  }
);
BaseParagraph.displayName = 'BaseParagraph';

type ParagraphTag = 'P' | 'C4' | 'C5' | 'C5s' | 'C6';

// factory generates paragraph components
function createParagraph(tag: ParagraphTag) {
  const Component = React.forwardRef<HTMLParagraphElement, IParagraph>(({ ref: _ref, ...props }, ref) => {
    return <BaseParagraph ref={ref} styles={tag} {...props} />;
  });

  Component.displayName = tag.toUpperCase();
  return Component;
}

export const P = createParagraph('P');
export const C4 = createParagraph('C4');
export const C5 = createParagraph('C5');
export const C5s = createParagraph('C5s');
export const C6 = createParagraph('C6');

export const Paragraph = React.forwardRef<HTMLParagraphElement, Omit<ParagraphProps, 'styles'>>((props, ref) => {
  const {
    className = '',
    limitWidth,
    truncate,
    paragraphRef,
    size,
    color,
    letterBreak = false,
    columnCount,
    columnWidth,
    ...rest
  } = props;
  const [css] = useStyletron();

  const resolvedRef = ref || paragraphRef;
  const paragraphSizeStyles = getParagraphSizeStyles(size);
  const paragraphEllipsisStyles = getEllipsisStyles(truncate, letterBreak);
  const paragraphColumnStyles = getColumnStyles(columnCount, columnWidth);
  const paragraphColorStyles = getColorStyle(color);

  return (
    <p
      data-epo={`epo-paragraph-${meta.version}`}
      className={`${className} ${css({
        ...paragraphSizeStyles,
        ...paragraphEllipsisStyles,
        ...paragraphColumnStyles,
        ...paragraphColorStyles,
      })}`}
      {...rest}
      ref={resolvedRef}
    >
      {props.children}
    </p>
  );
});
Paragraph.displayName = 'Paragraph';

/**
 * @deprecated Use Paragraph with Tooltip component instead
 * Will be removed in v5
 * */
export const TParagraph = withLayerTooltip(Paragraph as (props: any) => React.JSX.Element);

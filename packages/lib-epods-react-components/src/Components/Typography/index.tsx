import { useStyletron } from 'baseui';
import React, { useState } from 'react';
import { StyleObject } from 'src/Themes';
import meta from '../../meta-data.json';
import { withLayerTooltip } from '../Layer';
import { Tooltip } from '../Tooltip';
import { TETHER_PLACEMENT } from '../Tooltip/types';
import { SizeType } from './types';

const _type = {
  SPAN: {
    marginTop: '0',
    marginBottom: '0',
  },
  P: {
    fontWeight: '100',
    marginTop: '0',
    marginBottom: 'var(--epods--space-inset-m)',
    fontFamily: 'var(--epods--font-base)',
    color: 'var(--epods--color-text-primary)',
    fontSize: 'var(--epods--font-size-p)',
    lineHeight: 'var(--epods--line-height-p)',
  },
  H1: {
    fontWeight: '100',
    marginTop: '0',
    marginBottom: 'var(--epods--space-inset-m)',
    fontFamily: 'var(--epods--font-base)',
    color: 'var(--epods--color-text-primary)',
    fontSize: 'var(--epods--font-size-h1)',
    lineHeight: 'var(--epods--line-height-h1)',
  },
  H2: {
    fontWeight: '100',
    marginTop: '0',
    marginBottom: 'var(--epods--space-inset-m)',
    fontFamily: 'var(--epods--font-base)',
    color: 'var(--epods--color-text-primary)',
    fontSize: 'var(--epods--font-size-h2)',
    lineHeight: 'var(--epods--line-height-h2)',
  },
  H3: {
    fontWeight: '100',
    marginTop: '0',
    marginBottom: 'var(--epods--space-inset-m)',
    fontFamily: 'var(--epods--font-base)',
    color: 'var(--epods--color-text-primary)',
    fontSize: 'var(--epods--font-size-h3)',
    lineHeight: 'var(--epods--line-height-h3)',
  },
  H4: {
    fontWeight: '100',
    marginTop: '0',
    marginBottom: 'var(--epods--space-inset-m)',
    fontFamily: 'var(--epods--font-base-semibold)',
    color: 'var(--epods--color-text-primary)',
    fontSize: 'var(--epods--font-size-h4)',
    lineHeight: 'var(--epods--line-height-h4)',
  },
  H5: {
    fontWeight: '100',
    marginTop: '0',
    marginBottom: 'var(--epods--space-inset-m)',
    fontFamily: 'var(--epods--font-base-semibold)',
    color: 'var(--epods--color-text-primary)',
    fontSize: 'var(--epods--font-size-h5)',
    lineHeight: 'var(--epods--line-height-h5)',
  },
  H6: {
    fontWeight: '100',
    marginTop: '0',
    marginBottom: 'var(--epods--space-inset-m)',
    fontFamily: 'var(--epods--font-base-semibold)',
    color: 'var(--epods--color-text-primary)',
    fontSize: 'var(--epods--font-size-h6)',
    lineHeight: 'var(--epods--line-height-h6)',
  },
  C5: {
    fontWeight: '100',
    marginTop: '0',
    marginBottom: 'var(--epods--space-inset-m)',
    fontFamily: 'var(--epods--font-base)',
    color: 'var(--epods--color-text-primary)',
    fontSize: 'var(--epods--font-size-c5)',
    lineHeight: 'var(--epods--line-height-c5)',
  },
  C5s: {
    fontWeight: '100',
    marginTop: '0',
    marginBottom: 'var(--epods--space-inset-m)',
    fontFamily: 'var(--epods--font-base)',
    color: 'var(--epods--color-text-primary)',
    fontSize: 'var(--epods--font-size-c5s)',
    lineHeight: 'var(--epods--line-height-c5s)',
  },
  C6: {
    fontWeight: '100',
    marginTop: '0',
    marginBottom: 'var(--epods--space-inset-m)',
    fontFamily: 'var(--epods--font-base)',
    color: 'var(--epods--color-text-primary)',
    fontSize: 'var(--epods--font-size-c6)',
    lineHeight: 'var(--epods--line-height-c6)',
  },
};

type IParagraph = {
  styles?: 'P' | 'H1' | 'H2' | 'H3' | 'H4' | 'H5' | 'H6' | 'C5' | 'C5s' | 'C6';
  limitWidth?: boolean;
} & React.ComponentProps<'p'>;

export const BaseParagraph = ({ ...props }: IParagraph) => {
  const { className, styles = 'P', ...rest } = props;

  const [css] = useStyletron();

  return (
    <p data-epo={`epo-p-${meta.version}`} className={`${className} ${css(_type[styles])}`} {...rest}>
      {props.children}
    </p>
  );
};

type TruncatedProps = {
  truncate?: boolean | number;
  letterBreak?: boolean;
  tooltipPlacement?: TETHER_PLACEMENT[keyof TETHER_PLACEMENT];
  tooltipIgnoreBoundary?: boolean;
};

export const Truncated = React.forwardRef((props: TruncatedProps & IParagraph, ref: any) => {
  const {
    className,
    styles = 'P',
    truncate = 1,
    letterBreak = false,
    tooltipIgnoreBoundary = true,
    tooltipPlacement = 'auto',
    ...rest
  } = props;
  const [titleHasEllipsis, setTitleHasEllipsis] = useState(false);
  const [css] = useStyletron();

  const isTextClamped = (e) => e.target.scrollHeight > e.target.clientHeight;
  const isTextTruncate = (e) => e.target.scrollWidth > e.target.clientWidth;

  const handleTitleHasEllipsis = (e) => {
    setTitleHasEllipsis(isTextClamped(e) || isTextTruncate(e));
  };

  const setEllipsis = (lines: typeof props.truncate, letterBreak: boolean = false) => {
    return truncate
      ? ({
          display: '-webkit-box',
          '-webkit-line-clamp': lines === true ? 1 : lines,
          '-webkit-box-orient': 'vertical',
          overflow: 'hidden',
          whiteSpace: 'normal',
          wordBreak: letterBreak ? 'break-all' : 'keep-all',
        } as StyleObject)
      : {};
  };

  return (
    <Tooltip
      ignoreBoundary={tooltipIgnoreBoundary}
      placement={tooltipPlacement}
      content={titleHasEllipsis ? props.children : ''}
    >
      <span
        ref={ref}
        data-epo={`epo-span-${meta.version}`}
        className={`${className} ${css({
          ..._type[styles],
          ...setEllipsis(truncate, letterBreak),
        })}`}
        onMouseOver={handleTitleHasEllipsis}
        // NOSONAR: S6848 - event delegation for child interactive elements
        // NOSONAR 1082 - mouseover event is needed to check if the text is truncated and show the tooltip
        {...rest}
      >
        {props.children}
      </span>
    </Tooltip>
  );
});

export const SPAN = React.forwardRef((props: IParagraph, ref: any) => {
  const { className, styles = 'P', ...rest } = props;
  const [css] = useStyletron();

  return (
    <span ref={ref} data-epo={`epo-span-${meta.version}`} className={`${className} ${css(_type[styles])}`} {...rest}>
      {props.children}
    </span>
  );
});

export const H1 = (props: IParagraph) => {
  const { className, styles = 'H1', ...rest } = props;

  const [css] = useStyletron();

  return (
    <h1 data-epo={`epo-h1-${meta.version}`} className={`${className} ${css(_type[styles])}`} {...rest}>
      {props.children}
    </h1>
  );
};

export const H2 = (props: IParagraph) => {
  const { className, styles = 'H2', ...rest } = props;

  const [css] = useStyletron();

  return (
    <h2 data-epo={`epo-h2-${meta.version}`} className={`${className} ${css(_type[styles])}`} {...rest}>
      {props.children}
    </h2>
  );
};

export const H3 = (props: IParagraph) => {
  const { className, styles = 'H3', ...rest } = props;

  const [css] = useStyletron();

  return (
    <h3 data-epo={`epo-h3-${meta.version}`} className={`${className} ${css(_type[styles])}`} {...rest}>
      {props.children}
    </h3>
  );
};

export const H4 = (props: IParagraph) => {
  const { className, styles = 'H4', ...rest } = props;

  const [css] = useStyletron();

  return (
    <h4 data-epo={`epo-h4-${meta.version}`} className={`${className} ${css(_type[styles])}`} {...rest}>
      {props.children}
    </h4>
  );
};

export const H5 = (props: IParagraph) => {
  const { className, styles = 'H5', ...rest } = props;

  const [css] = useStyletron();

  return (
    <h5 data-epo={`epo-h5-${meta.version}`} className={`${className} ${css(_type[styles])}`} {...rest}>
      {props.children}
    </h5>
  );
};

export const H6 = (props: IParagraph) => {
  const { className, styles = 'H6', ...rest } = props;

  const [css] = useStyletron();

  return (
    <h6 data-epo={`epo-h6-${meta.version}`} className={`${className} ${css(_type[styles])}`} {...rest}>
      {props.children}
    </h6>
  );
};

export const P = (props: IParagraph) => {
  return <BaseParagraph styles="P" {...props} />;
};

export const C5 = (props: IParagraph) => {
  return <BaseParagraph styles="C5" {...props} />;
};

export const C5s = (props: IParagraph) => {
  return <BaseParagraph styles="C5s" {...props} />;
};

export const C6 = (props: IParagraph) => {
  return <BaseParagraph styles="C6" {...props} />;
};

export const Paragraph = (
  props: {
    size?: SizeType;
    truncate?: boolean | number;
    columnWidth?: number;
    columnCount?: number;
    //contextualContent?: React.ReactNode;
    paragraphRef?: any;
  } & IParagraph
) => {
  const { className, truncate, paragraphRef, ...rest } = props;
  const [css] = useStyletron();

  const sizes = (_s: typeof props.size) => {
    if (_s == 'mini') {
      return { ..._type['C6'], marginBottom: 'var(--epods--space-inset-s2)' };
    }
    if (_s == 'compact') {
      return { ..._type['C5'], marginBottom: 'var(--epods--space-inset-s2)' };
    }
    return _type['P'];
  };

  const setEllipsis = (lines: typeof props.truncate) => {
    return props.truncate
      ? ({
          display: '-webkit-box',
          '-webkit-line-clamp': lines === true ? 1 : lines,
          '-webkit-box-orient': 'vertical',
          overflow: 'hidden',
        } as StyleObject)
      : {};
  };

  const columsCount = (columnCount?: typeof props.columnCount) => {
    return columnCount
      ? {
          columnCount: columnCount,
          columnGap: 'var(--epods--space-inset-l)',
          columnRuleStyle: 'solid',
          columnRuleWidth: '1px',
          columnRuleColor: 'var(--epods--color-border-light)',
        }
      : {};
  };
  const columsWidth = (columnWidth?: typeof props.columnWidth) => {
    return columnWidth
      ? {
          columnWidth: columnWidth + 'px',
          columnGap: 'var(--epods--space-inset-l)',
          columnRuleStyle: 'solid',
          columnRuleWidth: '1px',
          columnRuleColor: 'var(--epods--color-border-light)',
        }
      : {};
  };

  return (
    <p
      data-epo={`epo-paragraph-${meta.version}`}
      className={`${className} ${css({
        ...sizes(props.size),
        ...setEllipsis(truncate),
        ...columsCount(props.columnCount),
        ...columsWidth(props.columnWidth),
      })}`}
      {...rest}
      ref={paragraphRef}
    >
      {props.children}
    </p>
  );
};

export const TParagraph = withLayerTooltip(Paragraph);

export const Label = (
  props: {
    size?: SizeType;
    $as?: string;
  } & TruncatedProps &
    IParagraph &
    React.ComponentProps<'a'>
) => {
  const {
    className,
    limitWidth = false,
    truncate,
    $as,
    tooltipIgnoreBoundary = true,
    tooltipPlacement = 'auto',
    ...rest
  } = props;
  const [titleHasEllipsis, setTitleHasEllipsis] = useState(false);
  const [css] = useStyletron();

  const isTextClamped = (e) => e.target.scrollHeight > e.target.clientHeight;
  const isTextTruncate = (e) => e.target.scrollWidth > e.target.clientWidth;

  const handleTitleHasEllipsis = (e) => {
    setTitleHasEllipsis(isTextClamped(e) || isTextTruncate(e));
  };

  const sizes = (_s?: SizeType) => {
    if (_s == 'mini') {
      return {
        ..._type['C6'],
        fontFamily: 'var(--epods--font-base-semibold)',
        marginBottom: 'var(--epods--space-inset-s2)',
      };
    }
    if (_s == 'compact') {
      return {
        ..._type['C5'],
        fontFamily: 'var(--epods--font-base-semibold)',
        marginBottom: 'var(--epods--space-inset-s2)',
      };
    }
    if (_s == 'large') {
      return { ..._type['H4'], fontFamily: 'var(--epods--font-base-semibold)' };
    }
    return { ..._type['P'], fontFamily: 'var(--epods--font-base-semibold)' };
  };

  const setEllipsis = (lines: typeof props.truncate) => {
    return props.truncate
      ? ({
          display: '-webkit-box',
          '-webkit-line-clamp': lines === true ? 1 : lines,
          '-webkit-box-orient': 'vertical',
          overflow: 'hidden',
        } as StyleObject)
      : {};
  };

  return (
    <Tooltip
      ignoreBoundary={tooltipIgnoreBoundary}
      placement={tooltipPlacement}
      content={titleHasEllipsis ? props.children : ''}
    >
      {$as == 'a' ? (
        <a
          data-epo={`epo-label-${meta.version}`}
          className={`${className} ${css({
            ...sizes(props.size),
            ...setEllipsis(truncate),
            marginBottom: '0px',
          })}`}
          onMouseOver={handleTitleHasEllipsis /* NOSONAR */}
          {...rest}
        >
          {props.children}
        </a>
      ) : (
        <p
          data-epo={`epo-label-${meta.version}`}
          className={`${className} ${css({
            ...sizes(props.size),
            ...setEllipsis(truncate),
            marginBottom: '0px',
          })}`}
          onMouseOver={handleTitleHasEllipsis}
          {...rest}
        >
          {props.children}
        </p>
      )}
    </Tooltip>
  );
};

export const Caption = (
  props: {
    size?: SizeType;
  } & TruncatedProps &
    IParagraph
) => {
  const {
    className,
    limitWidth = false,
    truncate,
    tooltipIgnoreBoundary = true,
    tooltipPlacement = 'auto',
    ...rest
  } = props;
  const [titleHasEllipsis, setTitleHasEllipsis] = useState(false);
  const [css] = useStyletron();

  const isTextClamped = (e) => e.target.scrollHeight > e.target.clientHeight;
  const isTextTruncate = (e) => e.target.scrollWidth > e.target.clientWidth;

  const handleTitleHasEllipsis = (e) => {
    setTitleHasEllipsis(isTextClamped(e) || isTextTruncate(e));
  };

  const sizes = (_s: typeof props.size) => {
    if (_s == 'large') {
      return {
        ..._type['C5'],
        color: 'var(--epods--color-text-disabled)',
        marginBottom: '0',
      };
    }
    return {
      ..._type['C6'],
      color: 'var(--epods--color-text-disabled)',
      marginBottom: '0',
    };
  };

  const setEllipsis = (lines: typeof props.truncate) => {
    return props.truncate
      ? ({
          display: '-webkit-box',
          '-webkit-line-clamp': lines === true ? 1 : lines,
          '-webkit-box-orient': 'vertical',
          overflow: 'hidden',
        } as StyleObject)
      : {};
  };

  return (
    <Tooltip
      ignoreBoundary={tooltipIgnoreBoundary}
      placement={tooltipPlacement}
      content={titleHasEllipsis ? props.children : ''}
    >
      <span
        data-epo={`epo-caption-${meta.version}`}
        className={`${className} ${css({
          ...sizes(props.size),
          ...setEllipsis(truncate),
        })}`}
        onMouseOver={handleTitleHasEllipsis}
        {...rest}
      >
        {props.children}
      </span>
    </Tooltip>
  );
};

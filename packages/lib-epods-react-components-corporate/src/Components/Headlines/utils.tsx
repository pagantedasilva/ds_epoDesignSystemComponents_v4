import React, { useState } from 'react';
import { useStyletron } from '../../Themes';
import { Tooltip } from '../Tooltip';

type TruncatedProps = {
  truncate?: boolean | number;
  letterBreak?: boolean;
  tooltipIgnoreBoundary?: boolean;
};

export const Truncated = React.forwardRef((props: TruncatedProps & any, ref: any) => {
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
        } as any)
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
        className={`${className} ${css({
          ...{
            marginTop: '0',
            marginBottom: '0',
          },
          ...setEllipsis(truncate, letterBreak),
        })}`}
        onMouseOver={handleTitleHasEllipsis}
        {...rest}
      >
        {props.children}
      </span>
    </Tooltip>
  );
});

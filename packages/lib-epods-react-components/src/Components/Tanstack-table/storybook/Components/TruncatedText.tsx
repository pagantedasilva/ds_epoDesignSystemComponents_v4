import React, { useState } from 'react';
import { Tooltip } from '../../../Tooltip';
import { StyleObject, useStyletron } from '../../../../Themes';

//TODO: Replace with the Truncated component from the DS v4 when available
const Truncated = React.forwardRef((props: any, ref: any) => {
  const {
    className,
    styles = 'P',
    truncate = 2,
    tooltipIgnoreBoundary = true,
    tooltipPlacement = 'auto',
    dangerouslySetInnerHTML,
    children,
    ...rest
  } = props;
  const [titleHasEllipsis, setTitleHasEllipsis] = useState(false);
  const [css] = useStyletron();

  const isTextClamped = (e) => e.target.scrollHeight > e.target.clientHeight;
  const isTextTruncate = (e) => e.target.scrollWidth > e.target.clientWidth;

  const handleTitleHasEllipsis = (e) => {
    setTitleHasEllipsis(isTextClamped(e) || isTextTruncate(e));
  };

  const setEllipsis = (lines: typeof props.truncate) => {
    return truncate
      ? ({
          display: '-webkit-box',
          '-webkit-line-clamp': lines === true ? 1 : lines,
          '-webkit-box-orient': 'vertical',
          overflow: 'hidden',
          whiteSpace: 'normal',
        } as StyleObject)
      : {};
  };

  const content = dangerouslySetInnerHTML ? { dangerouslySetInnerHTML } : { children };

  return (
    <Tooltip
      ignoreBoundary={tooltipIgnoreBoundary}
      placement={tooltipPlacement}
      content={titleHasEllipsis ? (dangerouslySetInnerHTML ? dangerouslySetInnerHTML.__html : children) : ''}
    >
      <span
        ref={ref}
        className={`${className} ${css({ ...setEllipsis(truncate) })}`}
        onMouseOver={handleTitleHasEllipsis}
        {...content}
        {...rest}
      />
    </Tooltip>
  );
});

export default Truncated;

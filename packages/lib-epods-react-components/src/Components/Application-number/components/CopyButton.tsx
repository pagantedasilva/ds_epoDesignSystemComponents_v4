import React from 'react';
import { StatefulTooltip as Tooltip } from '../../Tooltip';
import { CopyButtonProps } from '../types';

export const CopyButton: React.FC<CopyButtonProps> = ({
  value,
  tooltipText,
  tooltipPlacement,
  buttonClassName,
  testId,
  dataEpo,
  withLines,
  linesClassName,
  onCopy,
  onKeyUp,
  extraProps,
}) => {
  const button = (
    <button
      className={buttonClassName}
      onKeyDown={(e) => {
        // we suppress the browsers built-in click synthesis on Enter/Space keydown, delegating activation entirely to the keyup handler.
        if ([' ', 'Enter'].includes(e.key)) e.preventDefault();
      }}
      onKeyUp={onKeyUp}
      {...(onCopy && { onClick: onCopy })}
      data-epo={dataEpo}
      data-testid={testId}
      {...extraProps}
    >
      {value}
    </button>
  );

  const content = withLines ? (
    <div className="d-flex position-relative">
      <div className={linesClassName}></div>
      {button}
    </div>
  ) : (
    button
  );

  return (
    <Tooltip
      content={tooltipText}
      placement={tooltipPlacement}
      overrides={{
        Body: {
          style: {
            zIndex: 'var(--epods--zindex-tooltip) !important',
          },
        },
      }}
    >
      {content}
    </Tooltip>
  );
};

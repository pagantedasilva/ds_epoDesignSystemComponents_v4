import React from 'react';
import { MIcon } from '../Icon';
import { Popover, StatefulPopover } from '../Popover';
import { overrides as customOverrides } from './overrides';
import { mergeOverrides } from 'baseui';
import { ISmartProps, StatelessTooltipProps } from './types';

export type TooltipProps = Omit<ISmartProps, 'css'>;

const getContent = (props, content, anchorProps) => {
  return content ? (
    <div style={{ display: 'flex' }} {...anchorProps}>
      <span>{props.iconBefore && <MIcon icon={props.iconBefore} color="var(--epods--color-text-inverted)" />}</span>
      <span style={{ display: 'flex', color: 'var(--epods--color-text-inverted)' }}>{content}</span>
      <span>{props.iconAfter && <MIcon icon={props.iconAfter} color="var(--epods--color-text-inverted)" />}</span>
    </div>
  ) : null;
};

export const Tooltip = React.forwardRef(
  (
    {
      triggerType = 'hover',
      ignoreBoundary = true,
      accessibilityType = 'tooltip',
      onMouseEnterDelay = 500,
      showArrow = true,
      anchor = {},
      content = '',
      size = 'default',
      anchorProps = {},
      id,
      overrides,
      ...props
    }: TooltipProps,
    ref: any
  ) => {
    const { Anchor, anchorProps: anchorAnchorProps } = anchor;

    return (
      <StatefulPopover
        triggerType={triggerType}
        accessibilityType={accessibilityType}
        ignoreBoundary={ignoreBoundary}
        onMouseEnterDelay={onMouseEnterDelay}
        showArrow={showArrow}
        dismissOnEsc={true}
        size={size}
        content={
          Anchor ? (
            <Anchor {...anchorAnchorProps}>{getContent(props, content, anchorProps)}</Anchor>
          ) : (
            getContent(props, content, anchorProps)
          )
        }
        overrides={
          overrides
            ? mergeOverrides(customOverrides({ ...props, id, size }), overrides)
            : customOverrides({ ...props, id, size })
        }
        {...props}
      >
        {props.children}
      </StatefulPopover>
    );
  }
);

export const StatefulTooltip = Tooltip;

export const StatelessTooltip = React.forwardRef(
  (
    {
      triggerType = 'hover',
      ignoreBoundary = true,
      accessibilityType = 'tooltip',
      onMouseEnterDelay = 500,
      showArrow = true,
      anchor = {},
      anchorProps = {},
      content = '',
      size = 'default',
      id,
      overrides,
      ...props
    }: StatelessTooltipProps & TooltipProps,
    ref: any
  ) => {
    const { Anchor, anchorProps: anchorAnchorProps } = anchor;

    return (
      <Popover
        ref={ref}
        triggerType={triggerType}
        accessibilityType={accessibilityType}
        ignoreBoundary={ignoreBoundary}
        onMouseEnterDelay={onMouseEnterDelay}
        showArrow={showArrow}
        size={size}
        content={
          Anchor ? (
            <Anchor {...anchorAnchorProps}>{getContent(props, content, anchorProps)}</Anchor>
          ) : (
            getContent(props, content, anchorProps)
          )
        }
        overrides={
          overrides
            ? mergeOverrides(customOverrides({ ...props, id, size }), overrides)
            : customOverrides({ ...props, id, size })
        }
        {...props}
      >
        {props.children}
      </Popover>
    );
  }
);

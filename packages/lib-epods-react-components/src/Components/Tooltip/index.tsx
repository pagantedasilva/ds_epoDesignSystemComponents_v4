import React from 'react';
import { useId } from '@radix-ui/react-id';
import { MIcon } from '../Icon';
import { Popover, StatefulPopover } from '../Popover';
import { overrides as customOverrides } from './overrides';
import { mergeOverrides } from 'baseui';
import { AccessibilityType, ACCESSIBILITY_TYPE } from 'baseui/popover';
import { ISmartProps, StatelessTooltipProps, AccessibilityRelation } from './types';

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

/**
 * When accessibilityRelation is 'label', BaseWeb's built-in aria handling
 * is bypassed (accessibilityType='none') and aria-labelledby is applied
 * manually to the trigger element via React.cloneElement.
 */
const wrapChildrenWithAriaLabel = (children: React.ReactNode, tooltipId: string): React.ReactNode => {
  const child = React.Children.only(children) as React.ReactElement;
  return React.cloneElement(child, { 'aria-labelledby': tooltipId });
};

const resolveAccessibilityType = (
  accessibilityRelation: AccessibilityRelation,
  accessibilityType: AccessibilityType
): AccessibilityType => {
  if (accessibilityRelation === 'label') {
    return ACCESSIBILITY_TYPE.none;
  }
  return accessibilityType;
};

export const Tooltip = React.forwardRef(
  (
    {
      triggerType = 'hover',
      ignoreBoundary = true,
      accessibilityType = 'tooltip',
      accessibilityRelation = 'description',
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
    const generatedId = useId();
    const tooltipId = id || `epods-tooltip-${generatedId}`;
    const { Anchor, anchorProps: anchorAnchorProps } = anchor;
    const isLabel = accessibilityRelation === 'label';
    const resolvedAccessibilityType = resolveAccessibilityType(accessibilityRelation, accessibilityType);

    const baseOverrides = customOverrides({ ...props, id: tooltipId, size, accessibilityRelation });
    const children = isLabel ? wrapChildrenWithAriaLabel(props.children, tooltipId) : props.children;

    return (
      <StatefulPopover
        triggerType={triggerType}
        accessibilityType={resolvedAccessibilityType}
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
        overrides={overrides ? mergeOverrides(baseOverrides, overrides) : baseOverrides}
        {...props}
      >
        {children}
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
      accessibilityRelation = 'description',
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
    const generatedId = useId();
    const tooltipId = id || `epods-tooltip-${generatedId}`;
    const { Anchor, anchorProps: anchorAnchorProps } = anchor;
    const isLabel = accessibilityRelation === 'label';
    const resolvedAccessibilityType = resolveAccessibilityType(accessibilityRelation, accessibilityType);

    const baseOverrides = customOverrides({ ...props, id: tooltipId, size, accessibilityRelation });
    const children = isLabel ? wrapChildrenWithAriaLabel(props.children, tooltipId) : props.children;

    return (
      <Popover
        ref={ref}
        triggerType={triggerType}
        accessibilityType={resolvedAccessibilityType}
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
        overrides={overrides ? mergeOverrides(baseOverrides, overrides) : baseOverrides}
        {...props}
      >
        {children}
      </Popover>
    );
  }
);

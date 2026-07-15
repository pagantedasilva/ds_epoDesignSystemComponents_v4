import React from 'react';
import { Tooltip } from '../Tooltip';
import { useEllipsisTooltip } from './hooks/useEllipsisTooltip';
import { useMergeRefs } from '../../Utilities/hooks/useMergeRefs';
import type { EllipsisTooltipProps } from './types';

/**
 * Reusable wrapper that pairs truncation detection with a BaseWeb Tooltip
 *
 * Always renders `<Tooltip>` so the DOM structure never toggles
 * When text is not truncated, `content` is empty and the popover stays hidden.
 * The intermediate `<span>` is required as a BaseWeb Popover anchor target
 * (BaseWeb attaches `id` / `aria-describedby` to the first child)
 */
export const EllipsisTooltip = React.forwardRef(
  <T extends HTMLElement>(props: EllipsisTooltipProps<T>, ref: React.Ref<T>) => {
    const {
      tooltipContent,
      tooltipIgnoreBoundary = true,
      tooltipPlacement = 'auto',
      observeContent = false,
      observeContentSubtree = false,
      children,
    } = props;

    const { elementRef, isTruncated, tabIndex } = useEllipsisTooltip<T>({ observeContent, observeContentSubtree });
    const mergedRef = useMergeRefs<T>(ref, elementRef);

    return (
      <Tooltip
        ignoreBoundary={tooltipIgnoreBoundary}
        placement={tooltipPlacement}
        content={isTruncated ? tooltipContent : ''}
      >
        <span>{children(mergedRef, tabIndex)}</span>
      </Tooltip>
    );
  }
) as <T extends HTMLElement>(props: EllipsisTooltipProps<T> & { ref?: React.Ref<T> }) => React.ReactElement | null;

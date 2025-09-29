import { Tag as BaseTag } from '@epo/epods-react-components/lib/Components/Tag';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import React from 'react';
import { ChipProps, GhostChipProps } from './types';
import { Button } from '../Button';
import { Tooltip } from '../Tooltip';
import { useState, useEffect, useRef } from 'react';
import { tagTextStyles, rootStyles, actionStyles, getHoverColor, getActiveColor, ghostTagRootStyles } from './styles';

type ActionIconButtonProps = {
  onClick: (event: React.SyntheticEvent<HTMLButtonElement>) => unknown;
  onKeyDown: (event: React.SyntheticEvent<HTMLButtonElement>) => unknown;
  theme: string;
  isDisabled: boolean;
};

const ActionIconButton: React.FC<ActionIconButtonProps> = ({ onClick, onKeyDown, theme, isDisabled }) => (
  <Button
    aria-label="close chip button"
    onClick={onClick}
    onKeyDown={onKeyDown}
    onlyIcon
    iconAfter="close"
    size="tiny"
    shape="circular"
    theme={theme === 'light' ? 'tertiary' : 'minimal-inverted'}
    disabled={isDisabled}
  />
);

export const Chip = React.forwardRef<HTMLSpanElement, ChipProps>((props, ref) => {
  const {
    children,
    theme = 'light',
    size = 'small',
    isDeletable = false,
    isTruncated = true,
    iconAfter,
    iconBefore,
    onClick,
    onKeyDown,
    isDisabled = false,
    ...rest
  } = props;

  const isInteractive = !!onClick || !!onKeyDown;

  const chipContentRef = useRef<HTMLSpanElement>(null);
  const [isTextTruncated, setIsTextTruncated] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (chipContentRef.current) {
        const { scrollWidth, clientWidth } = chipContentRef.current;
        setIsTextTruncated(scrollWidth > clientWidth);
      }
    }, 0);

    return () => clearTimeout(timeout);
  }, [children]);

  // Wrapper functions for proper event type casting
  const handleClick = (event: Event | React.SyntheticEvent<HTMLButtonElement>) => {
    if (onClick) onClick(event);
  };

  const handleKeyDown = (event: Event | React.SyntheticEvent<HTMLButtonElement>) => {
    if (onKeyDown) onKeyDown(event);
  };

  const chipContent = (
    <span>
      <BaseTag
        ref={ref}
        closeable={isDeletable}
        hoverColor={!isDisabled && !isDeletable ? getHoverColor(theme) : undefined}
        activeColor={!isDisabled && !isDeletable ? getActiveColor(theme) : undefined}
        onClick={!isDeletable ? handleClick : undefined}
        onKeyDown={!isDeletable ? handleKeyDown : undefined}
        overrides={{
          Text: {
            style: () => tagTextStyles(props, size, false),
          },
          Root: {
            style: () => rootStyles(props),
            props: {
              role: isInteractive && !isDeletable ? 'button' : undefined,
              tabIndex: !isDisabled && isInteractive && !isDeletable ? 0 : undefined,
            },
          },

          Action: {
            style: () => actionStyles(theme, isDisabled),
            props: {
              role: undefined,
            },
          },
          ActionIcon: {
            component: ActionIconButton,
            props: {
              onClick: handleClick,
              onKeyDown: handleKeyDown,
              theme: theme,
              isDisabled: isDisabled,
            },
          },
        }}
        {...rest}
      >
        <div className="d-flex align-items-center">
          {iconBefore && <MIcon icon={iconBefore} size="var(--epods-icon-size-tiny)" />}
          <span
            ref={chipContentRef}
            style={{
              overflow: 'var(--epods--tag-content-overflow, hidden)',
              textOverflow: 'var(--epods--tag-content-text-overflow, ellipsis)',
              padding: size === 'tiny' ? 'var(--epods--tag-padding-small)' : 'var(--epods--tag-padding-tiny)',
            }}
          >
            {children}
          </span>
          {iconAfter && <MIcon icon={iconAfter} size="var(--epods-icon-size-tiny)" />}
        </div>
      </BaseTag>
    </span>
  );

  return isTextTruncated ? (
    <Tooltip placement="auto" content={children}>
      {chipContent}
    </Tooltip>
  ) : (
    chipContent
  );
});

export const GhostChip = React.forwardRef<HTMLDivElement, GhostChipProps>(
  ({ children, size = 'small', ...rest }, ref) => (
    <BaseTag
      ref={ref}
      closeable={false}
      {...rest}
      overrides={{
        Text: {
          style: () => ({
            ...tagTextStyles({}, size, true),
            padding: size === 'tiny' ? 'var(--epods--tag-padding-small)' : 'var(--epods--tag-padding-tiny)',
          }),
        },
        Root: {
          style: () => ghostTagRootStyles(size),
          props: {
            tabIndex: 0,
          },
        },
      }}
    >
      {children}
    </BaseTag>
  )
);

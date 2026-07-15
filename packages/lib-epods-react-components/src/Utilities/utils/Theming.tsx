import React, { ForwardedRef } from 'react';
import { MIcon } from '../../Components/Icon';
import { StatelessTooltip } from '../../Components/Tooltip';
import { StyleObject, useStyletron } from '../../Themes';
import { focusRing } from '../../Themes/base/focusRing';

const boxShorthand =
  <Key extends string>([topKey, rightKey, bottomKey, leftKey]: [Key, Key, Key, Key]) =>
  (...values: string[]): Record<Key, string> | undefined => {
    if (!values.length || values.length > 4) return;

    const [top, right = top, bottom = top, left = right] = values;

    return {
      [topKey]: top,
      [rightKey]: right,
      [bottomKey]: bottom,
      [leftKey]: left,
    } as Record<Key, string>;
  };

export const CloseIcon = ({ style = {}, role = 'button', tabIndex = 0, size = 'default', ...args }: any) => {
  const [css] = useStyletron();

  const iconSize = {
    large: 'var(--epods--icon-medium)',
    default: 'var(--epods--icon-small)',
  };

  return (
    <MIcon
      {...args}
      icon="close"
      size={iconSize[size] || size}
      color="var(--epods--color-text-primary)"
      className={css({ ...style })}
      title={null}
    />
  );
};

export interface CloseIconComponentProps {
  onClick?: any;
  onKeyPress?: any;
  style?: StyleObject;
  role?: 'button';
  placement?: 'bottom' | 'left';
  tabIndex?: number;
  $clearable?: any;
  $creatable?: any;
  $isLoading?: any;
  $isOpen?: any;
  $isPseudoFocused?: any;
  $multi?: any;
  $searchable?: any;
  $isEmpty?: any;
  $type?: any;
  clearable?: any;
  creatable?: any;
  isLoading?: any;
  isOpen?: any;
  isPseudoFocused?: any;
  multi?: any;
  searchable?: any;
  isEmpty?: any;
  type?: any;
  size?: string;
  tooltipContent?: 'Close' | 'Clear';
  disableClearTooltip?: boolean;
}

const CloseIconWrapper = React.forwardRef(
  ({ onClick, tooltipContent, onKeyPress, tabIndex = 0, ...rest }: any, ref: ForwardedRef<HTMLSpanElement>) => {
    const [css] = useStyletron();

    const onKeyPressLocal = (e: any) => {
      const enterOrSpace =
        e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar' || e.which === 13 || e.which === 32;
      if (enterOrSpace) {
        e.preventDefault();
        onClick(e);
      }
      if (onKeyPress) {
        onKeyPress(e);
      }
    };

    return (
      <span
        ref={ref}
        role="button"
        tabIndex={tabIndex}
        onClick={onClick}
        onKeyPress={onKeyPressLocal}
        aria-label={tooltipContent}
        className={css({
          display: 'flex',
          cursor: 'pointer',
          borderRadius: '2px',
          ':focus': focusRing,
          width: 'fit-content',
        })}
      >
        <CloseIcon {...rest} />
      </span>
    );
  }
);

export const CloseIconComponent: React.FC<CloseIconComponentProps> = (props: CloseIconComponentProps) => {
  const {
    onClick,
    onKeyPress,
    style = {},
    role,
    placement,
    tabIndex,
    $clearable,
    $creatable,
    $isLoading,
    $isOpen,
    $isPseudoFocused,
    $multi,
    $searchable,
    $isEmpty,
    $type,
    clearable,
    creatable,
    isLoading,
    isOpen,
    isPseudoFocused,
    multi,
    searchable,
    isEmpty,
    type,
    tooltipContent = 'Close',
    disableClearTooltip = false,
    ...args
  } = props;
  const [isTooltipOpen, setTooltipOpen] = React.useState(false);

  const mountNode = React.useRef<HTMLDivElement | null>(null);
  const [css] = useStyletron();

  return (
    <div
      className={css(style)}
      data-epo="close-button"
      onMouseEnter={() => setTooltipOpen(true)}
      onMouseLeave={() => setTooltipOpen(false)}
    >
      <StatelessTooltip
        isOpen={isTooltipOpen}
        content={disableClearTooltip ? '' : <span className={css({ wordBreak: 'keep-all' })}>{tooltipContent}</span>}
        // @ts-ignore
        mountNode={mountNode.current}
        placement={placement}
        ignoreBoundary
      >
        <CloseIconWrapper
          onClick={onClick}
          tooltipContent={tooltipContent}
          onKeyPress={onKeyPress}
          tabIndex={tabIndex}
          {...args}
        />
      </StatelessTooltip>
      <span ref={mountNode}></span>
    </div>
  );
};

export const borderRadius = (...values: string[]) => {
  if (!values.length || values.length > 4) return;
  const [topLeft, topRight = topLeft, bottomRight = topLeft, bottomLeft = topRight] = values;
  return {
    borderTopLeftRadius: topLeft,
    borderTopRightRadius: topRight,
    borderBottomRightRadius: bottomRight,
    borderBottomLeftRadius: bottomLeft,
  };
};

export const paddingSize = boxShorthand(['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft']);

export const marginSize = boxShorthand(['marginTop', 'marginRight', 'marginBottom', 'marginLeft']);

export const borderWidth = boxShorthand(['borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth']);

export const borderColor = boxShorthand(['borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor']);

export const borderStyle = boxShorthand(['borderTopStyle', 'borderRightStyle', 'borderBottomStyle', 'borderLeftStyle']);

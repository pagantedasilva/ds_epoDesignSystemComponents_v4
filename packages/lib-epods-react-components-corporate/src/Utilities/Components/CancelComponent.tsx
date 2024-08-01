import React, { ForwardedRef } from 'react';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { StatelessTooltip } from '@epo/epods-react-components/lib/Components/Tooltip';
import { StyleObject, useStyletron } from '@epo/epods-react-components/lib/Themes';
import { focusRing } from '@epo/epods-react-components/lib/Themes/base/focusRing';

export const CancelIcon = ({ style = {}, role = 'button', tabIndex = 0, size = 'default', ...args }: any) => {
  const [css]: any = useStyletron();

  return (
    <MIcon
      {...args}
      icon="cancel"
      size={size === 'large' ? '24px' : size === 'default' ? '18px' : size}
      color="var(--epods--color-text-primary)"
      className={css({ ...style })}
      title={null}
    />
  );
};

interface CancelIconComponentProps {
  onClick?: any;
  onHover?: any;
  onKeyPress?: any;
  style?: StyleObject;
  role?: 'button';
  placement?: 'bottom';
  tabIndex?: 0;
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
  tooltipContent?: 'Close' | 'Clear' | undefined;
  disableClearTooltip?: boolean;
}

const CancelIconWrapper = React.forwardRef(
  ({ onClick, tooltipContent, onKeyPress, ...rest }: any, ref: ForwardedRef<HTMLSpanElement>) => {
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
        tabIndex={0}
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
        <CancelIcon {...rest} />
      </span>
    );
  }
);

export const CancelIconComponent: React.FC<CancelIconComponentProps> = (props: CancelIconComponentProps) => {
  const {
    onClick,
    onHover,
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
    tooltipContent = 'Clear',
    disableClearTooltip = false,
    ...args
  } = props;
  const [isTooltipOpen, setTooltipOpen] = React.useState(false);
  // TODO: move the Hook React.useRef to a real functional component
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
        <CancelIconWrapper onClick={onClick} tooltipContent={tooltipContent} onKeyPress={onKeyPress} {...args} />
      </StatelessTooltip>
      <span ref={mountNode}></span>
    </div>
  );
};

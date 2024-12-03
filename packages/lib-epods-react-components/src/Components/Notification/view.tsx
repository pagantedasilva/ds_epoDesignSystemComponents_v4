import React from 'react';
import { mergeOverrides } from 'baseui';
import { Toast as ToastBW } from 'baseui/toast';
import { styled, useStyletron } from '../../Themes';
import { Button } from '../Button';
import { MIcon } from '../Icon';
import { Link } from '../Link';
import { overrides as customOverrides } from './overrides';
import {
  notificationActionStyle,
  notificationExternalLinkStyle,
  notificationLinkStyle,
  notificationTextStyle,
  notificationTitleStyle,
} from './styles';
import { IDummyProps } from './types';

type EpoType = IDummyProps;

const ICONS = {
  default: { icon: 'chat', color: 'var(--epods--color-signal-neutral-icon)' },
  positive: { icon: 'check_circle', color: 'var(--epods--color-signal-success-icon)' },
  warning: { icon: 'warning', color: 'var(--epods--color-signal-warning-icon)' },
  negative: { icon: 'feedback_error', color: 'var(--epods--color-signal-error-icon)' },
  info: { icon: 'info', color: 'var(--epods--color-signal-info-icon)' },
};

const truncateText = (text: string, limit: number) => (text.length > limit ? `${text.substring(0, limit)}...` : text);

const getIconProps = (theme: string) => ICONS[theme] || ICONS.default;

export const View = React.forwardRef((props: EpoType, ref: any) => {
  const [css] = useStyletron();
  const {
    overrides,
    showIcon,
    overrideIcon,
    title,
    text,
    link,
    externalLink,
    theme = 'default',
    children,
    ...rest
  } = props;
  const textToShow = typeof text === 'string' ? truncateText(text, 200) : text;

  const { icon: kindIcon, color: colorIcon } = getIconProps(theme);
  const onlyText = (!title || !text) && !link;

  return (
    <ToastBW
      ref={ref}
      {...rest}
      kind={undefined}
      overrides={overrides ? mergeOverrides(customOverrides(props), overrides as any) : customOverrides(props)}
    >
      <div
        style={{
          flexGrow: 1,
          width: 'auto',
          ...(onlyText && { padding: 'var(--epods--notification-body-padding-vertical) 0' }),
        }}
      >
        {(title || showIcon) && (
          <div
            className={css({
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--epods--space-inset-s2)',
              marginBottom: 'var(--epods--space-inset-m)',
            })}
          >
            {showIcon && (
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <MIcon
                  icon={overrideIcon || kindIcon}
                  color={colorIcon}
                  size="var(--epods--notification-icon-size)"
                  aria-hidden="true"
                />
              </div>
            )}
            {title && <div className={css(notificationTitleStyle)}>{title}</div>}
          </div>
        )}
        <span style={notificationTextStyle}>{textToShow}</span>
        {children}
        {(externalLink || link) && (
          <div className={css(notificationActionStyle)}>
            {externalLink && (
              <Button
                className={css({ ...(link && { ...notificationExternalLinkStyle }) })}
                theme="tertiary"
                onClick={externalLink.action}
              >
                {externalLink.text}
              </Button>
            )}
            {link && (
              <Link href={link.url} onClick={link.action} tabIndex={0} className={css(notificationLinkStyle)}>
                {link.text}
              </Link>
            )}
          </div>
        )}
      </div>
    </ToastBW>
  );
});

export const NotificationFooter = styled('div', () => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: 'var(--epods--space-inset-m)',
  width: '100%',
}));

import { mergeOverrides } from 'baseui';
import { Toast as ToastBW } from 'baseui/toast';
import React from 'react';
import { styled, useStyletron } from '../../Themes';
import { Button } from '../Button';
import { MIcon } from '../Icon';
import { Link } from '../Link';
import { overrides as customOverrides } from './overrides';
import {
  notificationActionStyle,
  notificationExternalLinkStyle,
  notificationTextStyle,
  notificationTitleStyle,
} from './styles';
import { IDummyProps } from './types';

type EpoType = IDummyProps;

const limitText = (text: string, characterLimit = 200) => {
  if (text.length > characterLimit) {
    return text.substring(0, characterLimit) + '...';
  }
  return text;
};

export const View = React.forwardRef((props: EpoType, ref: any) => {
  const [css] = useStyletron();
  const { overrides, showIcon, title, text, link, overrideIcon, ...rest } = props;
  const textToShow = props.text ? limitText(props.text) : undefined;
  const onlyText = (!title || !text) && !link;

  let kindIcon = 'chat';
  let colorIcon = 'var(--epods--color-text-ds-blue)';

  if (props.theme === 'positive') {
    kindIcon = 'check_circle';
    colorIcon = 'var(--epods--color-signal-success-icon)';
  }

  if (props.theme === 'warning') {
    kindIcon = 'warning';
    colorIcon = 'var(--epods--color-signal-warning-icon)';
  }

  if (props.theme === 'negative') {
    kindIcon = 'feedback_error';
    colorIcon = 'var(--epods--color-signal-error-icon)';
  }
  if (props.theme === 'info') {
    kindIcon = 'info';
    colorIcon = 'var(--epods--color-signal-info-icon)';
  }

  return (
    <ToastBW
      ref={ref}
      {...rest}
      kind={undefined}
      overrides={overrides ? mergeOverrides(customOverrides(rest), overrides) : customOverrides(rest)}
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
        {props.children}
        {(props.externalLink || props.link) && (
          <div style={notificationActionStyle}>
            {props.externalLink && (
              <Button
                className={css(props.link ? notificationExternalLinkStyle : {})}
                theme="tertiary"
                onClick={props.externalLink.action ? props.externalLink.action : undefined}
              >
                {props.externalLink.text}
              </Button>
            )}
            {props.link && (
              <Link
                href={props.link.url ? props.link.url : undefined}
                onClick={props.link.action ? props.link.action : undefined}
                tabIndex={0}
              >
                {props.link.text}
              </Link>
            )}
          </div>
        )}
      </div>
    </ToastBW>
  );
});

export const NotificationFooter = styled('div', () => {
  return {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'var(--epods--space-inset-m)',
    width: '100%',
  };
});

import { mergeOverrides } from 'baseui';
import { Toast as ToastBW } from 'baseui/toast';
import React from 'react';
import { StyleObject } from 'styletron-react';
import { styled, useStyletron } from '../../Themes';
import { Button } from '../Button';
import { MIcon } from '../Icon';
import { Link } from '../Link';
import { overrides as customOverrides } from './overrides';
import { notificationActionStyle, notificationExternalLinkStyle, notificationTextStyle } from './styles';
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
  const { overrides, showIcon, __internal, ...rest } = props;
  const textToShow = props.text ? limitText(props.text) : undefined;
  const customIcon = __internal?.customIcon?.();

  let kindIcon = 'chat';
  let colorIcon = 'var(--epods--notification-neutral-icon-color)';

  if (props.theme === 'positive') {
    kindIcon = 'check_circle';
    colorIcon = 'var(--epods--color-signal-success-icon)';
  }

  if (props.theme === 'warning') {
    kindIcon = 'warning';
    colorIcon = 'var(--epods--notification-warning-icon-color)';
  }

  if (props.theme === 'negative') {
    kindIcon = 'feedback_error';
    colorIcon = 'var(--epods--notification-error-icon-color)';
  }
  if (props.theme === 'info') {
    kindIcon = 'info';
    colorIcon = 'var(--epods--notification-info-icon-color)';
  }

  return (
    <ToastBW
      ref={ref}
      {...rest}
      kind={undefined}
      overrides={overrides ? mergeOverrides(customOverrides(rest), overrides) : customOverrides(rest)}
    >
      {showIcon &&
        (customIcon ?? (
          <div>
            <MIcon
              icon={kindIcon}
              color={colorIcon}
              size="medium"
              aria-hidden="true"
              {...__internal?.iconProps}
            ></MIcon>
          </div>
        ))}
      <div style={{ flexGrow: '1' }}>
        {props.title && (
          <div>
            <h4
              className={css({
                marginTop: '0',
                marginBottom: 'var(--epods--notification-title-margin-bottom)',
                color: 'var(--epods--color-text-primary)',
                ...(__internal?.styleOverrides?.titleStyles || {}),
              } as StyleObject)}
            >
              {props.title}
            </h4>
          </div>
        )}
        <span style={notificationTextStyle}>{textToShow}</span>
        {props.children}
        {(props.externalLink || props.link) && (
          <div
            className={css(notificationActionStyle(__internal?.styleOverrides?.notificationActionStyle as StyleObject))}
          >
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
                {...__internal?.linkProps}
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

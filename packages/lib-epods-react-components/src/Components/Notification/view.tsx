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
  notificationLinkStyle,
  notificationTextStyle,
  notificationTitleStyle,
} from './styles';
import { IDummyProps } from './types';

type EpoType = IDummyProps;

export const View = React.forwardRef((props: EpoType, ref: any) => {
  const [css] = useStyletron();
  const { overrides, showIcon, ...rest } = props;
  const limit = 200;
  let textToShow = props.text;
  if (typeof props.text == 'string') {
    if (props.text.length > limit) {
      textToShow = props.text.substring(0, limit) + '...';
    }
  }

  let kindIcon = 'chat';
  let colorIcon = 'var(--epods--color-signal-neutral-icon)';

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

  if (props.theme === 'corp-error') {
    kindIcon = 'error';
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
      overrides={overrides ? mergeOverrides(customOverrides(rest), overrides as any) : customOverrides(rest)}
    >
      {!showIcon && (
        <div>
          <MIcon
            icon={kindIcon}
            color={colorIcon}
            size="var(--epods--notification-icon-size)"
            aria-hidden="true"
          ></MIcon>
        </div>
      )}
      <div style={{ flexGrow: '1', ...!props.title && {alignContent: 'center'} }}>
        {props.title && <div className={css(notificationTitleStyle)}>{props.title}</div>}
        <span style={notificationTextStyle}>{textToShow}</span>
        {props.children && (props.children)}
        {(props.externalLink || props.link) && (
          <div className={css(notificationActionStyle)}>
            {props.externalLink && (
              <Button
                className={css(props.link ? (notificationExternalLinkStyle as any) : undefined)}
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
                className={css(notificationLinkStyle)}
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

export const NotificationFooter = styled('div', ({ $theme }: any) => {
  return {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'var(--epods--space-inset-m)',
    width: '100%',
  };
});

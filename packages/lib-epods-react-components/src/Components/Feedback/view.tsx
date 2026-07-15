import { mergeOverrides, useStyletron } from 'baseui';
import { Toast } from 'baseui/toast';
import React from 'react';
import { MIcon } from '../Icon';
import { Link } from '../Link';
import { StatefulTooltip } from '../Tooltip';
import { overrides as customOverrides } from './overrides';
import {
  fluidBodyContentStyle,
  fluidBodyStyle,
  snackbarBaseStyles,
  snackbarBaseStylesInline,
  snackbarBodyStyle,
  snackbarIconStyle,
  snackbarLinkStyle,
  snackbarTitleStyle,
  staticBodyContentStyle,
  staticBodyContentStyleBlock,
} from './styles';
import { IDummyProps } from './types';

const ICON_PROPS = {
  info: { icon: 'info', color: 'var(--epods--color-signal-info-icon)' },
  positive: { icon: 'check_circle', color: 'var(--epods--color-signal-success-icon)' },
  warning: { icon: 'warning', color: 'var(--epods--color-signal-warning-icon)' },
  negative: { icon: 'feedback_error', color: 'var(--epods--color-signal-error-icon)' },
};

const AUTOMATIC_TITLES = {
  info: 'Information',
  positive: 'Success',
  warning: 'Warning',
  negative: 'Error',
};

const getIconProps = (kind: string) => ICON_PROPS[kind] || ICON_PROPS.info;

const truncateText = (
  text: string,
  title: string,
  linkText: string,
  multiline: boolean | undefined,
  noEllipsis: boolean | undefined
) => {
  const limit = 150 - title.length - linkText.length;
  const isMultiline = multiline || false;
  const hasNoEllipsis = noEllipsis || false;
  return text.length + title.length + linkText.length > 150 && (!isMultiline || (isMultiline && !hasNoEllipsis))
    ? text.substring(0, limit) + '...'
    : text;
};

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
  const {
    kind = 'info',
    theme,
    phantom = false,
    displayTitleOnTooltip,
    overrides,
    hideIcon,
    displayBlock: propDisplayBlock,
    className,
    multiline,
    noEllipsis,
    text,
    title: propTitle,
    link,
    ...rest
  } = props;

  const _kind = theme || kind;
  const displayBlock = phantom ? true : propDisplayBlock;
  const [css] = useStyletron();
  const { icon: kindIcon, color: colorIcon } = getIconProps(_kind);
  const title = displayTitleOnTooltip ? '' : propTitle || AUTOMATIC_TITLES[_kind] + ':';
  const linkText = link?.text || '';
  const truncatedText = truncateText(text, title, linkText, multiline, noEllipsis);
  const mergedOverrides = overrides
    ? mergeOverrides(customOverrides({ ...props, displayBlock, kind: _kind, phantom }), overrides)
    : customOverrides({ ...props, displayBlock, kind: _kind, phantom });

  return (
    <span className={css(displayBlock ? snackbarBaseStylesInline : snackbarBaseStyles)}>
      <div className={className}>
        <Toast ref={ref} {...rest} overrides={mergedOverrides}>
          <div className={css(snackbarBodyStyle)}>
            {!hideIcon && (
              <div className={css(noEllipsis ? { ...snackbarIconStyle, alignSelf: 'baseline' } : snackbarIconStyle)}>
                {displayTitleOnTooltip || typeof text !== 'string' ? (
                  <StatefulTooltip placement="bottom" ignoreBoundary content={propTitle || AUTOMATIC_TITLES[_kind]}>
                    <MIcon tabindex="0" icon={kindIcon} color={colorIcon} size={'var(--epods--feedback-icon-size)'} />
                  </StatefulTooltip>
                ) : (
                  <MIcon
                    icon={kindIcon}
                    color={colorIcon}
                    size={'var(--epods--feedback-icon-size)'}
                    aria-hidden="true"
                  />
                )}
              </div>
            )}
            <div className={css(fluidBodyContentStyle)}>
              {typeof text === 'string' ? (
                <div className={css(multiline ? {} : fluidBodyStyle)}>
                  {!displayTitleOnTooltip && <span className={css(snackbarTitleStyle)}>{title}</span>}
                  {truncatedText}
                </div>
              ) : (
                <div>{text}</div>
              )}
            </div>
            <div className={`${css(staticBodyContentStyle)} ${props.linkOnFooter && css(staticBodyContentStyleBlock)}`}>
              <div className={css(snackbarLinkStyle)}>
                {link?.url && <Link href={link.url}>{link.text}</Link>}
                {link?.action && <Link onClick={link.action}>{link.text}</Link>}
              </div>
            </div>
            {props.children}
          </div>
        </Toast>
      </div>
    </span>
  );
});

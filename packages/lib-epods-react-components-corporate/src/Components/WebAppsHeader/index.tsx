import React from 'react';
import { WebAppsHeaderProps } from './types';
import { useStyletron } from '../../Themes';
import { MenuButton } from './MenuButton';
import { EpoLogo } from './assets/EpoLogo';
import { ButtonWrap } from './utils/ButtonWrap';

// TODOs
// add part and data

export { SearchButton } from './subcomponents/SearchButton';

export const WebAppsHeader = React.forwardRef((props: WebAppsHeaderProps, ref) => {
  const {
    buttonSection,
    children,
    className,
    isMenuOpened,
    onLogoClick,
    onlyDesktopButtonSection,
    onMenuButtonClick,
    onTitleClick,
    title,
    menuButtonLabel,
    ...rest
  } = props;
  const [css] = useStyletron();

  return (
    <div
      className={`${className} ${css({
        display: 'flex',
        width: '100%',
        backgroundColor: 'var(--epods--color-bg)',
        minHeight: '68px',
      })}`}
      {...rest}
      ref={ref}
    >
      <div
        className={`${className} ${css({
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100%',
        })}`}
      >
        <div
          className={css({
            flexGrow: '1',
            paddingTop: '8px',
            paddingBottom: '8px',
            paddingLeft: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
          })}
        >
          <MenuButton label={menuButtonLabel} isOpen={isMenuOpened} onClick={() => onMenuButtonClick()} />
          <Logo onClick={onLogoClick} />
        </div>
        <div
          className={css({
            flexGrow: '0',
            backgroundColor: 'var(--epods--color-corporate-brand-red)',
            width: '100%',
            height: '4px',
          })}
        ></div>
      </div>
      <div
        className={`${className} ${css({
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100%',
          flexGrow: '1',
        })}`}
      >
        <div
          className={css({
            flexGrow: '1',
            paddingTop: '8px',
            paddingBottom: '8px',
            paddingLeft: '16px',
            paddingRight: '16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          })}
        >
          <Title title={title} onClick={onTitleClick} />
          <div
            className={css({
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            })}
          >
            <div
              className={css({
                gap: '8px',
                display: 'flex',
                alignItems: 'center',
              })}
            >
              {buttonSection}
            </div>
            <div
              className={css({
                display: 'none',
                '@media screen and (min-width: 768px)': {
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                },
              })}
            >
              {onlyDesktopButtonSection}
            </div>
          </div>
        </div>
        <div
          className={css({
            flexGrow: '0',
            backgroundColor: 'var(--epods--color-corporate-brand-grey)',
            width: '100%',
            height: '4px',
          })}
        ></div>
      </div>
    </div>
  );
});

const Title = (props) => {
  const [css] = useStyletron();
  const { onClick, title } = props;

  return onClick ? (
    <ButtonWrap onClick={onClick}>
      <div
        className={css({
          fontSize: '15px',
          lineHeight: '130%',
          textTransform: 'uppercase',
          color: 'var(--epods--color-corporate-cool-grey-15)',
        })}
      >
        {title}
      </div>
    </ButtonWrap>
  ) : (
    <div
      className={css({
        fontSize: '15px',
        lineHeight: '130%',
        textTransform: 'uppercase',
        color: 'var(--epods--color-corporate-cool-grey-15)',
      })}
    >
      {title}
    </div>
  );
};

const Logo = (props) => {
  const { onClick } = props;

  return onClick ? (
    <ButtonWrap label="logo" onClick={onClick}>
      <EpoLogo size="48px" />
    </ButtonWrap>
  ) : (
    <EpoLogo size="48px" />
  );
};

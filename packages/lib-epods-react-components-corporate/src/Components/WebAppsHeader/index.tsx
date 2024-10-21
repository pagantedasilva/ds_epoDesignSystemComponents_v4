import React from 'react';
import { WebAppsHeaderProps } from './types';
import { useStyletron } from '../../Themes';
import { MenuButton } from './MenuButton';
import { EpoLogo } from './assets/EpoLogo';

// TODOs
// Add passing classname
// add part and data

export const WebAppsHeader = React.forwardRef((props: WebAppsHeaderProps, ref) => {
  const { children, className, buttonSection, isMenuOpened, onMenuButtonClick, ...rest } = props;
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
          backgroundColor: 'red',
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
          <MenuButton isOpen={isMenuOpened} onClick={() => onMenuButtonClick()} />
          <EpoLogo size="48px" />
        </div>
        <div className={css({ flexGrow: '0', backgroundColor: 'orange', width: '100%', height: '4px' })}></div>
      </div>
      <div
        className={`${className} ${css({
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: 'green',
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
          <div
            className={css({
              fontSize: '15px',
              lineHeight: '130%',
              textTransform: 'uppercase',
              color: 'var(--epods--color-corporate-cool-grey-15)',
            })}
          >
            Service name
          </div>
          <div
            className={css({
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            })}
          >
            <div
              className={css({
                display: 'none',
                '@media screen and (min-width: 768px)': {
                  display: 'flex',
                  alignItems: 'center',
                },
              })}
            >
              Hide on mobile section
            </div>
            <div
              className={css({
                display: 'flex',
                alignItems: 'center',
              })}
            >
              {buttonSection}
            </div>
          </div>
        </div>
        <div className={css({ flexGrow: '0', backgroundColor: 'black', width: '100%', height: '4px' })}></div>
      </div>
    </div>
  );
});

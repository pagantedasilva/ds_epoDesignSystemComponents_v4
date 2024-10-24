import React from 'react';
import { useStyletron } from '../../Themes';
import * as meta from '../../meta-data.json';
import {
  leftBarStyles,
  leftContentStyles,
  leftSectionStyles,
  rightBarStyles,
  rightButtonsStyles,
  rightContentStyles,
  rightDesktopButtonsStyles,
  rightSectionStyles,
  wrapperStyles,
} from './styles';
import { Logo } from './subcomponents/Logo';
import { MenuButton } from './subcomponents/MenuButton';
import { Title } from './subcomponents/Title';
import { WebAppsHeaderProps } from './types';

export { SearchButton } from './subcomponents/SearchButton';

export const WebAppsHeader = React.forwardRef((props: WebAppsHeaderProps, ref) => {
  const {
    buttonSection,
    className,
    isMenuOpened,
    menuButtonLabel,
    onLogoClick,
    onlyDesktopButtonSection,
    onMenuButtonClick,
    onTitleClick,
    title,
    overrides,
    children,
    ...rest
  } = props;

  const [css] = useStyletron();

  return (
    <div
      className={`${className || ''} ${css(wrapperStyles)}`}
      {...rest}
      ref={ref}
      data-epo={`epo-webappsheader-${meta.version}`}
      {...{ part: `epo-webappsheader-${meta.version}` }}
    >
      <div className={`${css(leftSectionStyles)}`}>
        <div className={css(leftContentStyles)}>
          {overrides?.MenuButton?.component() || (
            <MenuButton label={menuButtonLabel} isOpen={isMenuOpened} onClick={() => onMenuButtonClick()} />
          )}
          {overrides?.Logo?.component?.() || <Logo onClick={onLogoClick} />}
        </div>
        <div className={css(leftBarStyles)} />
      </div>
      <div className={`${css(rightSectionStyles)}`}>
        <div className={css(rightContentStyles)}>
          {overrides?.Title?.component?.() || <Title title={title} onClick={onTitleClick} />}
          {children}
          <div className={css(rightButtonsStyles)}>
            <div className={css(rightButtonsStyles)}>{buttonSection}</div>
            <div className={css(rightDesktopButtonsStyles)}>{onlyDesktopButtonSection}</div>
          </div>
        </div>
        <div className={css(rightBarStyles)}></div>
      </div>
    </div>
  );
});

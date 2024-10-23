import React from 'react';
import { useStyletron } from '../../Themes';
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
    <div className={`${className || ''} ${css(wrapperStyles)}`} {...rest} ref={ref}>
      <div className={`${css(leftSectionStyles)}`}>
        <div className={css(leftContentStyles)}>
          <MenuButton label={menuButtonLabel} isOpen={isMenuOpened} onClick={() => onMenuButtonClick()} />
          <Logo onClick={onLogoClick} />
        </div>
        <div className={css(leftBarStyles)} />
      </div>
      <div className={`${css(rightSectionStyles)}`}>
        <div className={css(rightContentStyles)}>
          <Title title={title} onClick={onTitleClick} />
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

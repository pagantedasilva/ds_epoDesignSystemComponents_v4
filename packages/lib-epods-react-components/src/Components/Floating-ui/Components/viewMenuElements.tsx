import React from 'react';
import { useStyletron } from 'styletron-react';
import { MIcon } from '../../Icon';
import { menuItemRootStyles, menuItemContentStyles, menuItemLabelStyles, menuSeparatorStyles } from '../styles';
import { RootMenuContext } from '../';

export const MenuItem = (props: any) => {
  const [css] = useStyletron();
  const { label, icon, disabled, isNested, size = 'default' } = props;

  const rootMenuContext = React.useContext(RootMenuContext);
  const { stylesOverrides } = rootMenuContext;
  const {
    menuItemRootStyles: menuItemRootStylesOverrides = {},
    menuItemContentStyles: menuItemContentStylesOverrides = {},
    menuItemLabelStyles: menuItemLabelStylesOverrides = {},
  } = stylesOverrides ?? {};

  return (
    <div className={css(menuItemRootStyles(disabled, menuItemRootStylesOverrides))}>
      <div className={css(menuItemContentStyles(menuItemContentStylesOverrides))}>
        {icon && <MIcon icon={icon} />}
        <div className={css(menuItemLabelStyles(size, menuItemLabelStylesOverrides))}>{label}</div>
      </div>
      {isNested && <MIcon icon={'keyboard_arrow_right'} />}
    </div>
  );
};

export const MenuSeparator = () => {
  const [css] = useStyletron();
  const rootMenuContext = React.useContext(RootMenuContext);
  const { stylesOverrides } = rootMenuContext;
  const { menuSeparatorStyles: menuSeparatorStylesOverrides = {} } = stylesOverrides ?? {};

  return <hr className={css(menuSeparatorStyles(menuSeparatorStylesOverrides))} />;
};

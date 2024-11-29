import React from 'react';
import { useStyletron } from 'styletron-react';
import { MIcon } from '../../Icon';
import { MenuItemRootStyles, MenuItemContentStyles, MenuItemLabelStyles, menuSeparatorStyles } from '../styles';

export const MenuItem = (props: any) => {
  const [css] = useStyletron();
  const { label, icon, disabled, isNested, size = 'default' } = props;

  return (
    <div className={css(MenuItemRootStyles(disabled))}>
      <div className={css(MenuItemContentStyles)}>
        {icon && <MIcon icon={icon} />}
        <div className={css(MenuItemLabelStyles(size))}>{label}</div>
      </div>
      {isNested && <MIcon icon={'keyboard_arrow_right'} />}
    </div>
  );
};

export const MenuSeparator = () => {
  const [css] = useStyletron();
  return <hr className={css(menuSeparatorStyles)} />;
};

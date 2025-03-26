import React from 'react';
import { useStyletron } from 'styletron-react';
import { MIcon } from '../../Icon';
import {
  menuItemRootStyles as menuItemRootStylesCss,
  menuItemContentStyles as menuItemContentStylesCss,
  menuItemLabelStyles as menuItemLabelStylesCss,
  menuSeparatorStyles,
} from '../styles';
import { RootMenuContext } from '../';

export const MenuItem = (props: any) => {
  const [css] = useStyletron();
  const { item, isNested, size = 'default' } = props;
  const { label, icon, disabled, itemStylesOverrides = {} } = item;

  const { menuItemRootStyles, menuItemContentStyles, menuItemLabelStyles } = itemStylesOverrides;

  const rootMenuContext = React.useContext(RootMenuContext);
  const { stylesOverrides } = rootMenuContext;
  const {
    menuItemRootStyles: globalItemRootStylesOverrides = {},
    menuItemContentStyles: globalItemContentStylesOverrides = {},
    menuItemLabelStyles: globalItemLabelStylesOverrides = {},
  } = stylesOverrides ?? {};

  const inputContainerRef = React.useRef<HTMLDivElement | null>(null);

  // Forces to focus in the first input element
  React.useEffect(() => {
    const container = inputContainerRef.current;
    if (container) {
      setTimeout(() => {
        const inputElement = container.querySelector('input');
        if (inputElement) {
          inputElement.focus();
        }
      }, 50);
    }
  }, []);

  return (
    <div className={css(menuItemRootStylesCss(disabled, globalItemRootStylesOverrides, menuItemRootStyles))}>
      <div className={css(menuItemContentStylesCss(globalItemContentStylesOverrides, menuItemContentStyles))}>
        {icon && <MIcon icon={icon} />}
        <div
          ref={inputContainerRef}
          className={css(menuItemLabelStylesCss(size, globalItemLabelStylesOverrides, menuItemLabelStyles))}
        >
          {label}
        </div>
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

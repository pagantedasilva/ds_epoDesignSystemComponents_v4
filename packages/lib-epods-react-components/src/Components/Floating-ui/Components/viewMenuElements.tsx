import React, { ReactNode } from 'react';
import { useStyletron } from 'styletron-react';
import { MIcon, isDSIcon } from '../../Icon';
import {
  menuItemRootStyles as menuItemRootStylesCss,
  menuItemContentStyles as menuItemContentStylesCss,
  menuItemLabelStyles as menuItemLabelStylesCss,
  menuSeparatorStyles,
} from '../styles';
import { RootMenuContext } from '../';
import { IStylesOverrides, SeparatorOptions } from '../types';

export const MenuItem = (props: any) => {
  const [css] = useStyletron();
  const { item, isNested, size = 'default' } = props;
  const { label, icon, disabled, itemStylesOverrides = {}, displayNestedIcon = true } = item;

  const { menuItemRootStyles, menuItemContentStyles, menuItemLabelStyles } = itemStylesOverrides;

  const rootMenuContext = React.useContext(RootMenuContext);
  const { stylesOverrides, isMenuOpen } = rootMenuContext;
  const {
    menuItemRootStyles: globalItemRootStylesOverrides = {},
    menuItemContentStyles: globalItemContentStylesOverrides = {},
    menuItemLabelStyles: globalItemLabelStylesOverrides = {},
  } = stylesOverrides ?? {};

  const inputContainerRef = React.useRef<HTMLDivElement | null>(null);

  const renderIcon = (icon: ReactNode | string) =>
    typeof icon === 'string' ? isDSIcon(icon) && <MIcon icon={icon} /> : icon;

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

  const renderLabel = () => {
    if (typeof label === 'function') {
      const LabelComponent = label;
      return <LabelComponent />;
    }

    return label;
  };

  return (
    <div
      className={css(
        menuItemRootStylesCss(disabled, globalItemRootStylesOverrides, menuItemRootStyles, item, isMenuOpen)
      )}
    >
      <div className={css(menuItemContentStylesCss(globalItemContentStylesOverrides, menuItemContentStyles))}>
        {renderIcon(icon)}
        <div
          role="toolbar"
          ref={inputContainerRef}
          className={css(menuItemLabelStylesCss(size, globalItemLabelStylesOverrides, menuItemLabelStyles))}
          onFocus={(e) => {
            e.stopPropagation();
          }}
        >
          {renderLabel()}
        </div>
      </div>
      {isNested && displayNestedIcon && <MIcon icon={'keyboard_arrow_right'} />}
    </div>
  );
};

export const MenuSeparator = ({
  itemStylesOverrides,
  separator = { enabled: true, orientation: 'horizontal' },
}: {
  itemStylesOverrides?: IStylesOverrides;
  separator?: SeparatorOptions;
}) => {
  const [css] = useStyletron();
  const rootMenuContext = React.useContext(RootMenuContext);
  const { stylesOverrides } = rootMenuContext;
  const { menuSeparatorStyles: menuSeparatorStyleGlobalOverrides = {} } = stylesOverrides ?? {};

  if (!separator.enabled) {
    return;
  }

  if (separator.orientation === 'vertical') {
    return (
      <div
        className={css(
          menuSeparatorStyles(
            menuSeparatorStyleGlobalOverrides,
            itemStylesOverrides?.menuSeparatorStyles,
            separator.orientation
          )
        )}
      ></div>
    );
  }

  return (
    <hr
      className={css(
        menuSeparatorStyles(
          menuSeparatorStyleGlobalOverrides,
          itemStylesOverrides?.menuSeparatorStyles,
          separator.orientation
        )
      )}
    />
  );
};

import React from 'react';
import { useStyletron } from 'styletron-react';
import { checkboxItemStyles, radioItemStyles } from '../styles';
import { Radio } from '../../Radio';
import { Checkbox } from './Checkbox';
import { checkboxOverrides } from '../helpers/checkboxOverrides';

export const ItemLabel = ({
  item,
  children,
  type,
  onItemSelect,
  isHighlighted,
  lastKeyPressed,
  setLastKeyPressed,
  checkboxOverrides: customCheckboxOverrides,
}) => {
  const [css] = useStyletron();
  const { checked, value } = item;
  const itemLabelRef = React.useRef<HTMLDivElement>(null);
  const _checkboxOverrides =
    typeof customCheckboxOverrides === 'object' ? customCheckboxOverrides : customCheckboxOverrides?.(item);

  const handleChange = (e: React.SyntheticEvent) => {
    e.stopPropagation();
    onItemSelect?.({ item: item });
  };

  // Synchronize focus and isHighlighted state for multi-level filter
  React.useEffect(() => {
    const focusableElement = itemLabelRef.current?.querySelector("[tabindex='0']") as HTMLInputElement;
    if (isHighlighted && type === 'multi-level') {
      if (focusableElement) {
        focusableElement.focus();
      } else {
        itemLabelRef.current?.focus();
      }
    }
  }, [isHighlighted]);

  return (
    <div
      className={css(checkboxItemStyles(false))}
      tabIndex={lastKeyPressed !== 'Tab' ? 0 : -1}
      ref={itemLabelRef}
      onKeyDown={(e) => setLastKeyPressed(e.key)}
    >
      {type === 'radio' ? (
        <div className={css(radioItemStyles)}>
          <Radio checked={checked} value={value} onChange={handleChange} />
          {children}
        </div>
      ) : (
        <Checkbox
          checked={checked}
          onChange={handleChange}
          overrides={checkboxOverrides(handleChange)}
          customOverrides={_checkboxOverrides}
        >
          {children}
        </Checkbox>
      )}
    </div>
  );
};

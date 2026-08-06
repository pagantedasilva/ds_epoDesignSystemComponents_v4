import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import React, { SyntheticEvent } from 'react';
import { Badge } from '../../Badge';
import { useStyletron } from 'styletron-react';
import { checkboxItemStyles, subItemLabelWrapperStyles } from '../styles';
import { CheckboxItem, MultiLevelFilterProps } from '../types';
import { Checkbox } from './Checkbox';
import { checkboxOverrides } from '../helpers/checkboxOverrides';

export const SubItemLabel = ({
  item,
  onItemSelect,
  isHighlighted,
  parentCheckboxHandler,
  lastKeyPressed,
  setLastKeyPressed,
  checkboxOverrides: customCheckboxOverrides,
}: {
  item: CheckboxItem;
  onItemSelect: ((item: any) => void) | undefined;
  isHighlighted: boolean;
  lastKeyPressed: string | null;
  setLastKeyPressed: React.Dispatch<React.SetStateAction<string | null>>;
} & Pick<MultiLevelFilterProps, 'parentCheckboxHandler' | 'checkboxOverrides'>) => {
  const [subItemsOpen, setSubItemsOpen] = React.useState<boolean>(false);
  const [currentTarget, setCurrentTarget] = React.useState<'subItem' | 'label' | null>();
  const [css] = useStyletron();
  const { subItems = [], label, checked = false } = item;

  const selectedSubItems = subItems.filter((item) => item.checked).length;
  const isIndeterminate = selectedSubItems !== subItems.length && selectedSubItems > 0;
  const isChecked = !isIndeterminate && selectedSubItems === subItems.length;

  const subItemsRef = React.useRef<HTMLDivElement | null>(null);
  const wrapperRef = React.useRef<HTMLDivElement | null>(null);

  const _checkboxOverrides =
    typeof customCheckboxOverrides === 'object' ? customCheckboxOverrides : customCheckboxOverrides?.(item);

  const focusMainParent = (key?: string) => {
    const listElement = wrapperRef.current?.parentNode;
    const parentElement = listElement?.parentNode as HTMLElement;
    const currentElementIndex = Array.from(parentElement.childNodes).indexOf(listElement as Element);

    if (key === 'ArrowUp' && currentElementIndex === 0) {
      return;
    }

    if (key === 'ArrowDown' && currentElementIndex === parentElement.childNodes.length - 1) {
      return;
    }

    if (parentElement) {
      parentElement?.focus();
    }
  };

  const toggleSubItemsOpen = () => {
    setSubItemsOpen(!subItemsOpen);
  };

  const handleParentCheckbox = (e: SyntheticEvent | KeyboardEvent) => {
    e.stopPropagation();
    parentCheckboxHandler?.(e as SyntheticEvent, item);
  };

  const handleSubItemsNavigation = (e: React.KeyboardEvent<HTMLDivElement>) => {
    setLastKeyPressed(e.key);

    const wrapperChildren = wrapperRef.current?.children;
    const focusableChildren =
      wrapperChildren &&
      ((wrapperChildren?.length > 1
        ? [wrapperChildren[0]].concat(Array.from(wrapperChildren[1]?.children))
        : [wrapperChildren[0]]) as HTMLElement[]);
    const focusedElement = focusableChildren?.find(
      (el) => el === document.activeElement || el.contains(e.target as HTMLElement)
    );

    if (focusableChildren && focusedElement) {
      const focusedElementIndex = focusableChildren.indexOf(focusedElement);
      if (e.key === ' ') {
        e.stopPropagation();
        return;
      }
      if (e.key === 'ArrowDown') {
        if (focusedElementIndex === focusableChildren.length - 1) {
          focusMainParent(e.key);
          return;
        }
        e.stopPropagation();
        focusableChildren[focusedElementIndex + 1].focus();
      }

      if (e.key === 'ArrowUp') {
        if (focusedElementIndex === 0) {
          focusMainParent(e.key);
          return;
        }
        e.stopPropagation();
        focusableChildren[focusedElementIndex - 1].focus();
      }
    }
  };

  React.useEffect(() => {
    const firstChildWrapper = wrapperRef.current?.children[0] as HTMLElement;
    if (isHighlighted && (!currentTarget || currentTarget === 'label')) {
      firstChildWrapper.focus();
    }
  }, [isHighlighted]);

  return (
    <div className="w-100" ref={wrapperRef} onKeyDown={handleSubItemsNavigation} onMouseLeave={() => focusMainParent()}>
      <div
        role="button"
        tabIndex={0}
        className={css(checkboxItemStyles(true))}
        onKeyDown={(e) => {
          setLastKeyPressed(e.key);

          if (e.key === ' ') {
            e.stopPropagation();
            toggleSubItemsOpen();
          }

          if (e.key === 'Enter') {
            handleParentCheckbox(e);
          }
        }}
        onMouseOver={(e) => {
          setCurrentTarget('label');
          e.currentTarget.focus();
        }}
        onClick={toggleSubItemsOpen}
      >
        <Checkbox
          isIndeterminate={isIndeterminate}
          checked={isChecked}
          onChange={handleParentCheckbox}
          overrides={{
            Root: {
              style: {
                ...checkboxOverrides().Root.style,
              },
              props: {
                onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => {
                  setLastKeyPressed(e.key);

                  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                    e.stopPropagation();
                    handleSubItemsNavigation(e);
                  }

                  if (e.key === ' ' || e.key === 'Enter') {
                    e.preventDefault();
                    handleParentCheckbox(e);
                  }
                },
              },
            },
            Label: {
              props: {
                onClick: (e: React.SyntheticEvent<HTMLDivElement>) => e.stopPropagation(),
              },
            },
          }}
          customOverrides={_checkboxOverrides}
        >
          {label}
        </Checkbox>
        <div
          className={css({
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--epods--space-inset-xs2)',
          })}
        >
          {!!selectedSubItems && <Badge theme="blue">{selectedSubItems}</Badge>}
          <MIcon icon="keyboard_arrow_down" />
        </div>
      </div>

      {subItemsOpen && (
        <div className={css(subItemLabelWrapperStyles)} ref={subItemsRef}>
          {subItems.map((subItem) => {
            const { checked, label, id } = subItem;
            const handleCheckbox = (e: SyntheticEvent | KeyboardEvent) => {
              e.stopPropagation();
              onItemSelect?.({ item: subItem });
            };

            return (
              <div
                role="button"
                key={id}
                tabIndex={lastKeyPressed !== 'Tab' ? 0 : -1}
                onKeyDown={(e) => {
                  setLastKeyPressed(e.key);
                  if (e.key === 'Enter') {
                    handleCheckbox(e);
                  }
                }}
                onMouseOver={(e) => {
                  setCurrentTarget('subItem');
                  e.currentTarget.focus();
                }}
                onClick={handleCheckbox}
                className={css(checkboxItemStyles(true))}
                onFocus={(e) => (e.target.querySelector("[tabindex='0']") as HTMLInputElement)?.focus()}
              >
                <Checkbox
                  checked={checked}
                  onChange={handleCheckbox}
                  overrides={checkboxOverrides(handleCheckbox)}
                  customOverrides={_checkboxOverrides}
                >
                  {label}
                </Checkbox>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

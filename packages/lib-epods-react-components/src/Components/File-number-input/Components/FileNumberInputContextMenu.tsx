import React, { useState, useMemo, forwardRef, useImperativeHandle } from 'react';

import { PLACEMENT } from 'baseui/popover';

import { useStyletron } from '../../../Themes';

import { Button } from '../../Button';
import { Popover } from '../../Popover';
import { MIcon } from '../../Icon';
import { MoreVert } from '../../../Icons/MoreVert';

import { borderRadius } from '../../../Utilities/utils/Theming';

import { cssStyleBySize, itemFileNumberInputStyling } from '../styles';
import { LayerTooltip } from '../../Layer';
import { SIZE as ButtonSizeType } from '../../Button/types';
import { pointerCursor } from 'src/Components/Dossier-input/styles';
import { cornersOfRectangle } from '@dnd-kit/core/dist/utilities/algorithms/helpers';

const FileNumberInputContextMenu = forwardRef((props: { items: any; size: string; disabled: boolean }, ref) => {
  const popoverRef = React.useRef<any>(null);
  const [css]: any = useStyletron();
  const { items, size = 'default', disabled } = props;

  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [enabledHighlightedIndex, setEnabledHighlightedIndex] = useState(-1);
  const [isContextMenuOpen, setIsContextMenuOpen] = useState(false);
  const buttonSize = ButtonSizeType[size];

  useImperativeHandle(ref, () => {
    return {
      closeMoreActionsPopover() {
        /**
         * Close menu from parent
         */
        closeContextMenuAndResetIndex();
      },
    };
  }, []);

  /**
   * We need internal highlight index because some items might be disabled.
   * The highlight should happen only for enabled items
   */
  const internalHightlightedIndexArray = useMemo(() => {
    let i = 0;
    let result: number[] = [];
    items.forEach((item, index) => {
      if (!item.disabled) {
        result[i] = index;
        i++;
      }
    });

    return result;
  }, [items]);

  const closeContextMenuAndResetIndex = () => {
    setIsContextMenuOpen(false);
    setHighlightedIndex(-1);
    setEnabledHighlightedIndex(-1);
  };

  const openContextMenu = (event) => {
    if (disabled) {
      event.preventDefault();
      return;
    }

    setIsContextMenuOpen(!isContextMenuOpen);
    setHighlightedIndex(0);
    setEnabledHighlightedIndex(0);
  };

  return (
    <Popover
      focusLock={false}
      autoFocus={false}
      popoverMargin={4}
      className={css({
        width: '180px',
        padding: '0px',
        marginTop: 'var(--epods--space-inset-s)',
        boxShadow: 'var(--epods--box-shadow-third-bottom)',
      })}
      overrides={{
        Body: {
          style: {
            boxShadow: 'var(--epods--box-shadow-third-bottom)',
            ...borderRadius('var(--epods--border-radius)'),
          },
        },
        Inner: {
          style: () => {
            return {
              ...borderRadius('var(--epods--border-radius)'),
            };
          },
        },
      }}
      placement={PLACEMENT.bottomLeft}
      size={size}
      inverted
      isOpen={isContextMenuOpen}
      onClick={openContextMenu}
      onClickOutside={closeContextMenuAndResetIndex}
      onEsc={closeContextMenuAndResetIndex}
      content={() => {
        return (
          <ul
            className={'m-0 p-0 ' + css({ listStyleType: 'none' })}
            onClick={(event) => {
              const target = event.target as HTMLLIElement;
              const dataIdAtribute = target.getAttribute('data-id');

              if (!dataIdAtribute) return;
              const selectedItem = items.find((item) => item.id === dataIdAtribute);

              if (!selectedItem) return;

              if (selectedItem.disabled) {
                event.preventDefault();
              } else {
                if (selectedItem.onItemSelect) {
                  selectedItem.onItemSelect();
                  if (selectedItem.closeOnSelect) {
                    closeContextMenuAndResetIndex();
                  }
                }

                if (selectedItem.href) {
                  window.open(selectedItem.href);
                }
              }
            }}
          >
            {items.map((item, index) => {
              const flexJustifyItems = item.iconAfter ? ' justify-content-between' : '';

              return (
                <li
                  data-id={item.id}
                  key={item.label + item.href}
                  tabIndex={-1}
                  className={`d-flex px-s py-xxs align-items-center ${flexJustifyItems} ${css({
                    color: item.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)',
                    ...borderRadius('var(--epods--border-radius)'),
                    ...cssStyleBySize(size),
                    ...itemFileNumberInputStyling,
                    borderColor: 'transparent',
                    borderWidth: '1px',
                    borderStyle: 'solid',
                    backgroundColor: highlightedIndex === index ? 'var(--epods--color-bg-active)' : 'transparent',
                    fontFamily: 'var(--epods--font-base)',
                    cursor: item.disabled ? 'default' : 'pointer',
                    ':hover': {
                      outline: item.disabled ? '1px solid transparent' : '1px solid var(--epods--color-border-active)',
                      outlineOffset: '-1px',
                    },
                  })}`}
                >
                  {item.iconBefore && (
                    <MIcon
                      icon={item.iconBefore}
                      size="var(--epods--icon-size-small)"
                      color="var(--epods--color-text-primary)"
                      title={item.icon}
                      className={css({
                        paddingRight: 'var(--epods--space-inset-s)',
                        color: item.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)',
                      })}
                    />
                  )}
                  {item.label}
                  {item.iconAfter && (
                    <MIcon
                      icon={item.iconAfter}
                      size="var(--epods--icon-size-small)"
                      color="var(--epods--color-text-primary)"
                      title={item.icon}
                      className={css({
                        paddingRight: 'var(--epods--space-inset-s)',
                        color: item.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)',
                      })}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        );
      }}
      mountNode={popoverRef.current}
      showArrow={false}
    >
      <div>
        <LayerTooltip
          placement="auto"
          triggerType="hover"
          mouseTooltipLifetime={1000}
          mouseTooltipDelay={2000}
          content="More actions"
        >
          <Button
            tabIndex={0}
            data-testid="epo-file-input-context-menu"
            aria-expanded={isContextMenuOpen}
            isSelected={isContextMenuOpen}
            aria-label="More actions"
            aria-disabled={true}
            // disabled={disabled}
            size={buttonSize}
            className={
              `force-square-height-based ml-xs ` +
              css({
                cursor: disabled ? 'not-allowed' : 'default',
                pointerEvents: disabled ? 'none' : 'auto',
                color: disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)',
              })
            }
            theme="tertiary-phantom"
            endEnhancer={() => <MoreVert size="small" title="Open menu" />}
            onKeyDown={(event: React.KeyboardEvent<HTMLButtonElement>) => {
              /**
               * Open ctx menu with arrow down/up
               */
              if (!isContextMenuOpen && ['ArrowDown', 'ArrowUp'].includes(event.code)) {
                openContextMenu(event);
              }

              if (isContextMenuOpen && ['Enter', 'NumpadEnter', 'Space'].includes(event.code)) {
                if (items[highlightedIndex].onItemSelect) {
                  items[highlightedIndex].onItemSelect();
                }
                return;
              }

              if (isContextMenuOpen && ['ArrowDown', 'ArrowUp'].includes(event.code)) {
                let newIndex = enabledHighlightedIndex + (event.code === 'ArrowDown' ? 1 : -1);

                if (newIndex < 0) {
                  newIndex = internalHightlightedIndexArray.length - 1;
                }
                if (newIndex >= internalHightlightedIndexArray.length) {
                  newIndex = 0;
                }

                if (newIndex >= 0 && newIndex < internalHightlightedIndexArray.length) {
                  setEnabledHighlightedIndex(newIndex);
                  setHighlightedIndex(internalHightlightedIndexArray[newIndex]);
                }
              }
            }}
          />
        </LayerTooltip>
        <span ref={popoverRef}></span>
      </div>
    </Popover>
  );
});

export default FileNumberInputContextMenu;

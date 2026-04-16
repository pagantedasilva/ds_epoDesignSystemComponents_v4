import React from 'react';
import { ContextMenuListProps } from '../types';
import { ComponentWrapper, HTML_ELEMENTS_MAP } from '../../../Utilities/components/ComponentWrapper';

export const ContextMenuList: React.FC<ContextMenuListProps> = ({
  isOpen,
  items,
  highlightedIndex,
  enabledHighlightedIndex,
  internalHighlightedIndexArray,
  setHighlightedIndex,
  setEnabledHighlightedIndex,
  closeContextMenuAndResetIndex,
  onSelect,
  className,
  children,
}) => {
  const selectedItem = items[highlightedIndex];

  const select = () => {
    if (!selectedItem) return;

    selectedItem.onItemSelect?.();

    if (selectedItem.closeOnSelect) {
      closeContextMenuAndResetIndex();
    }

    if (selectedItem.href) {
      window.open(selectedItem.href);
    }
  };

  const navigate = (direction: 1 | -1) => {
    let newIndex = enabledHighlightedIndex + direction;

    if (newIndex < 0) {
      newIndex = internalHighlightedIndexArray.length - 1;
    }

    if (newIndex >= internalHighlightedIndexArray.length) {
      newIndex = 0;
    }

    if (newIndex >= 0 && newIndex < internalHighlightedIndexArray.length) {
      setEnabledHighlightedIndex(newIndex);
      setHighlightedIndex(internalHighlightedIndexArray[newIndex]);
    }
  };

  const keyMap: Record<string, () => void> = {
    Enter: select,
    NumpadEnter: select,
    Space: select,
    ArrowDown: () => navigate(1),
    ArrowUp: () => navigate(-1),
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
    if (!isOpen) return;

    keyMap[event.code]?.();
  };

  return (
    <ComponentWrapper
      $as={HTML_ELEMENTS_MAP.UL}
      tabIndex={0}
      style={{ outline: 'none' }}
      onKeyDown={handleKeyDown}
      className={'m-0 p-0 ' + className}
      onClick={onSelect}
    >
      {children}
    </ComponentWrapper>
  );
};

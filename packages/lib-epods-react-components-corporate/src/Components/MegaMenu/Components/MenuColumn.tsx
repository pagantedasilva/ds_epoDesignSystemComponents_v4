import React, { useRef, forwardRef, useImperativeHandle, useState } from 'react';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import MegaMenuItem from './MegaMenuItem';
import { TMegaMenuItem } from '../types';
import { menuContainerStyle } from '../styles';

export type MenuColumnProps = {
  items: TMegaMenuItem[];
  onItemClick?: (item: TMegaMenuItem) => void;
  className?: string;
  selectedId?: string | number | null;
  onMoveLeft?: () => void;
  onMoveRight?: (item) => void;
  onEscape?: () => void;
};

export type MenuColumnRef = {
  focusFirst: () => void;
  focusSelected: () => void;
};

export const MenuColumn = forwardRef<MenuColumnRef, MenuColumnProps>(
  ({ items, onItemClick, selectedId, className, onMoveLeft, onMoveRight, onEscape }, ref) => {
    const [css] = useStyletron();
    const defaultMenuStyling = css(menuContainerStyle);
    const itemRefs = useRef<(HTMLElement | null)[]>([]);

    const [activeIndex, setActiveIndex] = useState(() => {
      const index = items.findIndex((i) => i.id === selectedId);
      return index >= 0 ? index : 0;
    });

    useImperativeHandle(ref, () => ({
      focusFirst() {
        setActiveIndex(0);
        itemRefs.current[0]?.focus();
      },

      focusSelected() {
        const index = items.findIndex((i) => i.id === selectedId);
        if (index >= 0) {
          setActiveIndex(index);
          itemRefs.current[index]?.focus();
        }
      },
    }));

    const handleItemKeyDown = (e: React.KeyboardEvent, item: TMegaMenuItem) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        onMoveRight?.(item);
      }

      if ((e.key === 'Enter' || e.key === ' ') && item.subItems?.length) {
        e.preventDefault();
        onMoveRight?.(item);
      }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLUListElement>) => {
      const currentIndex = itemRefs.current.findIndex((el) => el === document.activeElement);
      const indeces = { prev: currentIndex - 1, next: currentIndex + 1, last: items.length - 1 };
      const DIRECTIONS = {
        UP: { key: 'ArrowUp', idx: indeces.prev },
        DOWN: { key: 'ArrowDown', idx: indeces.next },
        LEFT: { key: 'ArrowLeft' },
        FIRST: { key: 'Home', idx: 0 },
        LAST: { key: 'End', idx: indeces.last },
        FALLBACK: { key: 'Escape' },
      };
      if (Object.values(DIRECTIONS).some(({ key }) => key === e.key)) e.preventDefault();
      const handleFocus = (idx: number) => {
        setActiveIndex(idx);
        itemRefs.current[idx]?.focus();
      };
      // UP
      if (e.key === DIRECTIONS.UP.key) {
        if (indeces.prev >= 0) handleFocus(DIRECTIONS.UP.idx);
      }
      // DOWN
      if (e.key === DIRECTIONS.DOWN.key) {
        if (indeces.next <= indeces.last) handleFocus(DIRECTIONS.DOWN.idx);
      }
      // LEFT
      if (e.key === DIRECTIONS.LEFT.key) onMoveLeft?.();
      // ESCAPE – falls back to onMoveLeft for sub-columns
      if (e.key === DIRECTIONS.FALLBACK.key) (onEscape ?? onMoveLeft)?.();
      //HOME
      if (e.key === DIRECTIONS.FIRST.key) {
        handleFocus(DIRECTIONS.FIRST.idx);
      }
      //END
      if (e.key === DIRECTIONS.LAST.key) {
        handleFocus(DIRECTIONS.LAST.idx);
      }
    };

    return (
      <div className={className}>
        <ul role="menu" className={`${defaultMenuStyling}`} onKeyDown={handleKeyDown}>
          {items.map((item, index) => (
            <MegaMenuItem
              key={item.id}
              id={item.id}
              label={item.label}
              link={item.link}
              onClick={() => onItemClick?.(item)}
              onKeyDown={(e) => handleItemKeyDown(e, item)}
              hasSubItems={!!item.subItems?.length}
              isActive={selectedId === item.id}
              tabIndex={index === activeIndex ? 0 : -1}
              ref={(el) => (itemRefs.current[index] = el)}
            />
          ))}
        </ul>
      </div>
    );
  }
);

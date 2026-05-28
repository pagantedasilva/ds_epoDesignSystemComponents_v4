import React, { useState, useEffect } from 'react';
import MegaMenuItem from './MegaMenuItem';
import MegaMenuBackButton from './MegaMenuBackButton';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import { menuContainerStyle, headerMobileStyling } from '../styles';
import type { TMegaMenuItem } from '../types';

type Props = {
  items: TMegaMenuItem[];
  heading?: React.ReactNode;
  onRootBackClick?: () => void;
  headingContainerClassname?: string;
};

const MobileMegaMenu: React.FC<Props> = ({ items, heading, onRootBackClick, headingContainerClassname }) => {
  const [css] = useStyletron();
  const defaultMenuStyling = css(menuContainerStyle);
  const headerMobileStyles = css({ ...headerMobileStyling });

  const [path, setPath] = useState<TMegaMenuItem[][]>([items]);
  const [parents, setParents] = useState<TMegaMenuItem[]>([]);

  const [lastFocusedIndex, setLastFocusedIndex] = useState<number | null>(null);
  const [pendingFocusBack, setPendingFocusBack] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const pendingParentIndexRef = React.useRef<number | null>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const backBtnRef = React.useRef<HTMLButtonElement>(null);
  const itemRefs = React.useRef<(HTMLElement | null)[]>([]);

  const currentLevel = path[path.length - 1];
  const currentParent = parents[parents.length - 1];

  useEffect(() => {
    backBtnRef.current?.focus();
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleKey = (e: KeyboardEvent) => {
      const total = currentLevel.length + 1;

      const focusables = [backBtnRef.current, ...itemRefs.current.slice(0, currentLevel.length)];
      const currentIndex = focusables.indexOf(document.activeElement as any);

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const next = Math.min(currentIndex + 1, total - 1);
        setActiveIndex(next);
        focusables[next]?.focus();
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = Math.max(currentIndex - 1, 0);
        setActiveIndex(prev);
        focusables[prev]?.focus();
      }
      if (e.key === 'Home') {
        e.preventDefault();
        setActiveIndex(0);
        backBtnRef.current?.focus();
      }
      if (e.key === 'End') {
        e.preventDefault();
        const last = currentLevel.length;
        setActiveIndex(last);
        itemRefs.current[last - 1]?.focus();
      }
    };

    el.addEventListener('keydown', handleKey);
    return () => el.removeEventListener('keydown', handleKey);
  }, [currentLevel]);

  useEffect(() => {
    if (pendingFocusBack) {
      requestAnimationFrame(() => {
        backBtnRef.current?.focus();
        setPendingFocusBack(false);
      });
    }
  }, [path, pendingFocusBack]);

  useEffect(() => {
    if (lastFocusedIndex != null) {
      setActiveIndex(lastFocusedIndex);
      requestAnimationFrame(() => {
        if (lastFocusedIndex === 0) {
          backBtnRef.current?.focus();
        } else {
          itemRefs.current[lastFocusedIndex - 1]?.focus();
        }
        setLastFocusedIndex(null);
      });
    }
  }, [path, lastFocusedIndex]);

  const handleItemClick = (item: TMegaMenuItem, index: number) => {
    const { subItems } = item;
    if (!subItems) return;

    pendingParentIndexRef.current = index + 1;
    setPendingFocusBack(true);
    setActiveIndex(0);

    setPath((prev) => [...prev, subItems]);
    setParents((prev) => [...prev, item]);
  };

  const handleBack = () => {
    if (path.length > 1) {
      setPendingFocusBack(false);

      const parentIndex = pendingParentIndexRef.current;
      if (parentIndex != null) {
        setLastFocusedIndex(parentIndex);
      } else {
        const parent = parents[parents.length - 1];
        const parentIndexFound = path[path.length - 2]?.findIndex((x) => x.id === parent?.id);
        setLastFocusedIndex(parentIndexFound >= 0 ? parentIndexFound + 1 : null);
      }
      setPath((prev) => prev.slice(0, -1));
      setParents((prev) => prev.slice(0, -1));
      pendingParentIndexRef.current = null;
    } else {
      onRootBackClick?.();
    }
  };

  return (
    <div>
      {heading && (
        <div className={headingContainerClassname}>
          <div className={`${headerMobileStyles}`}>{heading}</div>
        </div>
      )}
      <div ref={containerRef}>
        <MegaMenuBackButton
          id="back"
          label={path.length === 1 ? 'Back' : currentParent?.label}
          onClick={handleBack}
          tabIndex={activeIndex === 0 ? 0 : -1}
          ref={backBtnRef}
        />
        <ul className={`${defaultMenuStyling}`}>
          {currentLevel.map((item, idx) => (
            <MegaMenuItem
              key={item.id}
              id={item.id}
              label={item.label}
              onClick={() => handleItemClick(item, idx)}
              hasSubItems={!!item?.subItems?.length}
              link={!item?.subItems?.length ? item.link : undefined}
              tabIndex={activeIndex === idx + 1 ? 0 : -1}
              ref={(el) => (itemRefs.current[idx] = el)}
            />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MobileMegaMenu;

import React, { ReactElement, useEffect, useRef } from 'react';
import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import {
  rootMenuStyles,
  headerSectionStyles,
  RightHeaderContainerStyles,
  LeftHeaderContainerStyles,
  MainContentContainerStyles,
} from './styles';
import { IconButton } from '../../IconButton';
import { EMobileView, MobileMenuLayoutProps } from './types';

export function MobileMenuLayout({ isOpen, view, onClose, onHome, content, children }: MobileMenuLayoutProps) {
  const [css] = useStyletron();
  const menuRef = useRef<HTMLDivElement>(null);

  const childArray = React.Children.toArray(children) as (ReactElement & { name: string })[];
  const headerSectionItems = childArray.find((child) => (child.type as any).displayName === 'MobileHeaderSectionItems');

  const activeContainer = content?.[view]?.();

  useEffect(() => {
    if (!isOpen) return;

    const menuEl = menuRef.current;
    if (!menuEl) return;

    const focusableSelectors = [
      'a[href]',
      'button:not([disabled])',
      'textarea:not([disabled])',
      'input:not([disabled])',
      'select:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
    ].join(',');

    const focusableEls = Array.from(menuEl.querySelectorAll<HTMLElement>(focusableSelectors));

    if (focusableEls.length === 0) return;
    focusableEls[0].focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      const firstEl = focusableEls[0];
      const lastEl = focusableEls[focusableEls.length - 1];
      const activeEl = document.activeElement;

      if (e.shiftKey) {
        if (activeEl === firstEl) {
          e.preventDefault();
          lastEl.focus();
        }
      } else {
        if (activeEl === lastEl) {
          e.preventDefault();
          firstEl.focus();
        } else {
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={menuRef} className={css(rootMenuStyles(isOpen))} role="dialog" aria-modal="true">
      <div className={css(headerSectionStyles)}>
        <div className={css(LeftHeaderContainerStyles)}>
          <IconButton
            size="medium"
            theme="minimal"
            aria-label="home"
            icon="home"
            disabled={view === EMobileView.Root}
            onClick={onHome}
          />
          {headerSectionItems}
        </div>
        <div className={css(RightHeaderContainerStyles)}>
          <IconButton size="large" theme="minimal" aria-label="close" icon="close" onClick={onClose} />
        </div>
      </div>
      <div className={css(MainContentContainerStyles)}>{activeContainer}</div>
    </div>
  );
}

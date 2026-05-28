import React, { ReactElement, useRef, useEffect } from 'react';
import { useStyletron, ReactFocusLock } from '@epo/epods-react-components/lib/Themes';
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

  const childArray = React.Children.toArray(children) as (ReactElement & { name: string })[];
  const headerSectionItems = childArray.find((child) => (child.type as any).displayName === 'MobileHeaderSectionItems');
  const iconButtonRef = useRef<HTMLButtonElement | null>(null);

  const activeContainer = content?.[view]?.();
  //focus close button first
  useEffect(() => {
    if (!isOpen) return;
    iconButtonRef.current?.focus();
  }, [isOpen]);
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (!isOpen || event.key !== 'Escape') return;
    if (document.querySelector('[data-baseweb="popover"]')) return;
    event.preventDefault();
    onClose();
  };

  return (
    <ReactFocusLock disabled={!isOpen} returnFocus autoFocus>
      <div className={css(rootMenuStyles(isOpen))} role="dialog" aria-modal="true" onKeyDown={handleKeyDown}>
        <div className={css(headerSectionStyles)}>
          <div className={css(LeftHeaderContainerStyles)}>
            <IconButton
              theme="minimal"
              aria-label="home"
              icon="home"
              disabled={view === EMobileView.Root}
              onClick={onHome}
            />
            {headerSectionItems}
          </div>
          <div className={css(RightHeaderContainerStyles)}>
            <IconButton
              ref={iconButtonRef}
              size="large"
              theme="minimal"
              aria-label="close"
              icon="close"
              onClick={onClose}
            />
          </div>
        </div>
        <div className={css(MainContentContainerStyles)}>{activeContainer}</div>
      </div>
    </ReactFocusLock>
  );
}

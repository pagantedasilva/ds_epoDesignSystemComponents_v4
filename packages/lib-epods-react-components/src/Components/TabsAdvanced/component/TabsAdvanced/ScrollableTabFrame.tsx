import React, { useEffect, useRef, useState, useContext } from 'react';
import { TabsContext } from '..';
import { TButton } from '../../../Button';
import { focusRingInset } from '../../../../Themes/base/focusRing';
import { useResizeDetector } from 'react-resize-detector';
import { useStyletron } from '../../../../Themes';
import { DndList } from './DndList/DndList';
import { NewTab } from './NewTabButton/NewTabButton';
import * as meta from '../../../../meta-data.json';
import {
  NAVIGATION_ACTIVE,
  NAVIGATION_DISABLED,
  NAVIGATION_HIDDEN,
  SCROLL_INCREMENT,
  FRAME_HEIGHT_COMPACT,
  FRAME_HEIGHT_DEFAULT,
  FRAME_HEIGHT_MINI,
  DATA_EPO_PREFIX,
} from '../../constants';

const ScrollableTabFrame = () => {
  const tabsContext = useContext(TabsContext);

  const { items, activeItemId, size, swapSession } = tabsContext || {};

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const intervalObj = useRef<NodeJS.Timeout | null>(null);

  const [css] = useStyletron();

  const [state, setState] = useState({
    leftNav: NAVIGATION_HIDDEN,
    rightNav: NAVIGATION_HIDDEN,
    scrollLeft: 0,
    tabAlignRightMenuIndex: null as number | null,
    clientWidth: 0,
    showOptions: true,
  });

  const { width, ref: containerRef } = useResizeDetector<HTMLDivElement>({
    refreshMode: 'debounce',
    refreshRate: 100,
    skipOnMount: false,
  });

  useEffect(() => {
    updateNavState();
  }, [width, swapSession, items]);

  useEffect(() => {
    scrollToTab(activeItemId);
  }, [activeItemId]);

  const onNavButtonPressed = (direction: 'left' | 'right') => {
    intervalObj.current = setInterval(() => {
      if (scrollContainerRef.current) {
        if (direction === 'left') {
          scrollContainerRef.current.scrollLeft -= SCROLL_INCREMENT;
        } else {
          scrollContainerRef.current.scrollLeft += SCROLL_INCREMENT;
        }
        updateNavState();
      }
    }, 50);
  };

  // Handles when a navButton is released
  const onNavButtonReleased = () => {
    clearInterval(intervalObj.current as NodeJS.Timeout);
    intervalObj.current = null;
  };

  /**
   * Adjusts the status of the navButtons depending on the current container scroll
   * @returns void
   */
  const updateNavState = () => {
    if (!scrollContainerRef?.current) {
      return;
    }
    const tabBar = scrollContainerRef.current;
    const isOverflowing = tabBar.scrollWidth > tabBar.clientWidth;

    if (isOverflowing) {
      const isLeftNavActive = tabBar.scrollLeft > 0;
      const isRightNavActive = tabBar.scrollLeft + tabBar.clientWidth < tabBar.scrollWidth - 1;
      setState({
        ...state,
        leftNav: isLeftNavActive ? NAVIGATION_ACTIVE : NAVIGATION_DISABLED,
        rightNav: isRightNavActive ? NAVIGATION_ACTIVE : NAVIGATION_DISABLED,
      });
    } else {
      setState({
        ...state,
        leftNav: NAVIGATION_HIDDEN,
        rightNav: NAVIGATION_HIDDEN,
      });
    }
  };

  const scrollToTab = (tabId: string | number | undefined) => {
    setTimeout(() => {
      const tabBar = scrollContainerRef.current;
      if (tabBar) {
        const tabElement = tabBar.querySelector(`[data-key="${tabId}"]`);

        if (tabElement) {
          const tabBarRect = tabBar.getBoundingClientRect();
          const tabRect = tabElement.getBoundingClientRect();

          if (tabRect.left < tabBarRect.left) {
            tabBar.scrollLeft -= tabBarRect.left - tabRect.left;
          } else if (tabRect.right > tabBarRect.right) {
            tabBar.scrollLeft += tabRect.right - tabBarRect.right;
          }
        }
      }
      updateNavState();
    }, 1);
  };

  const navButton = (direction: 'left' | 'right') => {
    const type = `${direction}Nav`;
    const arrowType = direction === 'left' ? 'backward' : 'forward';
    const title = `Scroll tabs ${arrowType}`;
    if (state[type] < NAVIGATION_ACTIVE) {
      onNavButtonReleased();
    }
    const startHandler = () => onNavButtonPressed(direction);
    const stopHandler = onNavButtonReleased;
    if (state[type] !== NAVIGATION_HIDDEN) {
      return (
        <div
          className={css({
            flex: '0 0 auto',
            display: 'flex',
            alignItems: 'center',
            pointerEvents: 'all',
          })}
        >
          <TButton
            disabled={state[type] === NAVIGATION_DISABLED}
            theme="tertiary-phantom"
            iconBefore={`keyboard_arrow_${direction}`}
            overrides={{
              BaseButton: {
                style: {
                  ':focus': focusRingInset,
                },
              },
            }}
            size={size}
            tooltip={{
              content: title,
              placement: 'bottomLeft',
            }}
            aria-label={title}
            onKeyDown={(e) => {
              (e.key === 'Enter' || e.code === 'Space') && startHandler();
            }}
            onKeyUp={(e) => {
              (e.key === 'Enter' || e.code === 'Space') && stopHandler();
            }}
            onMouseDown={startHandler}
            onMouseUp={stopHandler}
            data-dir={direction}
          />
        </div>
      );
    }
    return null;
  };

  const componentHeight = () => {
    switch (size) {
      case 'mini':
        return FRAME_HEIGHT_MINI;
      case 'compact':
        return FRAME_HEIGHT_COMPACT;
      default:
        return FRAME_HEIGHT_DEFAULT;
    }
  };

  return (
    <div ref={containerRef} data-epo={`${DATA_EPO_PREFIX}-${meta.version}`}>
      {/* TODO: check next spam use*/}
      <span id="tabs-next-popover-mount-node" />
      <div
        className={css({
          display: 'flex',
          height: `${componentHeight()}px`,
          pointerEvents: 'none',
          maxWidth: 'max-content',
        })}
        data-epo={`${DATA_EPO_PREFIX}-root-${meta.version}`}
      >
        <div
          className={css({
            display: 'flex',
            height: '100%',
            maxWidth: '100%',
            overflow: 'hidden',
            backgroundColor: 'var(--epods--color-bg)',
            gap: '8px',
          })}
          data-epo={`${DATA_EPO_PREFIX}-tabs-${meta.version}`}
        >
          {/* Left navigation button */ navButton('left')}

          <div
            id="sessionsWrap"
            className={css({
              display: 'flex',
              height: '100%',
              overflowX: 'scroll',
              scrollbarWidth: 'none',
              '::-webkit-scrollbar': {
                display: 'none',
              },
            })}
            ref={scrollContainerRef}
          >
            <DndList
              makeTabVisible={() => {
                requestAnimationFrame(() => {
                  scrollToTab(activeItemId);
                });
              }}
              updateNavState={updateNavState}
            />
          </div>

          {/* Right navigation button */ navButton('right')}
        </div>

        <NewTab />
      </div>
    </div>
  );
};

export default ScrollableTabFrame;

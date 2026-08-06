import { getBaseCustomProps } from '@epo/epods-react-components/lib/Utilities/types/SharedProps';
import { TabOverrides, TabsOverrides } from 'baseui/tabs-motion';
import meta from '../../meta-data.json';

import React from 'react';
import { singleTabStyles, tabsStyles } from './styles';
import { TabElement } from './components/TabElement';
import { TabHighlight } from './components/TabHighlight';

export const chipTabOverrides = ({ chipTabProps, setActiveKey }): TabOverrides => ({
  Tab: {
    component: TabElement,
    props: {
      ...getBaseCustomProps(chipTabProps),
      'data-epo': `epo-tag-${meta.version}`,
      part: `epo-tag-${meta.version}`,
      role: 'tab',
      className: chipTabProps.className ? `tag ${chipTabProps.className}` : 'tag',
      setActiveKey,
      tabIndex: 0,
    },
  },
});

export const tabOverrides: TabOverrides = {
  Tab: {
    style: ({ $isActive, disabled }) => singleTabStyles({ $isActive, disabled }),
    props: {
      'data-epo': 'epo-corporate-tab',
      'data-baseweb': undefined,
      tabIndex: 0,
    },
  },
};

export const chipsOverrides = (): TabsOverrides => {
  const { TabBorder, TabHighlight, TabList } = tabsStyles({ type: 'chips' });

  return {
    TabList: {
      props: {
        'data-baseweb': 'chip-list',
        role: 'tablist',

        onKeyDownCapture: (e: React.KeyboardEvent) => {
          const currentActive = e.target as HTMLElement;

          const findParent = (el: HTMLElement | null): HTMLElement | undefined => {
            if (!el) return;

            if (el instanceof HTMLSpanElement) {
              return findParent(el.parentElement);
            }

            return el;
          };

          const elementList = Array.from(findParent(currentActive)?.childNodes || []).filter(
            (el) =>
              (el as HTMLElement) instanceof HTMLSpanElement &&
              (el as HTMLElement).getAttribute('aria-disabled') !== 'true'
          );

          const navigation = {
            parentSpan: elementList?.find((el) => el.contains(currentActive)),
            element(direction: 'next' | 'prev' | 'last' | 'first') {
              if (!this.parentSpan) return;

              const firstElement = elementList.at(0)?.childNodes[0] as HTMLElement;
              const lastElement = elementList.at(-1)?.childNodes[0] as HTMLElement;

              if (['last', 'first'].includes(direction)) {
                return direction === 'last' ? lastElement : firstElement;
              }

              const nextElement = elementList[
                (elementList.indexOf(this.parentSpan) || 0) + (direction === 'next' ? 1 : -1)
              ]?.childNodes[0] as HTMLElement;

              if (!nextElement) {
                return direction === 'next' ? firstElement : lastElement;
              }

              return nextElement;
            },
            get focusEl() {
              return {
                next: this.element('next'),
                prev: this.element('prev'),
                last: this.element('last'),
                first: this.element('first'),
              };
            },

            focusNext(key: string) {
              const { first, last, next, prev } = this.focusEl;

              switch (key) {
                case 'ArrowRight':
                  next?.focus();
                  break;
                case 'ArrowLeft':
                  prev?.focus();
                  break;
                case 'Home':
                  first?.focus();
                  break;
                case 'End':
                  last?.focus();
                  break;
                default:
                  break;
              }
            },
          };

          navigation.focusNext(e.key);
        },
      },
      style: () => ({
        ...TabList().style,
        display: 'flex',
        alignItems: 'center',
      }),
    },
    TabBorder,
    TabHighlight,
  };
};

export const tabsOverrides = (): TabsOverrides => {
  const { TabBorder, TabList } = tabsStyles({ type: 'tabs' });
  return {
    TabBorder,
    TabList: {
      style: {
        ...TabList().style,
        gap: 'var(--epods--space-inset-xs2)',
      },
    },
    TabHighlight: {
      component: TabHighlight,
    },
  };
};

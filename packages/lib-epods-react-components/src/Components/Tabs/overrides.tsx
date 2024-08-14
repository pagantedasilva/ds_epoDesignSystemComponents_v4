import { StyleObject } from 'styletron-react';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import {
  isPresetTabsSize,
  tabBorderStyles,
  tabHighlightStyles,
  tabListStyles,
  tabRootStyles,
  tabsSizes,
} from './styles';
import { TItem, TSize } from './types';

export const overrides = (props: any, orientation: any, showArrows: { left: boolean; right: boolean }) => {
  const {
    headerColor,
    initTab,
    items,
    renderAll,
    activateOnFocus,
    activeKey,
    $isFocusVisible,
    isFocusVisible,
    reverse,
    noUnderline,
    fitTabs,
    size,
    arrows,
    ...rest
  } = props;

  console.log('aquí estoy', 'SHOW ARROWS', showArrows);

  return {
    Root: {
      style: () => {
        return {
          ...tabRootStyles(!!reverse, orientation, size),
        } as StyleObject;
      },
      props: {
        ...rest,
        ...getBaseCustomProps(props),
        /* 'data-epo': `epo-tabs-${meta.version}`,
				part: `epo-tabs-${meta.version}`, */
      },
    },
    TabBorder: {
      style: tabBorderStyles(props),
    },
    TabHighlight: {
      style: () => {
        return {
          ...tabHighlightStyles(props),
        } as StyleObject;
      },
    },
    TabList: {
      style: () => {
        return {
          ...tabListStyles(props, showArrows),
        };
      },
      props: {
        id: 'epo-tabs-tablist',
      },
    },
  };
};

export const customTabOverrides = (item: TItem, size: TSize, headerColor: any) => {
  const TabPanelComponentOverride = item.content ? {} : { component: () => null };
  const selectedSize = size && isPresetTabsSize(size) ? tabsSizes[size] : {};

  console.log('EL ITEM', item)

  return {
    TabPanel: {
      ...TabPanelComponentOverride,
    },
    ArtworkContainer: {
      style: { marginRight: '2px' },
    },
    Tab: {
      style: ({ $isActive, ...rest }: any) => {
        return {
          ...selectedSize,
          flexShrink: '0',
          backgroundColor:
            $isActive && headerColor ? 'var(--epods--color-bg) !important' : 'var(--epods--color-bg-transparent)',
          color: 'var(--epods--color-text-tab)',
          fontFamily: 'var(--epods--font-base-semibold)',
          paddingTop: 'var(--epods--tab-padding-y)',
          paddingBottom: 'var(--epods--tab-padding-y)',
          paddingLeft: 'var(--epods--tab-padding-x)',
          paddingRight: 'var(--epods--tab-padding-x)',
          borderRadius: '0',
        };
      },
    },
  };
};

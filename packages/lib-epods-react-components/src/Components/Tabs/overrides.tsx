import { TabsOverrides } from 'baseui/tabs-motion/types';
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

export const overrides = (
  props: any,
  orientation: any,
  showArrows: { left: boolean; right: boolean }
): TabsOverrides => {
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
    onTabChange,
    ...rest
  } = props;

  return {
    Root: {
      style: () => {
        return {
          ...tabRootStyles(!!reverse, orientation, size),
        };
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
        };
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

  return {
    TabPanel: {
      ...TabPanelComponentOverride,
    },
    ArtworkContainer: {
      style: { marginRight: '2px' },
    },
    Tab: {
      style: ({ $isActive }: any) => {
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

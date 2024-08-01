import { TabsOverrides } from 'baseui/tabs-motion';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import {
  tabHighlightStyles,
  tabBorderStyles,
  tabRootStyles,
  isPresetTabsSize,
  tabsSizes,
  tabListStyles,
} from './styles';
import { TItem, TSize } from './types';

export const overrides = (props, orientation): TabsOverrides => {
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
          ...tabRootStyles(!!reverse, orientation),
        };
      },
      props: {
        ...rest,
        ...getBaseCustomProps(props),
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
          ...tabListStyles(props),
        };
      },
    },
  };
};

export const customTabOverrides = (item: TItem, size: TSize, headerColor) => {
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
      style: ({ $isActive }) => {
        return {
          ...selectedSize,
          flexShrink: '0',
          background:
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

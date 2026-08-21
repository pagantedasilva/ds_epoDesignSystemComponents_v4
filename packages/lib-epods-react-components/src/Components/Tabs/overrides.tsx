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
import { TabsProps } from '.';
import { paddingSize } from '../../Utilities/utils/Theming';

export const overrides = (
  props: TabsProps,
  orientation: TabsProps['orientation'],
  showArrows: { left: boolean; right: boolean }
): TabsOverrides => {
  const {
    headerColor,
    initTab,
    items,
    renderAll,
    activateOnFocus,
    activeKey,
    reverse,
    noUnderline,
    fitTabs,
    size,
    arrows,
    onTabChange,
    ...rest
  } = props;

  const { tabsAlignment, ...rootProps } = rest;

  return {
    Root: {
      style: () => {
        return {
          ...tabRootStyles(!!reverse, orientation),
        };
      },
      props: {
        ...rootProps,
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
          ...tabListStyles(props, showArrows),
        };
      },
      props: {
        id: 'epo-tabs-tablist',
      },
    },
  };
};

export const customTabOverrides = (
  item: TItem,
  size: TSize,
  headerColor?: boolean,
  tabsAlignment?: TabsProps['tabsAlignment']
) => {
  const TabPanelComponentOverride = item.content ? {} : { component: () => null };
  const selectedSize = size && isPresetTabsSize(size) ? tabsSizes[size] : {};

  const leftAlignedPaddings = tabsAlignment === 'left' ? '0 !important' : 'var(--epods--tab-padding-x)';

  return {
    TabPanel: TabPanelComponentOverride,
    ArtworkContainer: {
      style: { marginRight: '2px' },
    },
    Tab: {
      style: ({ $isActive }) => {
        return {
          ...selectedSize,
          flexShrink: '0',
          backgroundColor:
            $isActive && headerColor ? 'var(--epods--color-bg) !important' : 'var(--epods--color-bg-transparent)',
          color: 'var(--epods--color-text-tab)',
          fontFamily: 'var(--epods--font-base-semibold)',
          ...paddingSize(
            'var(--epods--tab-padding-y)',
            leftAlignedPaddings,
            'var(--epods--tab-padding-y)',
            leftAlignedPaddings
          ),
          borderRadius: '0',
        };
      },
    },
  };
};

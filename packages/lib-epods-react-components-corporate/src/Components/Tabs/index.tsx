import { Tabs as BaseTabs } from '@epo/epods-react-components/lib/Components/Tabs';

import { mergeOverrides } from 'baseui';
import React, { ForwardedRef } from 'react';
import { ChipTab } from '../Tab';
import { ChipTabProps } from '../Tab/types';
import { chipsOverrides, tabsOverrides } from './overrides';
import { TabsProps } from './types';
import { useVisibleTabs } from './hooks/useVisibleTab';
import { Ctab } from './components/Ctab';
import { withDefaultTabOverrides } from './hooks/helpers/withDefaultTabOverrides';

export const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  ({ children, id, overrides: customOverrides, ...rest }, ref: ForwardedRef<HTMLDivElement>) => {
    const { mergedRef } = useVisibleTabs({ ref });

    const memoizedChildren = React.useMemo(() => withDefaultTabOverrides(children), [children]);

    return (
      <BaseTabs
        {...rest}
        arrows={false}
        __internal={{ tabsWrapperProps: { ref: mergedRef } }}
        overrides={mergeOverrides(tabsOverrides(), customOverrides)}
        id={id}
      >
        {memoizedChildren}
      </BaseTabs>
    );
  }
);

Tabs.displayName = 'Tabs';

export const ChipTabs = React.forwardRef<HTMLDivElement, TabsProps>(
  (
    { children, id, overrides, activeKey: activeKeyProp, onChange, initTab, ...rest },
    ref: ForwardedRef<HTMLDivElement>
  ) => {
    // Derive a sensible initial key so the first chip is selected on mount.
    const defaultKey = React.useMemo(() => {
      if (initTab !== undefined) return initTab;
      const first = React.Children.toArray(children).find(
        (c) => React.isValidElement<ChipTabProps>(c) && c.type === ChipTab
      ) as React.ReactElement | undefined;
      return first?.key ?? 0;
    }, [children, initTab]);

    const [internalActiveKey, setInternalActiveKey] = React.useState<React.Key>(defaultKey);

    const isControlled = activeKeyProp !== undefined;
    const activeKey = isControlled ? activeKeyProp : internalActiveKey;

    const setActiveKey: React.Dispatch<React.SetStateAction<React.Key>> = React.useCallback(
      (value) => {
        const next = typeof value === 'function' ? value(activeKey) : value;
        if (!isControlled) setInternalActiveKey(next);
        onChange?.({ activeKey: next });
      },
      [activeKey, isControlled, onChange]
    );

    const baseChipsOverrides = chipsOverrides();

    const finalOverrides = overrides ? mergeOverrides(baseChipsOverrides, overrides) : baseChipsOverrides;

    const renderedChips = React.useMemo(
      () => React.Children.map(children, (child, index) => Ctab({ child, index, rest, setActiveKey })),
      [children, rest.disabled, setActiveKey]
    );

    const { mergedRef } = useVisibleTabs({ ref });

    return (
      <BaseTabs
        {...rest}
        arrows={false}
        id={id}
        overrides={finalOverrides}
        activeKey={activeKey}
        onTabChange={({ activeKey: next }) => setActiveKey(next)}
        __internal={{ tabsWrapperProps: { ref: mergedRef } }}
      >
        {renderedChips}
      </BaseTabs>
    );
  }
);

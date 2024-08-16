import { Tabs as BaseTabs } from '@epo/epods-react-components/lib/Components/Tabs';
import * as meta from '@epo/epods-react-components/lib/meta-data.json';
import { getBaseCustomProps } from '@epo/epods-react-components/lib/Utilities/types/SharedProps';
import { mergeOverrides } from 'baseui';
import classnames from 'classnames';
import React, { ForwardedRef } from 'react';
import { ChipTab, Tab } from '../Tab';
import { ChipTabProps } from '../Tab/types';
import { chipsOverrides } from './overrides';
import { chipsStyles } from './styles';
import { TabsProps } from './types';

export const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  ({ children, id, ...rest }, ref: ForwardedRef<HTMLDivElement>) => (
    <BaseTabs {...rest} id={id} ref={ref}>
      {children}
    </BaseTabs>
  )
);

export const ChipTabs = React.forwardRef<HTMLDivElement, TabsProps>(
  ({ children, id, overrides, ...rest }, ref: ForwardedRef<HTMLDivElement>) => {
    const chipsArray = React.Children.toArray(children);

    const renderedChips = chipsArray.map((child, index) => {
      if (React.isValidElement<ChipTabProps>(child) && child.type === ChipTab) {
        const chipTabProps = child.props;

        const customProps = {
          ...getBaseCustomProps(chipTabProps),
          'data-epo': `epo-tag-${meta.version}`,
          part: `epo-tag-${meta.version}`,
          role: 'tab',
          className: classnames('tag', chipTabProps.className),
        };

        return (
          <Tab
            key={index.toString()}
            title={chipTabProps.title}
            overrides={{
              Tab: {
                style: ({ $isActive }) => chipsStyles(chipTabProps, $isActive),
                props: customProps,
              },
            }}
          >
            {chipTabProps.children}
          </Tab>
        );
      }
      return child;
    });

    const finalOverrides = overrides ? mergeOverrides(chipsOverrides(), overrides as any) : chipsOverrides();

    return (
      <BaseTabs {...rest} id={id} ref={ref} overrides={finalOverrides}>
        {renderedChips}
      </BaseTabs>
    );
  }
);

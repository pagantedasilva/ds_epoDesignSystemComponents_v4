import { Tabs as BaseTabs } from '@epo/epods-react-components/lib/Components/Tabs';
import * as meta from '@epo/epods-react-components/lib/meta-data.json';
import { getBaseCustomProps } from '@epo/epods-react-components/lib/Utilities/types/SharedProps';
import classnames from 'classnames';
import React from 'react';
import { ChipTab, Tab } from '../Tab';
import { ChipTabProps } from '../Tab/types';
import { chipsStyles } from './styles';
import { TabsProps } from './types';

export const Tabs = React.forwardRef((props: TabsProps, ref) => {
  const { children, id, ...rest } = props;
  console.log('LOS CHIPS', children);

  return (
    <BaseTabs {...rest} id={id} ref={ref}>
      {children}
    </BaseTabs>
  );
});

export const ChipTabs = React.forwardRef((props: TabsProps, ref) => {
  const { children, id, ...rest } = props;

  const chipsArray = React.Children.toArray(children);

  const chips = chipsArray.map((child, index) => {
    if (React.isValidElement(child) && child.type === ChipTab) {
      const chipTabProps = child.props as ChipTabProps;

      const customProps = {
        ...getBaseCustomProps(chipTabProps),
        'data-epo': `epo-tag-${meta.version}`,
        part: `epo-tag-${meta.version}`,
        className: classnames('tag', chipTabProps.className),
      };

      const uniqueKey = index.toString();

      return (
        <Tab
          key={uniqueKey}
          title={chipTabProps.title}
          overrides={{
            Tab: {
              style: chipsStyles(chipTabProps),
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

  console.log('LOS CHIPS', chips);

  return (
    <BaseTabs
      {...rest}
      id={id}
      ref={ref}
      overrides={{
        TabList: {
          props: {
            'data-baseweb': 'chip-list',
          },
        },
        TabBorder: {
          style: { visibility: 'hidden' },
        },
        TabHighlight: {
          style: { visibility: 'hidden' },
        },
      }}
    >
      {chips}
    </BaseTabs>
  );
});

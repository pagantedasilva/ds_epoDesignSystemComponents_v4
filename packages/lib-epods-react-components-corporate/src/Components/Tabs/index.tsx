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

  return (
    <BaseTabs {...rest} id={id} ref={ref}>
      {children}
    </BaseTabs>
  );
});

export const ChipTabs = React.forwardRef((props: TabsProps, ref) => {
  const { children, id, ...rest } = props;

  const chips = React.Children.map(children, (child) => {
    if (React.isValidElement(child) && child.type === ChipTab) {
      const chipTabProps = child.props as ChipTabProps;

      const { className, onClick, chipRef, ...chipRest } = chipTabProps;

      const customProps = {
        ...getBaseCustomProps(chipRest),
        'data-epo': `epo-tag-${meta.version}`,
        part: `epo-tag-${meta.version}`,
        className: classnames('tag', className),
        role: 'button',
        tabIndex: onClick ? 0 : -1,
      };

      return (
        <Tab
          {...chipRest}
          ref={chipRef}
          overrides={{
            Tab: {
              style: chipsStyles(chipTabProps),
              props: customProps,
            },
          }}
        />
      );
    }
    return child;
  });

  return (
    <Tabs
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
    </Tabs>
  );
});

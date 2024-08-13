import { Tab as BaseTab } from '@epo/epods-react-components/lib/Components/Tab';
import * as meta from '@epo/epods-react-components/lib/meta-data.json';
import { getBaseCustomProps } from '@epo/epods-react-components/lib/Utilities/types/SharedProps';
import React from 'react';
import { chipsStyles } from './styles';
import { ChipTabsProps, TabProps } from './types';

export const Tab = React.forwardRef((props: TabProps, ref: any) => <BaseTab {...props} ref={ref} />);

export const ChipTab = React.forwardRef((props: ChipTabsProps, ref: any) => {
  return (
    <BaseTab
      {...props}
      ref={ref}
      overrides={{
        Tab: {
          style: () => chipsStyles(props),
          props: {
            ...getBaseCustomProps(props),
            'data-epo': `epo-tag-${meta.version}`,
            part: `epo-tag-${meta.version}`,
            className: `tag ${props.className}`,
            role: 'button',
            tabIndex: props.onClick ? 0 : -1,
          },
        },
      }}
    />
  );
});

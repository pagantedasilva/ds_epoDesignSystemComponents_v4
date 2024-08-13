import { Tab as BaseTab } from '@epo/epods-react-components/lib/Components/Tab';
import * as meta from '@epo/epods-react-components/lib/meta-data.json';
import { getBaseCustomProps } from '@epo/epods-react-components/lib/Utilities/types/SharedProps';
import classnames from 'classnames';
import React, { forwardRef } from 'react';
import { chipsStyles } from './styles';
import { ChipTabsProps, TabProps } from './types';

export const Tab = forwardRef<HTMLDivElement, TabProps>((props, ref) => <BaseTab {...props} ref={ref} />);

export const ChipTab = forwardRef<HTMLDivElement, ChipTabsProps>((props, ref) => {
  const { className, onClick, ...restProps } = props;

  const customProps = {
    ...getBaseCustomProps(restProps),
    'data-epo': `epo-tag-${meta.version}`,
    part: `epo-tag-${meta.version}`,
    className: classnames('tag', className),
    role: 'button',
    tabIndex: onClick ? 0 : -1,
  };

  return (
    <BaseTab
      {...restProps}
      ref={ref}
      overrides={{
        Tab: {
          style: chipsStyles(props),
          props: customProps,
        },
      }}
    />
  );
});

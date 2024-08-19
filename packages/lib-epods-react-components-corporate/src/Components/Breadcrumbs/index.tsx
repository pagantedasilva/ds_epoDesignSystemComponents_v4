import React from 'react';
import { Breadcrumbs as BaseBreadcrumbs } from '@epo/epods-react-components/lib/Components/Breadcrumbs';
import { BreadcrumbsProps } from './types';
import { overrides as customOverrides } from './overrides';
import { mergeOverrides } from 'baseui';

export const Breadcrumbs = React.forwardRef((props: BreadcrumbsProps, ref: any) => {
  const { overrides, ...rest } = props;

  return (
    <BaseBreadcrumbs
      ref={ref}
      overrides={overrides ? mergeOverrides(customOverrides(props), overrides as any) : customOverrides(props)}
      {...rest}
    />
  );
});

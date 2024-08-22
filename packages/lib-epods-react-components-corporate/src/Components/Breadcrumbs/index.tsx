import React from 'react';
import { Breadcrumbs as BaseBreadcrumbs } from '@epo/epods-react-components/src/Components/Breadcrumbs';
import { BreadcrumbsProps } from './types';

export const Breadcrumbs = React.forwardRef((props: BreadcrumbsProps, ref: any) => {
  const { overrides, ...rest } = props;

  return <BaseBreadcrumbs ref={ref} {...rest} />;
});

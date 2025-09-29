import React from 'react';
// TODO change to '@epo/epods-react-components/lib/Components/Breadcrumbs'   before release
import { Breadcrumbs as BaseBreadcrumbs } from '@epo/epods-react-components/lib/Components/Breadcrumbs';
import { Truncated } from '../ExpandingSectionPanel/utils';
import { useStyletron } from 'styletron-react';
import { Link } from '../Link';
import { BreadcrumbsProps } from './types';

export const Breadcrumbs = React.forwardRef(
  (props: Omit<BreadcrumbsProps, 'collapsePopover' | 'truncate'>, ref: any) => {
    const { overrides, collapse = false, ...rest } = props;

    return (
      <BaseBreadcrumbs ref={ref} collapse={collapse} __internal={{ CorporateView: ListItemCorporateView }} {...rest} />
    );
  }
);

const ListItemCorporateView: React.ComponentType<{
  item: NonNullable<BreadcrumbsProps['items']>[number];
}> = ({ item }) => {
  const [css] = useStyletron();

  return (
    <Link
      hasIcon={item.icon ? 'before' : undefined}
      icon={item.icon}
      href={item.href || '#'}
      {...item}
      className={css({
        maxWidth: 'var(--epods--breadcrumbs-link-max-with, inset)', // `unset` is the deafult value for the neutral theme
        lineHeight: 'var(--epods--breadcrumbs-base-font-link-height, inherit)', // override default link line height 24 px
        color: 'var(--epods--breadcrumbs-base-font-color) !important',
        ':hover': {
          color: 'var(--epods--breadcrumbs-hover-color) !important',
        },
      })}
    >
      <Truncated letterBreak>{item.label}</Truncated>
    </Link>
  );
};

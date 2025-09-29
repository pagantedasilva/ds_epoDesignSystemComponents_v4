import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import React from 'react';

export const renderToggleIcon = (isExpanded?: boolean) => <MIcon icon={isExpanded ? 'remove' : 'add'} size="medium" />;

export const renderTitle = (headerIcon?: string, title?: React.ReactNode | string) => (
  <div className="d-flex align-items-center gap-s">
    {headerIcon && <MIcon icon={headerIcon} size="var(--epods--icon-large-2)" />}
    <span>{title}</span>
  </div>
);

export const corporateThemes = {
  default: {
    header: {
      'border-color': 'var(--epods--color-border)',
      'background-color': 'var(--epods--color-corporate-cool-grey-87)',
      color: 'inherit',
    },
  },
  'light-grey': {
    header: {
      'border-color': 'var(--epods--color-border-light)',
      'background-color': 'var(--epods--color-border-light)',
      color: 'inherit',
    },
  },
  'dark-grey': {
    header: {
      'border-color': 'var(--epods--color-border-active)',
      'background-color': 'var(--epods--color-border-active)',
      color: 'white',
    },
  },
};

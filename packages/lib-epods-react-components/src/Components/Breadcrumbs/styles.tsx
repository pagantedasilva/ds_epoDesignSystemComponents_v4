import { marginSize } from '../../Utilities/utils/Theming';

export const BreadcrumbsStylesListItem = {
  lineHeight: 'var(--epods--breadcrumbs-base-font-link-height)',
  minHeight: 'var(--epods--breadcrumbs-base-font-link-height)',
  minWidth: 'var(--epods--breadcrumbs-base-font-link-height)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

export const BreadcrumbsStylesListItems = {
  fontSize: 'var(--epods--breadcrumbs-base-font-size)',
  color: 'var(--epods--color-text-primary)',
  lineHeight: 'var(--epods--breadcrumbs-base-font-link-height)',
  fontFamily: 'var(--epods--font-base)',
  display: 'flex',
  alignItems: 'center',
};

export const BreadcrumbsStylesList = {
  display: 'flex',
  alignItems: 'center',
  flex: '0 1 auto',
  minWidth: '0',
  flexWrap: 'wrap' as any,
};

export const breadcrumbsBaseStyle = {
  ...marginSize('0', '0', '0', '0'),
  display: 'flex',
  fontSize: 'var(--epods--breadcrumbs-base-font-size)',
  lineHeight: 'var(--epods--breadcrumbs-base-font-height)',
  fontFamily: 'var(--epods--font-base)',
  border: 'none',
  listStyleType: 'none',
  alignItems: 'last baseline',
  flex: '0 1 auto',
  minWidth: '0',
};

export const breadcrumbsSeparatorStyle = {
  color: 'var(--epods--breadcrumbs-separator-color)',
  marginLeft: 'var(--epods--breadcrumbs-separator-margin)',
  marginRight: 'var(--epods--breadcrumbs-separator-margin)',
  display: 'inline-flex',
};

export const breadcrumbsHomeIconStyle = {
  fontSize: '18px',
  color: 'var(--epods--breadcrumbs-icon-color) !important',
};

// Added the line height because of vertical alignment
export const breadcrumbsLastItemStyle = {
  lineHeight: '23px',
  color: 'var(--epods--breadcrumbs-base-font-color-active)',
  fontFamily: 'var(--epods--breadcrumbs-last-item-font)',
  whiteSpace: 'nowrap', // To prevent the last item from have more then 1 line
};

export const breadcrumbsLink = {
  color: 'var(--epods--breadcrumbs-base-font-color) !important',
  ':hover': {
    color: 'var(--epods--breadcrumbs-base-font-color-hover) !important',
  },
};

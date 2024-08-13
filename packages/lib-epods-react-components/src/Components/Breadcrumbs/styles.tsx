import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { marginSize } from '../../Utilities/utils/Theming';

export const BreadcrumbsStylesListItems = (theme: typeof Theme) => {
  return {
    fontSize: 'var(--epods--breadcrumbs-base-font-size)',
    color: 'var(--epods--color-text-primary)',
      ':hover': {color: 'red !important'},
    lineHeight: 'var(--epods--breadcrumbs-base-font-link-height)',
    fontFamily: 'var(--epods--font-base)',
    display: 'flex',
    alignItems: 'center',
  };
};

export const BreadcrumbsStylesList = (theme: typeof Theme) => {
  return {
    display: 'flex',
    alignItems: 'center',
    flex: '0 1 auto',
    minWidth: '0',
    flexWrap: 'wrap' as any,
  };
};

export const breadcrumbsBaseStyle = (theme: typeof Theme) => {
  return {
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
    marginTop: '24px'
  };
};

export const breadcrumbsSeparatorStyle = (theme: typeof Theme) => {
  return {
    // color: theme.breadcrumbs.separatorColor,
    // marginLeft: theme.breadcrumbs.separatorMargin,
    // marginRight: theme.breadcrumbs.separatorMargin,
    color: 'var(--epods--breadcrumbs-separator-color)',
    marginLeft: 'var(--epods--breadcrumbs-separator-margin)',
    marginRight: 'var(--epods--breadcrumbs-separator-margin)',
    display: 'inline-flex',
  };
};

export const breadcrumbsHomeIconStyle = (theme: typeof Theme) => {
  return {
    fontSize: '18px',
    color: 'var(--epods--breadcrumbs-icon-color) !important',
  };
};

// Added the line height because of vertical alignment
export const breadcrumbsLastItemStyle = () => {
  return {
    lineHeight: '23px',
    color: 'var(--epods--breadcrumbs-base-font-color-active)',
    fontFamily: 'var(--epods--breadcrumbs-last-item-font)',
    whiteSpace: 'nowrap', // To prevent the last item from have more then 1 line
  };

};

export const breadcrumbsLink = () => {
  return {
    color: 'var(--epods--breadcrumbs-base-font-color) !important',
    ':hover': {
      color: 'var(--epods--breadcrumbs-base-font-color-hover)',
    },
  }
}
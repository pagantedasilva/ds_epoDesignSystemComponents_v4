import { BreadcrumbsProps } from './types';

const TABLET_PORTRAIT_MD = 768;

export const overrides = (props: BreadcrumbsProps) => {
  return {
    List: {
      style: () => {
        return {
          width: '100%',
        };
      },
    },
    ListItem: {
      style: () => {
        return {
          width: 'auto',
          ':first-child a:focus-visible': {
            borderRadius: ' var(--epods--breadcrumbs-first-link-focus-radius)',
          },
          ':first-child a::after': {
            height: 'var(--epods--breadcrumbs-first-link-after-height) !important',
          },
          ':last-child': {
            flexGrow: 1,
          },
          [`@media screen and (max-width: ${TABLET_PORTRAIT_MD}px)`]: {
            ':last-child': {
              maxWidth: '100%',
              overflow: 'hidden',
            },
            ':last-child span': {
              maxWidth: '100%',
              overflowX: 'scroll',
              overflowStyle: 'none',
              '-ms-overflow-style': 'none',
              scrollbarWidth: 'none',
              '::-webkit-scrollbar': {
                display: 'none',
              },
            },
          },
        };
      },
    },
  };
};

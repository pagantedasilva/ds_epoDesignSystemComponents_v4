import { paddingSize } from '@epo/epods-react-components/lib/Utilities/utils/Theming';
import { StyleObject } from 'src/Themes';

const cookiesXLBreakpoint = '1200px';
const cookiesMDBreakpoint = '768px';
const cookiesSMBreakpoint = '576px';

const cookiesContainerPadding = paddingSize(
  'var(--epods--space-inset-m)',
  'var(--epods--space-inset-m)',
  'var(--epods--space-inset-m)',
  'var(--epods--space-inset-m)'
);

const cookiesContainerPaddingDesktop = paddingSize(
  'var(--epods--space-inset-l)',
  'var(--epods--space-inset-l)',
  'var(--epods--space-inset-l)',
  'var(--epods--space-inset-l)'
);

export const cookiesContainerWrapper: StyleObject = {
  marginTop: '0px',
  marginRight: '0px',
  marginBottom: '0px',
  marginLeft: '0px',
  width: '100%',
  backgroundColor: 'var(--epods--color-signal-info-bg)',
  display: 'flex',
  flex: 'row',
  justifyContent: 'center',
};

export const cookiesContainer: StyleObject = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'stretch',
  width: '100%',
  maxWidth: cookiesXLBreakpoint,
  gap: 'var(--epods--space-inset-m2)',
  ...cookiesContainerPadding,
  flexDirection: 'column',
  [`@media (min-width: ${cookiesMDBreakpoint})`]: {
    flexDirection: 'row',
    alignItems: 'end',
    ...cookiesContainerPaddingDesktop,
  },
};

export const textSection: StyleObject = {
  maxWidth: cookiesMDBreakpoint,
};

export const checkboxSection: StyleObject = {
  display: 'flex',
  flexDirection: 'column',
  paddingTop: 'var(--epods--space-inset-m)',
  paddingBottom: 'var(--epods--space-inset-m)',
};

export const cookiesLinksSection: StyleObject = {
  display: 'flex',
  flexDirection: 'column',
};

export const cookiesLinkWrapper: StyleObject = {
  display: 'inline',
};

export const cookiesLinkRow: StyleObject = {
  display: 'block',
};

export const buttonSection: StyleObject = {
  display: 'flex',
  flexDirection: 'column',
  flexWrap: 'nowrap',
  gap: 'var(--epods--space-inset-m)',
  width: '100%',
  [`@media (min-width: ${cookiesSMBreakpoint})`]: {
    flexDirection: 'row',
    width: 'auto',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
};

export const cookiesButton: StyleObject = {
  width: '100%',
  textWrap: 'nowrap',
  [`@media (min-width: ${cookiesSMBreakpoint})`]: {
    width: 'auto',
  },
};

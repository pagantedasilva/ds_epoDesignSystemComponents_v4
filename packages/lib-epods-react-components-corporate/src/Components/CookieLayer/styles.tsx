import { StyleObject } from 'src/Themes';

export const cookieLayerContainerWrapper: StyleObject = {
  marginTop: '0px',
  marginRight: '0px',
  marginBottom: '0px',
  marginLeft: '0px',
  width: '100%',
  backgroundColor: 'var(--epods--color-bg-primary-active)',
  display: 'flex',
  flex: 'row',
  justifyContent: 'center',
};

export const cookieLayerContainer: StyleObject = {
  display: 'flex',
  flex: 'row',
  justifyContent: 'space-between',
  alignItems: 'end',
  width: '100%',
  maxWidth: '1200px',
  gap: '16px',
  paddingTop: '24px',
  paddingRight: '16px',
  paddingBottom: '24px',
  paddingLeft: '16px',
  flexDirection: 'column',
  '@media (min-width: 748px)': {
    flexDirection: 'row',
    paddingRight: '32px',
    paddingLeft: '32px',
  },
};

export const textSection: StyleObject = {
  color: 'var(--epods--color-text-inverted)',
  maxWidth: '794px',
};

export const header: StyleObject = {
  fontFamily: 'var(--epods--font-base-semibold)',
  paddingBottom: 'var(--epods--space-inset-m)',
};

export const text: StyleObject = {
  fontSize: 'var(--epods--font-size-c5)',
  lineHeight: 'var(--epods--line-height-h4)',
};

export const cookiesInfoLink: StyleObject = {
  fontSize: 'var(--epods--font-size-c5)',
  lineHeight: 'var(--epods--line-height-h4)',
  fontWeight: '600 !important',
  color: 'var(--epods--color-text-inverted) !important',
  '::after': {
    backgroundColor: 'var(--epods--color-text-inverted) !important',
  },
};

export const linkStyle: StyleObject = {
  color: 'var(--epods--color-text-inverted) !important',
};

export const buttonSection: StyleObject = {
  display: 'flex',
  wrap: 'nowrap',
  gap: '16px',
  justifyContent: 'right',
};

export const secondaryButton: StyleObject = {
  textWrap: 'nowrap',
};

export const primaryButton: StyleObject = {
  textWrap: 'nowrap',
};

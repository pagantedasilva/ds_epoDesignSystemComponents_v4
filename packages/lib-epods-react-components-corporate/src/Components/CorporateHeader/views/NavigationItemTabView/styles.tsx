import { StyleObject } from 'src/Themes';

export const rootStyles: StyleObject = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--epods--space-inset-xxxs)',
  backgroundColor: 'unset',
  border: 'none',
  padding: 'var(--epods--space-inset-m)',
  cursor: 'pointer',
};

export const rootUnselectedStyles: StyleObject = {
  color: 'var(--epods--color-corporate-cool-grey-15)',
  ':after': {
    content: '""',
    width: '100%',
    height: '2px',
    backgroundColor: 'var(--epods--corporateheader-root-background-color)',
  },
  ':hover:after': {
    backgroundColor: 'var(--epods--color-corporate-cool-grey-15)',
  },
};

export const rootSelectedStyles: StyleObject = {
  color: 'var(--epods--color-corporate-red)',
  ':after': {
    content: '""',
    width: '100%',
    height: '2px',
    backgroundColor: 'var(--epods--color-corporate-red)',
  },
};

export const textWrapperStyles: StyleObject = {
  display: 'flex',
  gap: 'var(--epods--space-inset-xxs)',
};

export const textStyles: StyleObject = {
  fontSize: 'var(--epods--font-size-h6)',
  fontHeight: 'var(--epods--font-height-h6)',
  fontFamily: 'var(--epods--font-base-semibold)',
};

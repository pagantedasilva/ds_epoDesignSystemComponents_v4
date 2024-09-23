import React from 'react';
import { StyleObject } from 'src/Themes';

export const sockerSuperContainer = (variant:string) => ({
    width: '100%',
    backgroundColor: 'var(--epods--color-corporate-cool-grey-15)',
    display: variant === 'full' ? 'flex' : 'none',
    flex: 'row',
    justifyContent: 'center',
    paddingTop: '48px',
    paddingRight: '16px',
    paddingBottom: '48px',
    paddingLeft: '16px',
    gap: '32px',
  });

  export const sockerContainer: StyleObject = {
    display: 'flex',
    flex: 'row',
    justifyContent: 'center',
    width: '100%',
    maxWidth: '1200px',
    '@media (max-width: 768px)': {
      flexDirection: 'column',
    },
  };

  export const sockerSubContent: StyleObject = {
    width: '100%',
    display: 'flex',
    flexDirection: 'column' as 'column',
    alignItems: 'start',
  };

  export const footerContainer: StyleObject = {
    width: '100%',
    backgroundColor: 'var(--epods--color-corporate-cool-grey-29)',
    display: 'flex',
    flex: 'row',
    justifyContent: 'center',
    '@media (max-width: 768px)': {
      flexDirection: 'column',
    },
  };

  export const footerContent: StyleObject = {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'left',
    width: '100%',
    paddingTop: '16px',
    paddingRight: '16px',
    paddingBottom: '16px',
    paddingLeft: '16px',
    maxWidth: '1200px',
    gap: '32px',
    '@media (max-width: 768px)': {
      flexDirection: 'column',
      alignItems: 'left',
    },
  };

  export const sockerHeadingsStyles: StyleObject = {
    whiteSpace: 'nowrap',
    fontSize: '20px',
    fontWeight: '600',
    lineHeight: '24px',
    color: 'white',
  };

  export const sockerTextStyles: StyleObject = {
    whiteSpace: 'nowrap',
    fontSize: '16px',
    fontWeight: '600',
    lineHeight: '24px',
    color: 'var(--epods--color-corporate-cool-grey-78)',
    gap: '12px',
    '@media (max-width: 768px)': {
      display: 'none',
    },
  };

  export const footerTextStyles: StyleObject = {
    whiteSpace: 'nowrap',
    fontSize: '12px',
    fontWeight: '600',
    lineHeight: '18px',
    color: 'white',
  };

  export const hrStyle: StyleObject = {
    display: 'none',
    '@media (max-width: 768px)': {
      width: '100%',
      height: '1px',
      color: 'var(--epods--color-corporate-cool-grey-47)',
      display: 'block',
    },
  };

  export const socialMediaInfo: StyleObject = {
    border: '1px solid red',
    display: 'flex',
    justifyContent: 'left',
    alignContent: 'center',
    height: '40px',
    marginBottom: '32px',
    fontSize: '14px',
    lineHeight: '20px',
    color: 'var(--epods--color-corporate-cool-grey-78)',
    gap: '16px',
  }
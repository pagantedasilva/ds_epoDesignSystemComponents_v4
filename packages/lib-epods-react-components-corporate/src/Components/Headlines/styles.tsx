import { MIcon } from '@epo/epods-react-components/src/Components/Icon';
import React, { useEffect, useState } from 'react';
import { StyleObject } from 'src/Themes';
import { Checkbox } from '../Checkbox';
import { IHeadline } from './types';

export const headlineStyle: StyleObject = {
  fontFamily: 'var(--epods--font-primary)',
  fontWeight: '600',
  lineHeight: '24px',
  fontSize: '16px',
};

export const descriptionStyle: StyleObject = {
  fontFamily: 'var(--epods--font-primary)',
  fontWeight: '400',
  lineHeight: '20px',
  fontSize: '14px',
};

export const lineContainerStyle: StyleObject = {
  display: 'flex',
  alignItems: 'center',
  width: '100%',
  position: 'relative',
  marginBottom: '35px',
  marginTop: '15px',
};

export const lineStyle: StyleObject = {
  flexGrow: 1,
  border: 'none',
  borderTop: '1px solid var(--epods--color-corporate-cool-grey-78)',
  margin: 0,
};

export const textContainerStyle: StyleObject = {
  position: 'absolute',
  left: '50%',
  transform: 'translateX(-50%)',
  backgroundColor: '#fff',
  color: 'var(--epods--color-corporate-cool-grey-47)',
  border: '1px solid var(--epods--color-corporate-cool-grey-78)',
  borderRadius: '50px',
  padding: '0 10px',
};

export const textStyle: StyleObject = {
  whiteSpace: 'nowrap',
};

export const headerTextStyle: StyleObject = {
  fontFamily: 'var(--epods--font-primary)',
  fontWeight: '600',
  fontSize: '25px',
};

export const headerDescriptionStyles: StyleObject = {
  fontFamily: 'var(--epods--font-primary)',
  fontSize: '16px',
};

export const panelOverrides = (isExpanded: boolean) => ({
  ToggleIcon: {
    component: () => <MIcon size="36px" icon={isExpanded ? 'remove_circle' : 'add_circle'} />,
  },
  Header: {
    style: () => ({
      padding: '24px',
    }),
  },
  Content: {
    style: () => ({
      padding: '24px',
    }),
  },
});

export const flexContainerStyle: StyleObject = {
  display: 'flex',
  flexWrap: 'wrap',
};

export const flexChildStyle: StyleObject = {
  flex: '1 1 50%',
  boxSizing: 'border-box',
  padding: '10px',
};

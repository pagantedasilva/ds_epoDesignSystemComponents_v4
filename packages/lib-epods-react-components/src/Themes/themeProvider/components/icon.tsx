import { styled } from 'baseui';
import React from 'react';

export const Icon = {
  iconSizeXS: '16px',
  iconSizeS: '20px',
  iconSizeM: '24px',
  iconSizeL: '36px',
  iconSizeXL: '42px',
};

interface ICheckboxIcon {
  children: any;
  className: string;
}

const CheckboxIcon = styled<'i', ICheckboxIcon, any>('i', ({ $theme }) => {
  return {
    color: 'var(--epods--color-text-inverted)',
    fontSize: 'var(--epods--checkbox-size-base)',
    verticalAlign: '0',
  };
});

const CheckboxCheckIcon = (props: any) => {
  return <CheckboxIcon className="material-icons">checked</CheckboxIcon>;
};

const CheckboxIndeterminateIcon = (props: any) => {
  return <CheckboxIcon className="material-icons">checked</CheckboxIcon>;
};

export const IconsOverwrite = {
  icons: {
    Check: CheckboxCheckIcon,
    CheckIndeterminate: CheckboxIndeterminateIcon,
  },
};

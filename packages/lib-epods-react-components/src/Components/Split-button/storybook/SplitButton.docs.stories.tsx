import React from 'react';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { SplitButton } from '..';

export default {
  title: 'Basics/SplitButton/Examples',
  component: SplitButton,
  argTypes: {},
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};

export const Basic = ({ label }) => {

  const items = [
    { id: '001-id', label: 'Send', icon: 'send' },
    { id: '002-id', label: 'Preview', icon: false },
    { id: '003-id', label: 'Save', icon: false },
  ];

  return (
    <div className="p-m" style={{ height: '200px' }}>
      <SplitButton label={label} items={items} />
    </div>
  );
};

export const SizeMini = ({ label }) => {

  const items = [
    { id: '001-id', label: 'Send', icon: 'send' },
    { id: '002-id', label: 'Preview', icon: false },
    { id: '003-id', label: 'Save', icon: false },
  ];

  return (
    <div className="p-m" style={{ height: '200px' }}>
      <SplitButton size="mini" label={label} items={items} />
    </div>
  );
};

export const LabelFromOptions = ({ label }) => {

  const items = [
    { id: '001-id', label: 'Send', icon: 'send' },
    { id: '002-id', label: 'Preview', icon: false },
    { id: '003-id', label: 'Save', icon: false },
  ];

  return (
    <div className="p-m" style={{ height: '200px' }}>
      <SplitButton labelFromOptions label={label} items={items} />
    </div>
  );
};

export const ToogleActionButton = ({ label }) => {

  const items = [
    { id: '001-id', label: 'Send', icon: 'send' },
    { id: '002-id', label: 'Preview', icon: false },
    { id: '003-id', label: 'Save', icon: false },
  ];

  return (
    <div className="p-m" style={{ height: '200px' }}>
      <SplitButton toogleActionButton label={label} items={items} />
    </div>
  );
};

export const ThemeSecondary = ({ label }) => {

  const items = [
    { id: '001-id', label: 'Send', icon: 'send' },
    { id: '002-id', label: 'Preview', icon: false },
    { id: '003-id', label: 'Save', icon: false },
  ];

  return (
    <div className="p-m" style={{ height: '200px' }}>
      <SplitButton theme="secondary" label={label} items={items} labeledBy="icon" />
    </div>
  );
};

export const ThemeTertiary = ({ label }) => {

  const items = [
    { id: '001-id', label: 'Send', icon: 'send' },
    { id: '002-id', label: 'Preview', icon: false },
    { id: '003-id', label: 'Save', icon: false },
  ];

  return (
    <div className="p-m" style={{ height: '200px' }}>
      <SplitButton theme="tertiary" label={label} items={items} />
    </div>
  );
};

export const DisableAction = ({ label }) => {

  const items = [
    { id: '001-id', label: 'Send', icon: 'send' },
    { id: '002-id', label: 'Preview', icon: false },
    { id: '003-id', label: 'Save', icon: false },
  ];

  return (
    <div className="p-m" style={{ height: '200px' }}>
      <SplitButton actionButtonProps={{ disabled: true }} theme="tertiary" label={label} items={items} />
    </div>
  );
};

export const DisableOptions = ({ label }) => {

  const items = [
    { id: '001-id', label: 'Send', icon: 'send' },
    { id: '002-id', label: 'Preview', icon: false },
    { id: '003-id', label: 'Save', icon: false },
  ];

  return (
    <div className="p-m" style={{ height: '200px' }}>
      <SplitButton optionsButtonProps={{ disabled: true }} theme="tertiary" label={label} items={items} />
    </div>
  );
};

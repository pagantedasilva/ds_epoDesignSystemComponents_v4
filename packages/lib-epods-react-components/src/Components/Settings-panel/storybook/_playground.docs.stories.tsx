import React, { useState } from 'react';

import { Button } from '../../Button';
import { Primary } from '@storybook/addon-docs/blocks';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { focusRingInset } from '../../../Themes/base/focusRing';
import { SettingsPanel } from '..';

export default {
  title: 'Overlays/Settings Panel/Playground',
  //component: SettingsPanel,
  argTypes: {
    _mainTitle: {
      defaultValue: true,
      description: 'string',
      control: { type: 'boolean' },
    },
    _breadcrumbs: {
      defaultValue: true,
      description: 'any[]',
      control: { type: 'boolean' },
    },
    _secondLevelList: {
      defaultValue: true,
      description: 'React.ReactNode',
      control: { type: 'boolean' },
    },
    _secondaryTitle: {
      defaultValue: true,
      description: 'string',
      control: { type: 'boolean' },
    },
    _settingsContent: {
      defaultValue: true,
      description: 'React.ReactNode',
      control: { type: 'boolean' },
    },
    _showAutosave: {
      defaultValue: true,
      description: 'boolean',
      control: { type: 'boolean' },
    },
    _onAutosaveClick: {
      defaultValue: true,
      description: '(value: boolean) => void',
      control: { type: 'boolean' },
    },
    _onResetSettings: {
      defaultValue: true,
      description: '(e: any) => void',
      control: { type: 'boolean' },
    },
    _onCancel: {
      defaultValue: true,
      description: '(e: any) => void',
      control: { type: 'boolean' },
    },
    _onSave: {
      defaultValue: true,
      description: '(e: any) => void',
      control: { type: 'boolean' },
    },
    _closeable: {
      defaultValue: true,
      description: 'boolean',
      control: { type: 'boolean' },
    },
    _onClose: {
      defaultValue: true,
      description: '(e: any) => void',
      control: { type: 'boolean' },
    },
  },
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        type: 'code',
      },
    },
  },
};

export const Playground = (args: any) => {
  const mainTitle = 'Settings name';
  const breadcrumbs = [{ label: '1st level', href: 'javascript:void(0)' }, { label: '2nd level' }];
  const secondLevelList = (
    <Button
      theme="minimal"
      className="w-100"
      size="compact"
      iconAfter="navigate_next"
      overrides={{
        BaseButton: {
          style: {
            textAlign: 'left',
            justifyContent: 'space-between',
            borderWidth: '1px',
            borderStyle: 'solid',
            borderColor: 'transparent',
            ':hover': {
              borderColor: 'var(--epods--color-border)',
            },
            ':focus': focusRingInset,
          },
        },
      }}
    >
      Go to 2th level
    </Button>
  );
  const secondaryTitle = 'What setting control';
  const settingsContent = <PlaceholderComponent />;
  const showAutosave = true;
  const onAutosaveClick = (value) => {
    alert('On autosave click: ' + value.toString());
  };
  const onResetSettings = (e) => {
    alert('Reset settings');
  };
  const onCancel = (e) => {
    alert('Cancel settings');
  };
  const onSave = (e) => {
    alert('Save settings');
  };
  const closeable = true;
  const onClose = (e) => {
    alert('Close settings');
  };

  return (
    <div style={{ width: '300px' }} className="resizable">
      <SettingsPanel
        mainTitle={args._mainTitle && mainTitle}
        breadcrumbs={args._breadcrumbs && breadcrumbs}
        secondLevelList={args._secondLevelList && secondLevelList}
        secondaryTitle={args._secondaryTitle && secondaryTitle}
        settingsContent={args._settingsContent && settingsContent}
        showAutosave={args._showAutosave && showAutosave}
        onAutosaveClick={args._onAutosaveClick && onAutosaveClick}
        onResetSettings={args._onResetSettings && onResetSettings}
        onCancel={args._onCancel && onCancel}
        onSave={args._onSave && onSave}
        closeable={args._closeable && closeable}
        onClose={args._onClose && onClose}
      />
    </div>
  );
};

import React, { useState } from 'react';

import { Button } from '../../Button';
import { Primary } from '@storybook/addon-docs/blocks';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { DropdownButton } from '../../Dropdown-button';
import { focusRingInset } from '../../../Themes/base/focusRing';
import { SettingsPanel } from '..';

export default {
  title: 'Overlays/Settings Panel/Dropdown Example',
  component: SettingsPanel,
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

export const DropdownExample = () => {
  const [isPopoverOpen, setPopoverOpen] = useState(false);
  const [isLevel, setLevel] = useState(1);

  const mainTitle = 'Settings name';
  const breadcrumbs = [
    {
      label: '1st level',
      href: 'javascript:void(0)',
      onClick: () => {
        setLevel(1);
      },
    },
    { label: '2nd level' },
  ];
  const secondLevelList = (
    <Button
      theme="minimal"
      className="w-100"
      onClick={() => {
        setLevel(2);
      }}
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
  const settingsContent = <PlaceholderComponent info={isLevel == 2} />;
  const showAutosave = true;
  const onAutosaveClick = (value) => {
    alert('On autosave click: ' + value.toString());
  };
  const onResetSettings = (e) => {
    alert('Reset settings');
  };
  const onCancel = (e) => {
    setPopoverOpen(false);
  };
  const onSave = (e) => {
    setPopoverOpen(false);
  };
  const closeable = true;
  const onClose = (e) => {
    setPopoverOpen(false);
  };

  return (
    <DropdownButton
      isPopoverOpen={isPopoverOpen}
      icon="settings"
      aria-label="edit"
      styleListContainer={{
        width: '300px',
      }}
      onOpenCallback={() => {
        setPopoverOpen(true);
      }}
      onClose={() => {
        setPopoverOpen(false);
      }}
      nestedComponent={
        <SettingsPanel
          mainTitle={mainTitle}
          breadcrumbs={isLevel == 2 ? breadcrumbs : undefined}
          secondLevelList={isLevel == 1 ? secondLevelList : undefined}
          secondaryTitle={secondaryTitle}
          settingsContent={settingsContent}
          showAutosave={isLevel == 2}
          onAutosaveClick={isLevel == 2 ? onAutosaveClick : undefined}
          onResetSettings={isLevel == 2 ? onResetSettings : undefined}
          onCancel={onCancel}
          onSave={onSave}
          closeable={closeable}
          onClose={onClose}
        />
      }
    />
  );
};

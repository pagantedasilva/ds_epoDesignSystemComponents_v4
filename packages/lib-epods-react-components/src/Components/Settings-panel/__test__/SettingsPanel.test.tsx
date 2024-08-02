import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { SettingsPanel } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Item base component', () => {
  const mainTitle = 'Settings name';
  const breadcrumbs = [{ label: '1st level', href: 'javascript:void(0)' }, { label: '2nd level' }];
  const secondLevelList = <p>LIST</p>;
  const secondaryTitle = 'What setting control';
  const settingsContent = <p>CONTENT</p>;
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

  const DPComponentDefault = wrappedWithTheme(
    <SettingsPanel
      mainTitle={mainTitle}
      breadcrumbs={breadcrumbs}
      secondLevelList={secondLevelList}
      secondaryTitle={secondaryTitle}
      settingsContent={settingsContent}
      showAutosave={showAutosave}
      onAutosaveClick={onAutosaveClick}
      onResetSettings={onResetSettings}
      onCancel={onCancel}
      onSave={onSave}
      closeable={closeable}
      onClose={onClose}
    />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-epo="settings-panel"]')).toBeInTheDocument();
  });

  test('is rendered with main title', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-epo="settings-panel-title"]')).toBeInTheDocument();
    expect(container.querySelector('[data-epo="settings-panel-title"]')?.textContent).toBe(mainTitle);
  });
  test('is rendered with breadcrumbs', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-epo="settings-panel-breadcrumbs"]')).toBeInTheDocument();
  });
  test('is rendered with second level items', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-epo="settings-panel-secondlevel-list"]')).toBeInTheDocument();
  });
  test('is rendered with second title', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-epo="settings-panel-secondary-title"]')).toBeInTheDocument();
    expect(container.querySelector('[data-epo="settings-panel-secondary-title"]')?.textContent).toBe(secondaryTitle);
  });
  test('is rendered with content', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-epo="settings-panel-content"]')).toBeInTheDocument();
  });
  test('is rendered with autosave', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-epo="settings-panel-autosave"]')).toBeInTheDocument();
  });
  test('is rendered with reset', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-epotest="settings-panel-reset"]')).toBeInTheDocument();
  });
  test('is rendered with cancel', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-epotest="settings-panel-cancel"]')).toBeInTheDocument();
  });
  test('is rendered with save', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-epotest="settings-panel-save"]')).toBeInTheDocument();
  });
  test('is rendered with close', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-epo="settings-panel-close"]')).toBeInTheDocument();
  });
});

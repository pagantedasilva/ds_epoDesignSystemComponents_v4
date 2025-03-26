import React from 'react';
import { render, cleanup, fireEvent } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { SettingsPanel } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Item base component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  
  const mainTitle = 'Settings name';
  const breadcrumbs = [{ label: '1st level', href: 'javascript:void(0)' }, { label: '2nd level' }];
  const secondLevelList = <p>LIST</p>;
  const secondaryTitle = 'What setting control';
  const settingsContent = <p>CUSTOM CONTENT</p>;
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
  const mockOnCancel = jest.fn();
  const mockOnSave = jest.fn();
  const mockOnAutosaveClick = jest.fn();
  const mockOnResetSettings = jest.fn();
  const mockOnClose = jest.fn();

  const baseProps = {
    mainTitle: mainTitle,
    breadcrumbs: breadcrumbs,
    secondLevelList: secondLevelList,
    secondaryTitle: secondaryTitle,
    settingsContent: settingsContent,
    showAutosave: showAutosave,
    onAutosaveClick: onAutosaveClick,
    onResetSettings: onResetSettings,
    onCancel: onCancel,
    onSave: onSave,
    closeable: closeable,
    onClose: onClose,
  };

  const DPComponentDefault = wrappedWithTheme(
    <SettingsPanel
      {...baseProps}
    />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  }, 10000);

  test('is rendered', () => {
    const { container } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-epo="settings-panel"]')).toBeInTheDocument();
  });

  test('is rendered with main title and settingsContent', () => {
    const { container, getByText } = render(<DPComponentDefault />);
    expect(container.querySelector('[data-epo="settings-panel-title"]')).toBeInTheDocument();
    expect(container.querySelector('[data-epo="settings-panel-title"]')?.textContent).toBe(mainTitle);
    expect(getByText('CUSTOM CONTENT')).toBeInTheDocument();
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
    const autosave = container.querySelector('[data-epo="settings-panel-autosave"]');
    expect(autosave).toBeInTheDocument();
    expect(autosave).toHaveClass('px-m');
    expect(autosave).toHaveClass('flex-shrink-0');
    expect(autosave).toHaveClass('mb-l');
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

  test('Should render default mainTitle, secondaryTitle and settingsContent', () => {
    const DPComponentDef = wrappedWithTheme(
      <SettingsPanel />
    );

    const { getByText, queryByText, container } = render(<DPComponentDef />);
    const buttonReset = queryByText('Reset settings');
    expect(getByText('Settings name')).toBeInTheDocument();
    expect(getByText('What setting control')).toBeInTheDocument();
    expect(getByText('Placeholder:')).toBeInTheDocument();
    expect(getByText('add your custom content here')).toBeInTheDocument();
    expect(container.querySelector('[data-epo="settings-panel-autosave"]')).not.toBeInTheDocument();
    expect(container.querySelector('[data-epotest="settings-panel-reset"]')).not.toBeInTheDocument();
    expect(container.querySelector('[data-epotest="settings-panel-cancel"]')).not.toBeInTheDocument();
    expect(container.querySelector('[data-epotest="settings-panel-save"]')).not.toBeInTheDocument();
    expect(buttonReset).not.toBeInTheDocument();
  });

  test('Autosave is rendered with correct class when onCancel is enabled', () => {
    const DPComponentDef = wrappedWithTheme(
      <SettingsPanel showAutosave onCancel={mockOnCancel} />
    );
    const { container } = render(<DPComponentDef />);
    const autosave = container.querySelector('[data-epo="settings-panel-autosave"]');
    expect(autosave).toBeInTheDocument();
    expect(autosave).toHaveClass('mb-l');
  });

  test('Autosave is rendered with correct class when onSave is enabled', () => {
    const DPComponentDef = wrappedWithTheme(
      <SettingsPanel showAutosave onSave={mockOnSave} />
    );
    const { container } = render(<DPComponentDef />);
    const autosave = container.querySelector('[data-epo="settings-panel-autosave"]');
    expect(autosave).toBeInTheDocument();
    expect(autosave).toHaveClass('mb-l');
  });

  test('onAutosaveClick is executed when is changed autosave checkbox', () => {
    const DPComponentDef = wrappedWithTheme(
      <SettingsPanel showAutosave onAutosaveClick={mockOnAutosaveClick} />
    );
    const { getByRole } = render(<DPComponentDef />);
    const autosaveCheckbox = getByRole('checkbox');
    expect(autosaveCheckbox).toBeInTheDocument();
    expect(autosaveCheckbox).not.toBeChecked();

    fireEvent.click(autosaveCheckbox);
    expect(mockOnAutosaveClick).toHaveBeenCalledWith(true);
    expect(mockOnAutosaveClick).toHaveBeenCalledTimes(1);
    expect(autosaveCheckbox).toBeChecked();
  });

  test('onResetSettings is executed when is clicked Reset settings button', () => {
    const DPComponentDef = wrappedWithTheme(
      <SettingsPanel onResetSettings={mockOnResetSettings} />
    );
    const { container } = render(<DPComponentDef />);
    const resetButton = container.querySelector('button[data-epotest="settings-panel-reset"]') as Element | Node | Document | Window;
    expect(resetButton).toBeInTheDocument();

    fireEvent.click(resetButton);
    expect(mockOnResetSettings).toHaveBeenCalledTimes(1);
    expect(mockOnResetSettings).toHaveBeenCalledWith(expect.objectContaining({
      type: 'click',
    }));
  });

  test('onCancel is executed when is clicked Cancel button', () => {
    const DPComponentDef = wrappedWithTheme(
      <SettingsPanel onCancel={mockOnCancel} />
    );
    const { container } = render(<DPComponentDef />);
    const cancelButton = container.querySelector('button[data-epotest="settings-panel-cancel"]') as Element | Node | Document | Window;
    expect(cancelButton).toBeInTheDocument();

    fireEvent.click(cancelButton);
    expect(mockOnCancel).toHaveBeenCalledTimes(1);
    expect(mockOnCancel).toHaveBeenCalledWith(expect.objectContaining({
      type: 'click',
    }));
  });

  test('onSave is executed when is clicked Save button', () => {
    const DPComponentDef = wrappedWithTheme(
      <SettingsPanel onSave={mockOnSave} />
    );
    const { container } = render(<DPComponentDef />);
    const saveButton = container.querySelector('button[data-epotest="settings-panel-save"]') as Element | Node | Document | Window;
    expect(saveButton).toBeInTheDocument();

    fireEvent.click(saveButton);
    expect(mockOnSave).toHaveBeenCalledTimes(1);
    expect(mockOnSave).toHaveBeenCalledWith(expect.objectContaining({
      type: 'click',
    }));
  });

  test('onClose is executed when is clicked Close Settings button', () => {
    const DPComponentDef = wrappedWithTheme(
      <SettingsPanel closeable onClose={mockOnClose} />
    );
    const { getByLabelText } = render(<DPComponentDef />);
    const closeButton = getByLabelText('close settings') as Element | Node | Document | Window;
    expect(closeButton).toBeInTheDocument();

    fireEvent.click(closeButton);
    expect(mockOnClose).toHaveBeenCalledTimes(1);
    expect(mockOnClose).toHaveBeenCalledWith(expect.objectContaining({
      type: 'click',
    }));
  });
});

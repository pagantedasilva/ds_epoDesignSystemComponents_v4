import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';

import { DropdownButton } from '../';
import { withStyletronProvider, withThemeProvider, wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { IDummyProps } from '../types';

describe('Dropdown button component', () => {
  const onItemSelect = jest.fn();
  const DropdownButtonWithThemeDefault = wrappedWithTheme(
    <DropdownButton
      data-testid="epo-dropdown-button"
      styleListContainer={{
        width: '300px',
      }}
      theme="primary"
      onItemSelect={onItemSelect}
      items={[{ label: 'Item One' }, { label: 'Item Two' }, { label: 'Item Three' }, { label: 'Item Four' }]}
    />
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test.skip('has no a11y errors', async () => {
    const { container } = render(<DropdownButtonWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    render(<DropdownButtonWithThemeDefault />);
    expect(screen.getByRole('button')).toHaveAttribute('theme', 'primary');
  });

  test('opens the list', async () => {
    const DropdownComponent = wrappedWithTheme(
      <DropdownButton
        data-testid="epo-dropdown-button"
        styleListContainer={{
          width: '300px',
        }}
        onItemSelect={onItemSelect}
        items={[{ label: 'Item One' }, { label: 'Item Two' }, { label: 'Item Three' }, { label: 'Item Four' }]}
      />
    );
    render(<DropdownComponent />);
    await fireEvent.click(screen.getByRole('button'));

    expect(screen.getByText('Item One')).toBeInTheDocument();
    expect(screen.getByText('Item Two')).toBeInTheDocument();
    expect(screen.getByText('Item Three')).toBeInTheDocument();
  });

  test('selects an item from the list', async () => {
    const DropdownComponent = wrappedWithTheme(
      <DropdownButton
        data-testid="epo-dropdown-button"
        styleListContainer={{
          width: '300px',
        }}
        onItemSelect={onItemSelect}
        items={[{ label: 'Item One' }, { label: 'Item Two' }, { label: 'Item Three' }, { label: 'Item Four' }]}
      />
    );
    render(<DropdownComponent />);
    await fireEvent.click(screen.getByRole('button'));
    await fireEvent.click(screen.getByText('Item Two'));
    expect(onItemSelect).toHaveBeenCalledTimes(1);
  });

  test('is rendered with base icons', () => {
    const { container } = render(<DropdownButtonWithThemeDefault />);
    expect(container.querySelector('.icon-keyboard_arrow_down')).toBeInTheDocument();
  });

  test('renders as disabled when disabled prop is true', () => {
    const DropdownComponent = wrappedWithTheme(
      <DropdownButton
        data-testid="epo-dropdown-button"
        disabled={true}
        items={[{ label: 'Item One' }, { label: 'Item Two' }]}
      />
    );
    render(<DropdownComponent />);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  test('renders with default button type', () => {
    const DropdownComponent = wrappedWithTheme(
      <DropdownButton data-testid="epo-dropdown-button" items={[{ label: 'Item One' }, { label: 'Item Two' }]} />
    );
    render(<DropdownComponent />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('type', 'button');
  });

  test('renders with type button submit', () => {
    const DropdownComponent = wrappedWithTheme(
      <DropdownButton
        data-testid="epo-dropdown-button"
        type="submit"
        items={[{ label: 'Item One' }, { label: 'Item Two' }]}
      />
    );
    render(<DropdownComponent />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('type', 'submit');
  });

  test('assigns default testId to the component', () => {
    const DropdownComponent = wrappedWithTheme(
      <DropdownButton items={[{ label: 'Item One' }, { label: 'Item Two' }]} />
    );
    render(<DropdownComponent />);
    const dropdownElement = screen.getByTestId('epo-dropdownpanel');
    expect(dropdownElement).toBeInTheDocument();
  });

  test('assigns custom testId to the component', () => {
    const customTestId = 'custom-dropdown-id';
    const DropdownComponent = wrappedWithTheme(
      <DropdownButton items={[{ label: 'Item One' }, { label: 'Item Two' }]} testId={customTestId} />
    );
    render(<DropdownComponent />);
    const dropdownElement = screen.getByTestId(customTestId);
    expect(dropdownElement).toBeInTheDocument();
  });

  test('closes dropdown when setClose is called', () => {
    const DropdownComponent = wrappedWithTheme(
      <DropdownButton data-testid="epo-dropdown-button" items={[{ label: 'Item One' }, { label: 'Item Two' }]} />
    );
    render(<DropdownComponent />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(screen.getByText('Item One')).toBeInTheDocument();
    fireEvent.mouseDown(document.body);
    expect(screen.queryByText('Item One')).not.toBeInTheDocument();
  });

  test('calls onClose callback when dropdown closes', async () => {
    const onCloseMock = jest.fn();

    const DropdownComponent = wrappedWithTheme(
      <DropdownButton
        data-testid="epo-dropdown-button"
        onClose={onCloseMock}
        items={[{ label: 'Item One' }, { label: 'Item Two' }]}
      />
    );
    render(<DropdownComponent />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(screen.getByText('Item One')).toBeInTheDocument();
    fireEvent.mouseDown(document.body);
    expect(onCloseMock).toHaveBeenCalled();
  });

  test('opens dropdown when ArrowDown key is pressed', () => {
    const onKeyDownMock = jest.fn();

    const DropdownComponent = wrappedWithTheme(
      <DropdownButton
        data-testid="epo-dropdown-button"
        onKeyDown={onKeyDownMock}
        items={[{ label: 'Item One' }, { label: 'Item Two' }]}
      />
    );
    render(<DropdownComponent />);
    const button = screen.getByRole('button');
    fireEvent.keyDown(button, { key: 'ArrowDown' });
    expect(screen.getByText('Item One')).toBeInTheDocument();
    expect(onKeyDownMock).toHaveBeenCalledTimes(1);
  });

  test('closes dropdown and calls onClose by scroll event when closeOnScroll is true', () => {
    const onCloseMock = jest.fn();
    const DropdownComponent = wrappedWithTheme(
      <DropdownButton
        data-testid="epo-dropdown-button"
        closeOnScroll={true}
        onClose={onCloseMock}
        items={[{ label: 'Item One' }, { label: 'Item Two' }]}
      />
    );

    render(<DropdownComponent />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    fireEvent.scroll(document);
    expect(screen.queryByText('Item One')).not.toBeInTheDocument();
    expect(onCloseMock).toHaveBeenCalledTimes(1);
  });

  test('does not close dropdown and does not call onClose by scroll event when closeOnScroll is falsy', () => {
    const onCloseMock = jest.fn();
    const DropdownComponent = wrappedWithTheme(
      <DropdownButton
        data-testid="epo-dropdown-button"
        onClose={onCloseMock}
        items={[{ label: 'Item One' }, { label: 'Item Two' }]}
      />
    );

    render(<DropdownComponent />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    fireEvent.scroll(document);
    expect(screen.getByText('Item One')).toBeInTheDocument();
    expect(onCloseMock).not.toHaveBeenCalled();
  });

  test('attaches scroll listener to custom ref when closeOnScroll is a ref', () => {
    const mockAddEventListener = jest.spyOn(HTMLElement.prototype, 'addEventListener');

    const customRef = { current: document.createElement('div') };
    const DropdownComponent = wrappedWithTheme(
      <DropdownButton data-testid="epo-dropdown-button" closeOnScroll={customRef} items={[{ label: 'Item One' }]} />
    );
    render(<DropdownComponent />);
    expect(mockAddEventListener).toHaveBeenCalledWith('scroll', expect.any(Function), true);
    mockAddEventListener.mockRestore();
  });

  test('removes scroll listener from element referenced by closeOnScroll when closeOnScroll has a current property', () => {
    const removeEventListenerMock = jest.spyOn(HTMLElement.prototype, 'removeEventListener');
    const customRef = { current: document.createElement('div') };

    const DropdownComponent = wrappedWithTheme(
      <DropdownButton data-testid="epo-dropdown-button" closeOnScroll={customRef} items={[{ label: 'Item One' }]} />
    );
    const { unmount } = render(<DropdownComponent />);
    customRef.current.addEventListener('scroll', jest.fn(), true);

    unmount();
    expect(removeEventListenerMock).toHaveBeenCalledWith('scroll', expect.any(Function), true);
  });

  test('calls onOpenCallback when dropdown opens', () => {
    const onOpenCallbackMock = jest.fn();
    const DropdownComponent = wrappedWithTheme(
      <DropdownButton
        data-testid="epo-dropdown-button"
        items={[{ label: 'Item One' }, { label: 'Item Two' }]}
        onOpenCallback={onOpenCallbackMock}
      />
    );
    render(<DropdownComponent />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(onOpenCallbackMock).toHaveBeenCalled();
  });

  test('closes dropdown and calls onClose when Escape key is pressed and released (onEsc is triggered) with onClose provided', () => {
    const onCloseMock = jest.fn();
    const DropdownComponent = wrappedWithTheme(
      <DropdownButton
        data-testid="epo-dropdown-button"
        items={[{ label: 'Item One' }, { label: 'Item Two' }]}
        onClose={onCloseMock}
      />
    );
    render(<DropdownComponent />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(screen.getByText('Item One')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape', code: 'Escape' });
    fireEvent.keyUp(document, { key: 'Escape', code: 'Escape' });
    expect(screen.queryByText('Item One')).not.toBeInTheDocument();
    expect(onCloseMock).toHaveBeenCalled();
  });

  test('closes dropdown without errors when Escape key is pressed and released (onEsc is triggered) without onClose provided', () => {
    const DropdownComponent = wrappedWithTheme(
      <DropdownButton
        data-testid="epo-dropdown-button"
        items={[{ label: 'Item One' }, { label: 'Item Two' }]}
        onClose={undefined}
      />
    );
    render(<DropdownComponent />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(screen.getByText('Item One')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape', code: 'Escape' });
    fireEvent.keyUp(document, { key: 'Escape', code: 'Escape' });
    expect(screen.queryByText('Item One')).not.toBeInTheDocument();
  });

  test('renders nestedComponent when provided instead of List component', () => {
    const NestedComponent = () => <div>Custom Component Content</div>;

    const DropdownComponent = wrappedWithTheme(
      <DropdownButton
        data-testid="epo-dropdown-button"
        items={[{ label: 'Item One' }, { label: 'Item Two' }]}
        nestedComponent={<NestedComponent />}
      />
    );
    render(<DropdownComponent />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(screen.getByText('Custom Component Content')).toBeInTheDocument();
    expect(screen.queryByText('Item One')).not.toBeInTheDocument();
    expect(screen.queryByText('Item Two')).not.toBeInTheDocument();
  });

  test('does not display keyboard_arrow_down icon when iconChevron is false', () => {
    const DropdownComponent = wrappedWithTheme(
      <DropdownButton
        data-testid="epo-dropdown-button"
        items={[{ label: 'Item One' }, { label: 'Item Two' }]}
        iconChevron={false}
      />
    );
    const { container, getByRole } = render(<DropdownComponent />);
    const button = getByRole('button');
    fireEvent.click(button);
    expect(container.querySelector('[class*="keyboard_arrow_down"]')).not.toBeInTheDocument();
  });

  test('displays keyboard_arrow_down icon when iconChevron is not provided', () => {
    const DropdownComponent = wrappedWithTheme(
      <DropdownButton data-testid="epo-dropdown-button" items={[{ label: 'Item One' }, { label: 'Item Two' }]} />
    );

    const { container, getByRole } = render(<DropdownComponent />);
    const button = getByRole('button'); // Asegúrate de que el selector sea correcto
    fireEvent.click(button);
    expect(container.querySelector('[class*="keyboard_arrow_down"]')).toBeInTheDocument();
  });

  const ControlledDropdownButton = (props: Partial<IDummyProps>) => (
    <DropdownButton
      data-testid="epo-dropdown-button"
      items={[{ label: 'Item One' }, { label: 'Item Two' }]}
      {...props}
    />
  );
  const WrappedControlledDropdownButton = withStyletronProvider(
    withThemeProvider(ControlledDropdownButton)
  ) as React.ComponentType<Partial<IDummyProps>>;

  (
    [
      { state: 'open', isPopoverOpen: true },
      { state: 'closed', isPopoverOpen: false },
    ] as const
  ).forEach(({ state, isPopoverOpen }) => {
    test(`respects isPopoverOpen=${isPopoverOpen} and keeps the dropdown ${state} when the trigger is clicked`, () => {
      const onOpenCallbackMock = jest.fn();
      const { rerender } = render(
        <WrappedControlledDropdownButton isPopoverOpen={false} onOpenCallback={onOpenCallbackMock} />
      );

      if (isPopoverOpen) {
        rerender(<WrappedControlledDropdownButton isPopoverOpen={true} onOpenCallback={onOpenCallbackMock} />);
      }

      const assertItemVisibility = () => expect(Boolean(screen.queryByText('Item One'))).toBe(isPopoverOpen);

      assertItemVisibility();
      fireEvent.click(screen.getByRole('button'));
      assertItemVisibility();

      expect(onOpenCallbackMock).not.toHaveBeenCalled();
    });
  });
});

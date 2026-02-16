import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { toHaveNoViolations } from 'jest-axe';
import React from 'react';
import { DropdownButton } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Button } from '../../Button';
import { userEvent } from '@testing-library/user-event';

describe('DropdownButton component', () => {
  const onClickMock = jest.fn();
  const defaultItems = [{ label: 'Item One' }, { label: 'Item Two' }];

  const renderDropdownButton = (props = {}) => {
    const allProps = {
      buttonComponent: <Button>Click Me</Button>,
      items: defaultItems,
      onClick: onClickMock,
      'data-testid': 'dropdown-button',
      ...props,
    };

    const _DropdownButton = wrappedWithTheme(<DropdownButton {...allProps} />);

    return render(<_DropdownButton />);
  };

  afterEach(() => {
    cleanup();
    jest.clearAllMocks();
  });

  expect.extend(toHaveNoViolations);

  it.skip('has no a11y violations when open', async () => {
    const { container } = renderDropdownButton();

    expect(container).toHaveNoViolations();
  });

  describe('Core Functionality', () => {
    it('opens menu, calls onClick, and then closes menu when an item is selected', async () => {
      renderDropdownButton();

      fireEvent.click(screen.getByRole('button', { name: /click me/i }));

      const itemOne = screen.getByText('Item One');
      fireEvent.click(itemOne);

      expect(onClickMock).toHaveBeenCalledTimes(1);
      expect(screen.queryByText('Item One')).not.toBeInTheDocument();
    });

    it('should match the snapshot', () => {
      const { container } = renderDropdownButton();
      expect(container).toMatchSnapshot();
    });
  });

  describe('Overrides and Customization', () => {
    it('applies custom overrides to sub-components', async () => {
      const customOverrides = {
        ulProps: {
          'data-testid': 'custom-overridden-list',
        },
      };

      renderDropdownButton({ overrides: customOverrides });

      fireEvent.click(screen.getByRole('button'));

      await waitFor(
        () => {
          expect(screen.getByTestId('custom-overridden-list')).toBeInTheDocument();
        },
        { timeout: 10000 }
      );
    }, 15000);

    it('applies stylesOverrides to sub-components', async () => {
      const customStyles = {
        ulStyles: {
          backgroundColor: 'rgb(255, 0, 0)',
        },
      };

      renderDropdownButton({ stylesOverrides: customStyles });

      userEvent.click(screen.getByRole('button'));

      const listElement = await screen.findByRole('menu', {}, { timeout: 1000 });
      expect(listElement).toHaveStyle('background-color: rgb(255, 0, 0)');
    });
  });
});

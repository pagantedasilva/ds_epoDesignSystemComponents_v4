import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';

import { Dropdown } from '../';
import { Dropdown as DropdownBase } from '../base';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { MIcon } from '../../Icon';

describe('DropDown component', () => {
  let options = [
    { label: 'AntiqueWhite', id: '#FAEBD7' },
    { label: 'Aqua', id: '#00FFFF' },
    { label: 'Aquamarine', id: '#7FFFD4' },
    { label: 'Azure', id: '#F0FFFF' },
    { label: 'Beige', id: '#F5F5DC' },
  ];

  const onChange = jest.fn();
  const DPComponentDefault = wrappedWithTheme(
    <Dropdown
      data-testid="epo-dropdown"
      id="epo-dropdown-97586"
      value={[{ label: 'Azure', id: '#F0FFFF' }]}
      onChange={onChange}
      options={options}
    />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test.skip('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    render(<DPComponentDefault />);

    expect(screen.getByText('Azure')).toBeInTheDocument();
  });

  test('renders the list of items', async () => {
    render(<DPComponentDefault />);
    const azureElement = screen.getByText('Azure');
    await fireEvent.click(azureElement);

    expect(screen.getByText('AntiqueWhite')).toBeInTheDocument();
    expect(screen.getByText('Aqua')).toBeInTheDocument();
    expect(screen.getByText('Aquamarine')).toBeInTheDocument();
    expect(azureElement).toBeInTheDocument();
    expect(screen.getByText('Beige')).toBeInTheDocument();
  });

  test('lets the user to select a value', async () => {
    render(<DPComponentDefault />);

    const azureElement = screen.getByText('Azure');

    await fireEvent.click(azureElement);
    expect(azureElement).toBeInTheDocument();
    await fireEvent.click(screen.getByText('Aquamarine'));
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  test('in multi select mode', async () => {
    const DPComponent = wrappedWithTheme(
      <Dropdown
        id="epo-dropdown-97586"
        value={[{ label: 'Azure', id: '#F0FFFF' }]}
        preset={'multi'}
        onChange={onChange}
        options={options}
      />
    );
    render(<DPComponent />);

    expect(screen.getByText('Item(s) selected')).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument();

    await fireEvent.click(screen.getByText('Item(s) selected'));
    expect(screen.getByText('Beige')).toBeInTheDocument();
  });

  test('in multi select mode with tags', async () => {
    const DPComponent = wrappedWithTheme(
      <Dropdown
        data-testid="epo-dropdown"
        id="epo-dropdown-97586"
        value={[{ label: 'Azure', id: '#F0FFFF' }]}
        preset={'multi-tags'}
        onChange={onChange}
        options={options}
      />
    );
    const { container } = render(<DPComponent />);

    expect(screen.getByText('Azure')).toBeInTheDocument();
    expect(container.querySelector('.icon-close')).toBeInTheDocument();

    await fireEvent.click(screen.getByTestId('epo-dropdown').getElementsByClassName('icon-keyboard_arrow_down')[0]);
    expect(screen.getByText('Aqua')).toBeInTheDocument();
    expect(screen.getAllByRole('option')[2]).toBeInTheDocument();
    await fireEvent.click(screen.getByLabelText('Selected Azure.'));
    expect(screen.getByText('Azure')).toBeInTheDocument();
  });

  test('with status check before', async () => {
    const beforeOptions = {
      default: () => (
        <span style={{ paddingRight: '8px' }}>
          <MIcon icon="check" color="transparent" />
        </span>
      ),
      selected: () => (
        <span style={{ paddingRight: '8px' }}>
          {/* <MIcon icon="check" color="var(--epods--color-primary)" /> */}
          <MIcon icon="check" color="var(--epods--color-text-primary-action)" />
        </span>
      ),
    };

    const DPComponent = wrappedWithTheme(
      <Dropdown
        data-testid="epo-dropdown"
        id="epo-dropdown-97586"
        value={[{ label: 'Azure', id: '#F0FFFF' }]}
        searchable={false}
        clearable={false}
        itemBefore={beforeOptions}
        onChange={onChange}
        options={options}
      />
    );
    const { container } = render(<DPComponent />);

    expect(screen.getByText('Azure')).toBeInTheDocument();
    await fireEvent.click(screen.getByTestId('epo-dropdown').getElementsByClassName('icon-keyboard_arrow_down')[0]);
    expect(screen.getByText('AntiqueWhite')).toBeInTheDocument();
    expect(container.querySelector('.icon-check')).toBeInTheDocument();

    await fireEvent.click(screen.queryAllByText('Azure')[0]);
    expect(screen.getAllByRole('listbox')[0]).toBeInTheDocument();
  });

  test('with item after', async () => {
    const afterOptions = (color: string) => ({
      backgroundColor: color,
    });

    const options = [
      {
        label: 'BAliceBlue',
        id: '#F0F8FF',
        after: (
          <>
            <span style={afterOptions('#F0F8FF')}></span> #00FFFF
          </>
        ),
      },
      {
        label: 'AntiqueWhite',
        id: '#FAEBD7',
        after: (
          <>
            <span style={afterOptions('#FAEBD7')}></span> #00FFFF
          </>
        ),
      },
      {
        label: 'Aqua',
        id: '#00FFFF',
        after: (
          <>
            <span style={afterOptions('#00FFFF')}></span> #00FFFF
          </>
        ),
      },
      {
        label: 'Aquamarine',
        id: '#7FFFD4',
        after: (
          <>
            <span style={afterOptions('#7FFFD4')}></span> #7FFFD4
          </>
        ),
      },
      {
        label: 'Azure',
        id: '#F0FFFF',
        after: (
          <>
            <span style={afterOptions('#F0FFFF')}></span> #F0FFFF
          </>
        ),
      },
      {
        label: 'Beige',
        id: '#F5F5DC',
        after: (
          <>
            <span style={afterOptions('#F5F5DC')}></span> #F5F5DC
          </>
        ),
      },
    ];

    const DPComponent = wrappedWithTheme(
      <Dropdown
        data-testid="epo-dropdown"
        id="epo-dropdown-97586"
        value={[{ label: 'Azure', id: '#F0FFFF' }]}
        searchable={false}
        clearable={false}
        onChange={onChange}
        options={options}
      />
    );
    render(<DPComponent />);

    await fireEvent.click(screen.getByTestId('epo-dropdown').getElementsByClassName('icon-keyboard_arrow_down')[0]);
    expect(screen.getByText('Beige')).toBeInTheDocument();
    expect(screen.getByText('#F5F5DC')).toBeInTheDocument();

    await fireEvent.click(screen.queryAllByText('Azure')[0]);
    expect(screen.getByText('Azure')).toBeInTheDocument();
  });

  test('is rendered with base icons', async () => {
    render(<DPComponentDefault />);

    const arrowDown = screen.getByTestId('epo-dropdown').getElementsByClassName('icon-keyboard_arrow_down')[0];
    expect(arrowDown).toBeInTheDocument();
    await fireEvent.click(arrowDown);

    expect(screen.getByTestId('epo-dropdown').getElementsByClassName('icon-keyboard_arrow_up')[0]).toBeInTheDocument();
    expect(screen.getByTestId('epo-dropdown').getElementsByClassName('icon-close')[0]).toBeInTheDocument();
  });

  test('is rendered with search base icon', async () => {
    const DPComponent = wrappedWithTheme(
      <Dropdown
        data-testid="epo-dropdown"
        id="epo-dropdown-97586"
        value={[{ label: 'Azure', id: '#F0FFFF' }]}
        onChange={onChange}
        options={options}
        type="search"
      />
    );
    const { container } = render(<DPComponent />);

    expect(screen.getByText('Azure')).toBeInTheDocument();
    expect(container.querySelector('.icon-search')).toBeInTheDocument();
  });
});

describe('DropDown base component', () => {
  let options = [
    { label: 'AntiqueWhite', id: '#FAEBD7' },
    { label: 'Aqua', id: '#00FFFF' },
    { label: 'Aquamarine', id: '#7FFFD4' },
    { label: 'Azure', id: '#F0FFFF' },
    { label: 'Beige', id: '#F5F5DC' },
  ];

  const onChange = jest.fn();

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered and the list is open', async () => {
    const DPComponent = wrappedWithTheme(
      <DropdownBase
        data-testid="epo-dropdown-base"
        id="epo-dropdown-97586"
        value={[{ label: 'Azure', id: '#F0FFFF' }]}
        onChange={onChange}
        options={options}
      />
    );
    const { container } = render(<DPComponent />);

    expect(screen.getByText('Azure')).toBeInTheDocument();
    await fireEvent.click(screen.getByText('Azure'));

    expect(screen.getByText('Beige')).toBeInTheDocument();
  });
});

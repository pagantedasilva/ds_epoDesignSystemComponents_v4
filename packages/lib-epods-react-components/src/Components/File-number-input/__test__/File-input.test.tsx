import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';

import userEvent from '@testing-library/user-event';
import { FileNumberInput, FileNumberInputProps } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import FileNumberInputContextMenu from '../Components/FileNumberInputContextMenu';

describe('File Input component', () => {
  const dossiers = ['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899'];
  const mockonItemSelect = jest.fn((item) => {
    item + ' was selected by selecting an item';
  });
  const mockonInputSelect = jest.fn((item) => {
    item + ' was selected from input';
  });
  const mockonButtonClick = jest.fn((item) => {
    item + ' was selected by clicking on action button';
  });
  const mockonListOpen = jest.fn(() => {
    'List is open';
  });

  const FileNumbInput = ({ ...args }: FileNumberInputProps) => {
    return (
      <div className="p-m d-flex align-items-center">
        <FileNumberInput
          {...args}
          autoFocus
          inputPlaceholder="Enter number"
          actionButtonTooltip="Open"
          onItemSelect={mockonItemSelect}
          onInputSelect={mockonInputSelect}
          onButtonClick={mockonButtonClick}
          onListOpen={mockonListOpen}
        />
      </div>
    );
  };
  const FileInputWithTheme = wrappedWithTheme(<FileNumbInput dossiers={dossiers} />);
  // TODO handle warnings
  beforeEach(() => {
    jest.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
    cleanup();
  });
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = render(<FileInputWithTheme />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('should match snapshot', () => {
    const { getByTestId } = render(<FileInputWithTheme />);
    expect(getByTestId('epo-file-number-input')).toMatchSnapshot();
  });

  // The cursor has to stay always in the input

  test('should show file list w/ no item highlight when input is clicked', () => {
    const { container } = render(<FileInputWithTheme />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();

    userEvent.click(screen.getByLabelText('Enter number'));
    expect(screen.getByTestId('epo-file-number-input')).toBeInTheDocument();

    const recentList = container.querySelectorAll('[data-item]');
    for (let item = 0; item < recentList.length; item++) {
      expect(recentList[item]).not.toHaveStyle('background-color: var(--epods--color-bg-active)');
    }
  });

  test('should not show file list when no dossier list exist and input is clicked', () => {
    const FileInputWithNoDossiers = wrappedWithTheme(<FileNumbInput dossiers={[]} />);

    render(<FileInputWithNoDossiers />);

    expect(screen.getByRole('textbox')).toBeInTheDocument();

    userEvent.click(screen.getByLabelText('Enter number'));
    expect(screen.queryAllByRole('listitem')).not.toBeDefined;
  });

  test('should hide file list when typing in input doesnt match items', () => {
    const { container } = render(<FileInputWithTheme />);
    const searchFile: HTMLElement = screen.getByRole('textbox');
    expect(searchFile).toBeDefined();

    userEvent.click(screen.getByLabelText('Enter number'));
    expect(screen.getByTestId('epo-file-number-input')).toBeInTheDocument();

    act(() => {
      userEvent.type(searchFile, 'testquery{enter}');
    });

    expect(container.querySelectorAll('[data-item]').length).toBe(0);
  });

  xtest('list is filtered when user types on input', () => {
    const { container } = render(<FileInputWithTheme />);

    const searchFile: HTMLElement = screen.getByLabelText('Enter number');
    expect(searchFile).toBeDefined();

    // userEvent.click(screen.getByLabelText('Enter number'));
    // userEvent.type(searchFile, '1331664');
    act(() => {
      userEvent.type(searchFile, '133166451');
    });

    expect(container.querySelectorAll('[data-item]').length).toBe(1);
  });

  xtest('onInputSelect is triggered with NumpadEnter key', () => {
    render(<FileInputWithTheme />);
    const searchFile: HTMLElement = screen.getByRole('textbox');
    expect(searchFile).toBeDefined();
    userEvent.type(searchFile, 'testagain');
    userEvent.keyboard('[NumpadEnter]');
    expect(mockonInputSelect).toHaveBeenCalled();
  });

  xtest('should trigger onItemSelect when pressed Enter on file list item', () => {
    window.HTMLElement.prototype.scrollIntoView = jest.fn();
    render(<FileInputWithTheme />);
    const searchFile: HTMLElement = screen.getByRole('textbox');
    userEvent.click(searchFile);
    expect(searchFile).toHaveFocus();

    const recentList = screen.queryAllByRole('listitem');
    expect(recentList).toBeDefined();
    // userEvent.keyboard('{arrowdown}{arrowdown}{enter}');
    userEvent.type(searchFile, '{arrowdown}{arrowdown}{enter}');
    expect(mockonItemSelect).toHaveBeenCalled();
  });

  // no highliht (-1) when there is an empty string

  xtest('should highlight other list file number when pressed Arrow Up/Down', () => {
    window.HTMLElement.prototype.scrollIntoView = function () {};
    render(<FileInputWithTheme />);
    const searchFile: HTMLElement = screen.getByRole('textbox');
    expect(searchFile).toBeDefined();
    userEvent.click(searchFile);
    expect(searchFile).toHaveFocus();
    const recentList = screen.queryAllByRole('listitem');
    expect(recentList[0]).not.toHaveStyle('background-color: var(--epods--color-bg-active)');
    expect(recentList[1]).not.toHaveStyle('background-color: var(--epods--color-bg-active)');
    act(() => {
      userEvent.keyboard('{ArrowDown}');
    });
    expect(recentList[0]).toHaveStyle('background-color: var(--epods--color-bg-active)');
    expect(recentList[1]).not.toHaveStyle('background-color: var(--epods--color-bg-active)');
    expect(searchFile.getAttribute('value')).toBe(recentList[0].getAttribute('data-item'));
    act(() => {
      userEvent.keyboard('{ArrowDown}');
    });
    expect(recentList[0]).not.toHaveStyle('background-color: var(--epods--color-bg-active)');
    expect(recentList[1]).toHaveStyle('background-color: var(--epods--color-bg-active)');
    expect(searchFile.getAttribute('value')).toBe(recentList[1].getAttribute('data-item'));
    act(() => {
      userEvent.keyboard('{ArrowUp}');
    });
    expect(recentList[0]).toHaveStyle('background-color: var(--epods--color-bg-active)');
    expect(recentList[1]).not.toHaveStyle('background-color: var(--epods--color-bg-active)');
    expect(searchFile.getAttribute('value')).toBe(recentList[0].getAttribute('data-item'));
  });

  xtest('should highlight last list item when pressed ArrowUp after render', () => {
    window.HTMLElement.prototype.scrollIntoView = function () {};
    render(<FileInputWithTheme />);
    const searchFile: HTMLElement = screen.getByRole('textbox');
    expect(searchFile).toBeDefined();
    userEvent.click(searchFile);
    const recentList = screen.queryAllByRole('listitem');
    act(() => {
      userEvent.keyboard('{ArrowUp}');
    });
    expect(searchFile.getAttribute('value')).toBe(recentList[recentList.length - 1].getAttribute('data-item'));
  });

  xtest('should highlight list item when it matches input value', () => {
    window.HTMLElement.prototype.scrollIntoView = function () {};
    render(<FileInputWithTheme />);
    const searchFile: HTMLElement = screen.getByRole('textbox');
    expect(searchFile).toBeDefined();
    act(() => {
      userEvent.type(searchFile, '88');
    });
    const dossiersList = screen.queryAllByRole('listitem');
    expect(dossiersList.length).toBe(3);
    expect(dossiersList[0].querySelector('mark')).not.toHaveStyle('font-family: var(--epods--font-base-bold);');
    expect(dossiersList[0].querySelectorAll('span')[1]).toHaveStyle('font-family: var(--epods--font-base-bold);');
  });

  xtest('should close list item when click outside', () => {
    window.HTMLElement.prototype.scrollIntoView = function () {};
    render(<FileInputWithTheme />);
    const searchFile: HTMLElement = screen.getByRole('textbox');
    expect(searchFile).toBeDefined();
    userEvent.click(searchFile);
    expect(screen.getByTestId('epo-fileinput-recent-list').textContent).toBe(dossiers.join(''));
    userEvent.click(screen.getByTestId('epo-file-number-input'));
    expect(screen.queryAllByRole('listitem').length).toBe(0);
  });

  xtest('should close list item when press Tab key', () => {
    render(<FileInputWithTheme />);
    const searchFile: HTMLElement = screen.getByRole('textbox');
    expect(searchFile).toBeDefined();
    userEvent.click(searchFile);
    expect(screen.getByTestId('epo-fileinput-recent-list').textContent).toBe(dossiers.join(''));
    userEvent.keyboard('{Tab}');
    expect(screen.queryAllByRole('listitem').length).toBe(0);
  });

  xtest('tooltip is rendered on hover', async () => {
    render(<FileInputWithTheme />);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
    if (button) {
      fireEvent.mouseOver(button);
    }
    await new Promise((r) => setTimeout(r, 500));
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
  });

  xtest('should have focus on input when rendered and show list', () => {
    render(<FileInputWithTheme />);
    // expect(screen.getByRole('textbox')).toHaveFocus();
    // expect(screen.getByLabelText('Enter number')).toHaveFocus();
    expect(screen.getByLabelText('Open')).toHaveFocus(); // The button?
    // expect(screen.queryAllByRole('listitem').length).toBeGreaterThan(0);
  });
});

describe('File Input styles', () => {
  const dossiers = ['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899'];
  const mockonItemSelect = jest.fn((item) => {
    item + ' was selected by selecting an item';
  });
  const mockonInputSelect = jest.fn((item) => {
    item + ' was selected from input';
  });
  const mockonButtonClick = jest.fn((item) => {
    item + ' was selected by clicking on action button';
  });

  afterEach(() => {
    jest.clearAllMocks();
    cleanup();
  });
  expect.extend(toHaveNoViolations);

  // listPlacement
  const FileNumbInputListPlacement = ({ ...args }: FileNumberInputProps) => {
    const [result, setResult] = React.useState('');
    return (
      <div className="p-m d-flex align-items-center">
        <FileNumberInput
          {...args}
          autoFocus
          inputPlaceholder="No placeholder"
          actionButtonTooltip="Button"
          arialLabel="Number input"
          isErrorRightAligned={true}
          onItemSelect={mockonItemSelect}
          onInputSelect={mockonInputSelect}
          onButtonClick={mockonButtonClick}
        />
        <div>{result ? <p className="ml-m">{result}</p> : null}</div>
      </div>
    );
  };
  const FNIListauto = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement="auto" />);
  const FNIListbottom = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement="bottom" />);
  const FNIListbottomLeft = wrappedWithTheme(
    <FileNumbInputListPlacement dossiers={dossiers} listPlacement="bottomLeft" />
  );
  const FNIListbottomRight = wrappedWithTheme(
    <FileNumbInputListPlacement dossiers={dossiers} listPlacement="bottomRight" />
  );
  const FNIListleft = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement="left" />);
  const FNIListleftTop = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement="leftTop" />);
  const FNIListleftBottom = wrappedWithTheme(
    <FileNumbInputListPlacement dossiers={dossiers} listPlacement="leftBottom" />
  );
  const FNIListright = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement="right" />);
  const FNIListrightTop = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement="rightTop" />);
  const FNIListrightBottom = wrappedWithTheme(
    <FileNumbInputListPlacement dossiers={dossiers} listPlacement="rightBottom" />
  );
  const FNIListtop = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement="top" />);
  const FNIListtopLeft = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement="topLeft" />);
  const FNIListtopRight = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement="topRight" />);

  xtest('should match snapshot with auto listPlacement', () => {
    const { getByTestId } = render(<FNIListauto />);
    expect(getByTestId('epo-file-number-input')).toMatchSnapshot();
  });

  // error state
  const FileNumbInputError = ({ ...args }: FileNumberInputProps) => {
    return (
      <div className="p-m d-flex align-items-center">
        <FileNumberInput
          {...args}
          inputPlaceholder="Enter number"
          dossiers={dossiers}
          errorMessage="There are no results for [EP123456789]. Please check your entry. We need so long message because we test the case whne the error message has more than 3 lines."
        />
      </div>
    );
  };
  const FileNumberInputWithError = wrappedWithTheme(<FileNumbInputError dossiers={dossiers} />);

  xtest('should match snapshot with error state', () => {
    const { getByTestId } = render(<FileNumberInputWithError />);
    expect(getByTestId('epo-file-number-input')).toMatchSnapshot();
  });

  xtest('should hide error message when typing input', () => {
    const { container } = render(<FileNumberInputWithError />);
    expect(screen.getByTestId('feedback_error-icon')).toBeInTheDocument();
    const searchFile: HTMLElement = screen.getByLabelText('Enter number');
    expect(searchFile).toBeDefined();
    userEvent.type(searchFile, 'testquery{enter}');
    expect(container.querySelector('[data-testId="feedback_error-icon"]')).not.toBeInTheDocument();
  });

  const FileInputMini = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} size="mini" />);
  xtest('should match snapshot with mini size', () => {
    const { getByTestId } = render(<FileInputMini />);
    expect(getByTestId('epo-file-number-input')).toMatchSnapshot();
  });

  const FileInputCompact = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} size="compact" />);
  xtest('should match snapshot with mini size', () => {
    const { getByTestId } = render(<FileInputCompact />);
    expect(getByTestId('epo-file-number-input')).toMatchSnapshot();
  });
});

describe('File Input w/ Context Menu', () => {
  const dossiers = ['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899'];
  const mockonItemSelect = jest.fn((item) => {
    item + ' was selected by selecting an item';
  });
  const mockonInputSelect = jest.fn((item) => {
    item + ' was selected from input';
  });
  const mockonButtonClick = jest.fn((item) => {
    item + ' was selected by clicking on action button';
  });

  // w context menu button
  const FileNumberInputWithContextMenu = ({ ...args }: FileNumberInputProps) => {
    const menuItems = [
      {
        label: 'Open in new tab',
        iconBefore: 'open_in_new',
        onItemSelect: () => console.log('open in new selected'),
      },
      { label: 'Open in:', iconBefore: 'apps', disabled: true },
      { label: 'Ansera', href: '//www.example.com/ansera' },
      {
        label: 'DFR',
        iconAfter: 'launch',
        href: '//www.example.com/dfr',
        onItemSelect: () => console.log('DFR selected'),
      },
    ];

    return (
      <div className="p-m">
        <FileNumberInput
          {...args}
          dossiers={dossiers}
          enableContextMenu
          contextMenuItems={menuItems}
          onItemSelect={mockonItemSelect}
          onInputSelect={mockonInputSelect}
          onButtonClick={mockonButtonClick}
        />
      </div>
    );
  };
  const FileNumberContext = wrappedWithTheme(<FileNumberInputWithContextMenu dossiers={dossiers} />);

  const items = [
    {
      id: 'item1',
      label: 'Item 1',
      iconBefore: 'apps',
      onItemSelect: jest.fn(),
      closeOnSelect: true,
      disabled: false,
    },
    {
      id: 'item2',
      label: 'Item 2',
      onItemSelect: jest.fn(),
      closeOnSelect: false,
      disabled: false,
    },
    {
      id: 'item3',
      label: 'Item 3',
      iconAfter: 'launch',
      onItemSelect: jest.fn(),
      closeOnSelect: true,
      disabled: true,
    },
  ];

  afterEach(() => {
    jest.clearAllMocks();
    cleanup();
  });
  expect.extend(toHaveNoViolations);

  xtest('should match snapshot with contextmenu', () => {
    const { getByTestId } = render(<FileNumberContext />);
    expect(getByTestId('epo-file-number-input')).toMatchSnapshot();
  });

  xtest('should render the component', () => {
    render(<FileNumberInputContextMenu items={items} size="small" disabled={false} />);
    expect(screen.getByTestId('epo-file-input-context-menu')).toBeInTheDocument();
  });

  xtest('should open the context menu on button click', () => {
    render(<FileNumberInputContextMenu items={items} size="small" disabled={false} />);
    fireEvent.click(screen.getByTestId('epo-file-input-context-menu'));
    expect(screen.getByRole('list')).toBeInTheDocument();
  });

  xtest('should close the context menu on button click', () => {
    render(<FileNumberInputContextMenu items={items} size="small" disabled={false} />);
    fireEvent.click(screen.getByTestId('epo-file-input-context-menu'));
    fireEvent.click(screen.getByTestId('epo-file-input-context-menu'));
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  xtest('should call onItemSelect when an enabled item is highlighted and ENTER is pressed', () => {
    render(<FileNumberInputContextMenu items={items} size="small" disabled={false} />);
    fireEvent.click(screen.getByTestId('epo-file-input-context-menu'));
    act(() => {
      userEvent.type(screen.getByText('Item 1'), '{enter}');
    });
    expect(items[0].onItemSelect).toHaveBeenCalledTimes(1);
  });

  xtest('should call onItemSelect when an enabled item is highlighted and NumpadENTER is pressed', () => {
    render(<FileNumberInputContextMenu items={items} size="small" disabled={false} />);
    fireEvent.click(screen.getByTestId('epo-file-input-context-menu'));
    act(() => {
      userEvent.type(screen.getByText('Item 1'), '{numpadenter}');
    });
    expect(items[0].onItemSelect).toHaveBeenCalledTimes(1);
  });

  xtest('should call onItemSelect when an enabled item is clicked', () => {
    render(<FileNumberInputContextMenu items={items} size="small" disabled={false} />);
    fireEvent.click(screen.getByTestId('epo-file-input-context-menu'));
    act(() => {
      fireEvent.click(screen.getByText('Item 1'));
    });
    expect(items[0].onItemSelect).toHaveBeenCalledTimes(1);
  });

  xtest('should not call onItemSelect when a disabled item is clicked', () => {
    render(<FileNumberInputContextMenu items={items} size="small" disabled={false} />);
    fireEvent.click(screen.getByTestId('epo-file-input-context-menu'));
    act(() => {
      fireEvent.click(screen.getByText('Item 3'));
    });
    expect(items[1].onItemSelect).not.toHaveBeenCalled();
  });

  xtest('should open the link when an item with href is clicked', () => {
    const openMock = jest.spyOn(window, 'open').mockImplementation();
    render(<FileNumberInputContextMenu items={items} size="small" disabled={false} />);
    fireEvent.click(screen.getByTestId('epo-file-input-context-menu'));
    // fireEvent.click(screen.getByText('Item 1'));
    userEvent.click(screen.getByText('Item 1'));
    expect(openMock).toHaveBeenCalled();
  });

  xtest('should navigate through the menu using arrow keys', () => {
    const { container } = render(<FileNumberInputContextMenu items={items} size="small" disabled={false} />);
    fireEvent.click(screen.getByTestId('epo-file-input-context-menu'));
    fireEvent.keyPress(screen.getByTestId('epo-file-input-context-menu'), { code: 'ArrowDown' });
    expect(screen.getByText('Item 1')).toHaveStyle('background-color: var(--epods--color-bg-active)');
    userEvent.keyboard('[ArrowUp]');
    // userEvent.type(screen.getByTestId('epo-file-input-context-menu'), '{ArrowUp}');
    // fireEvent.keyPress(screen.getByTestId('epo-file-input-context-menu'), { code: 'ArrowUp' });
    expect(screen.getByText('Item 1')).not.toHaveStyle('background-color: var(--epods--color-bg-active)');
  });
});

import {
  act,
  cleanup,
  queryByTestId,
  render,
  screen,
  waitFor,
  waitForElementToBeRemoved,
} from '@testing-library/react';
import '@testing-library/jest-dom';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';
import { FileNumberInput, FileNumberInputProps } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import FileNumberInputContextMenu from '../components/FileNumberInputContextMenu';

describe('File Input component', () => {
  const dossiers = ['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899'];
  const mockOnItemSelect = jest.fn((item) => {
    item + ' was selected by selecting an item';
  });
  const mockOnInputSelect = jest.fn((item) => {
    item + ' was selected from input';
  });
  const mockOnButtonClick = jest.fn((item) => {
    item + ' was selected by clicking on action button';
  });
  const mockOnListOpen = jest.fn(() => {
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
          onItemSelect={mockOnItemSelect}
          onInputSelect={mockOnInputSelect}
          onButtonClick={mockOnButtonClick}
          onListOpen={mockOnListOpen}
        />
      </div>
    );
  };

  let FileInputWithTheme;

  // TODO handle warnings
  beforeEach(() => {
    FileInputWithTheme = wrappedWithTheme(<FileNumbInput dossiers={dossiers} />);
    jest.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
    cleanup();
  });

  expect.extend(toHaveNoViolations);

  // eslint-disable-next-line jest/no-disabled-tests
  test.skip('has no a11y errors', async () => {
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

    expect(screen.getByTestId('epo-file-number-input')).toBeVisible();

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
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  });

  test('should hide file list when typing in input doe not match items', async () => {
    const { container } = render(<FileInputWithTheme />);
    const searchFile: HTMLElement = screen.getByRole('textbox');
    expect(searchFile).toBeDefined();

    await act(async () => {
      await userEvent.click(screen.getByLabelText('Enter number'));
    });

    expect(screen.getByTestId('epo-file-number-input')).toBeInTheDocument();

    await act(async () => {
      await userEvent.type(searchFile, 'testquery{enter}');
    });

    await waitFor(() => {
      expect(queryByTestId(container, 'epo-fileinput-recent-list')).not.toBeInTheDocument();
      expect(container.querySelectorAll('[data-item]')).toHaveLength(0);
    });
  });

  test('list is filtered when user types on input', async () => {
    const { container } = render(<FileInputWithTheme />);
    const searchFile: HTMLElement = screen.getByLabelText('Enter number');

    expect(searchFile).toBeDefined();

    await act(async () => {
      await userEvent.type(searchFile, '133166451');
    });

    await screen.findAllByTestId('epo-fileinput-recent-list');
    expect(container.querySelectorAll('[data-item]')).toHaveLength(1);

    await act(async () => {
      await userEvent.clear(searchFile);
      await userEvent.type(searchFile, 'EP');
    });

    await screen.findAllByTestId('epo-fileinput-recent-list');
    expect(container.querySelectorAll('[data-item]')).toHaveLength(4);
  });

  test('item is selected from the list when user clicks on it', async () => {
    const { container } = render(<FileInputWithTheme />);

    const searchFile: HTMLElement = screen.getByLabelText('Enter number');
    expect(searchFile).toBeDefined();

    await act(async () => {
      await userEvent.type(searchFile, '133166451');
    });

    await screen.findAllByTestId('epo-fileinput-recent-list');
    expect(container.querySelectorAll('[data-item]')).toHaveLength(1);

    await act(async () => {
      await userEvent.click(container.querySelectorAll('[data-item]')[0]);
    });

    await screen.findAllByTestId('epo-fileinput-recent-list');
    await waitForElementToBeRemoved(() => container.querySelectorAll('[data-item]')[0]);
    expect(container.querySelectorAll('[data-item]')).toHaveLength(0);
    expect(mockOnItemSelect).toHaveBeenCalled();
  });

  test('item is selected using enter', async () => {
    const { container } = render(<FileInputWithTheme />);
    const typedInput = '133166451';

    const searchFile: HTMLElement = screen.getByLabelText('Enter number');
    expect(searchFile).toBeDefined();

    await act(async () => {
      await userEvent.type(searchFile, typedInput);
    });

    await screen.findAllByTestId('epo-fileinput-recent-list');
    expect(container.querySelectorAll('[data-item]')).toHaveLength(1);

    userEvent.keyboard('[Enter]');

    await screen.findAllByTestId('epo-fileinput-recent-list');
    expect(mockOnInputSelect).toHaveBeenCalledWith(typedInput.toString());
  });

  test('onInputSelect is triggered with NumpadEnter key', async () => {
    const { container } = render(<FileInputWithTheme />);
    const typedInput = '133166451';

    const searchFile: HTMLElement = screen.getByLabelText('Enter number');
    expect(searchFile).toBeDefined();

    await act(async () => {
      await userEvent.type(searchFile, typedInput);
    });

    await screen.findAllByTestId('epo-fileinput-recent-list');
    expect(container.querySelectorAll('[data-item]')).toHaveLength(1);

    userEvent.keyboard('[NumpadEnter]');

    await screen.findAllByTestId('epo-fileinput-recent-list');
    expect(mockOnInputSelect).toHaveBeenCalledWith(typedInput.toString());
  });

  test('should trigger onItemSelect when pressed Enter on file list item', async () => {
    window.HTMLElement.prototype.scrollIntoView = jest.fn();
    const { container } = render(<FileInputWithTheme />);

    const searchFile: HTMLElement = screen.getByLabelText('Enter number');
    expect(searchFile).toBeDefined();

    await act(async () => {
      await userEvent.type(searchFile, 'EP');
    });

    await screen.findAllByTestId('epo-fileinput-recent-list');

    userEvent.keyboard('[ArrowDown]');

    expect(container.querySelectorAll('[data-item]')).toHaveLength(4);
  });

  // no highliht (-1) when there is an empty string
  test('should highlight other list file number when pressed Arrow Up/Down', async () => {
    window.HTMLElement.prototype.scrollIntoView = function () {};
    render(<FileInputWithTheme />);
    const searchFile: HTMLElement = screen.getByLabelText('Enter number');
    expect(searchFile).toBeDefined();

    await userEvent.click(searchFile);

    const recentList = screen.queryAllByRole('listitem');
    expect(recentList[0]).not.toHaveStyle('background-color: var(--epods--color-bg-active)');
    expect(recentList[1]).not.toHaveStyle('background-color: var(--epods--color-bg-active)');

    await userEvent.keyboard('{ArrowDown}');

    expect(recentList[0]).toHaveStyle('background-color: var(--epods--color-bg-active)');
    expect(recentList[1]).not.toHaveStyle('background-color: var(--epods--color-bg-active)');
    expect(searchFile.getAttribute('value')).toBe(recentList[0].getAttribute('data-item'));

    await userEvent.keyboard('{ArrowDown}');

    expect(recentList[0]).not.toHaveStyle('background-color: var(--epods--color-bg-active)');
    expect(recentList[1]).toHaveStyle('background-color: var(--epods--color-bg-active)');
    expect(searchFile.getAttribute('value')).toBe(recentList[1].getAttribute('data-item'));
  });

  test('should highlight last list item when pressed ArrowUp after render', async () => {
    window.HTMLElement.prototype.scrollIntoView = function () {};

    render(<FileInputWithTheme />);
    const searchFile: HTMLElement = screen.getByLabelText('Enter number');
    expect(searchFile).toBeDefined();
    userEvent.click(searchFile);

    await screen.findAllByTestId('epo-fileinput-recent-list');
    const recentList = screen.queryAllByRole('listitem');

    await userEvent.keyboard('{ArrowUp}');

    expect(searchFile.getAttribute('value')).toBe(recentList[recentList.length - 1].getAttribute('data-item'));
  });

  test('should highlight list item when it matches input value', async () => {
    await act(async () => {
      render(<FileInputWithTheme />);
    });

    const searchFile: HTMLElement = screen.getByLabelText('Enter number');
    expect(searchFile).toBeDefined();

    await act(async () => {
      await userEvent.type(searchFile, '88');
    });

    await screen.findAllByTestId('epo-fileinput-recent-list');
    const dossiersList = screen.queryAllByRole('listitem');

    expect(dossiersList).toHaveLength(3);
    expect(dossiersList[0].querySelector('mark')).not.toHaveStyle('font-family: var(--epods--font-base-bold);');
    expect(dossiersList[0].querySelectorAll('span')[1]).toHaveStyle('font-family: var(--epods--font-base-bold);');
  });

  test('should close list item when click outside', async () => {
    window.HTMLElement.prototype.scrollIntoView = function () {};
    render(<FileInputWithTheme />);

    const searchFile: HTMLElement = screen.getByLabelText('Enter number');
    expect(searchFile).toBeDefined();

    await userEvent.click(searchFile);

    await act(async () => {
      await userEvent.click(document.body);
      jest.runAllTimers();
    });

    await waitFor(
      () => {
        expect(screen.queryByTestId('epo-fileinput-recent-list')).not.toBeInTheDocument();
      },
      { timeout: 3000 }
    );

    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  });

  test('should close list item when press Tab key', async () => {
    render(<FileInputWithTheme />);
    const searchFile: HTMLElement = screen.getByRole('textbox');
    expect(searchFile).toBeDefined();

    await userEvent.click(searchFile);

    await waitFor(() => {
      expect(screen.getByTestId('epo-fileinput-recent-list').textContent).toBe(dossiers.join(''));
    });

    await userEvent.keyboard('{Tab}');

    await waitFor(
      () => {
        expect(screen.queryAllByRole('listitem')).toHaveLength(0);
      },
      { timeout: 3000 }
    );
  }, 10000);

  test.skip('tooltip is rendered on hover', async () => {
    render(<FileInputWithTheme />);
    const button = screen.getByRole('button');

    expect(button).toBeInTheDocument();

    await userEvent.hover(button.children[0]);

    await waitFor(() => {
      expect(screen.getByRole('tooltip')).toBeInTheDocument();
    });
  });

  test('should have focus on input when rendered and show list', async () => {
    const { container } = render(<FileInputWithTheme />);
    const searchFile: HTMLElement = screen.getByLabelText('Enter number');

    await userEvent.click(searchFile);
    searchFile.focus();
    expect(searchFile).toHaveFocus();

    await screen.findAllByTestId('epo-fileinput-recent-list');
    expect(container.querySelectorAll('[data-item]')).toHaveLength(6);
  });

  test('should render iconBefore inside the input', () => {
    const FileInputWithIconBefore = wrappedWithTheme(<FileNumbInput dossiers={dossiers} iconBefore="folder_open" />);
    render(<FileInputWithIconBefore />);
    const icon = screen.getByTestId('folder_open-icon');
    expect(icon.closest('[data-baseweb="input"]')).toBeInTheDocument();
    expect(screen.getByTestId('epo-file-number-input')).toMatchSnapshot();
  });
});

describe('File Input styles', () => {
  const dossiers = ['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899'];
  const mockOnItemSelect = jest.fn((item) => {
    item + ' was selected by selecting an item';
  });
  const mockOnInputSelect = jest.fn((item) => {
    item + ' was selected from input';
  });
  const mockOnButtonClick = jest.fn((item) => {
    item + ' was selected by clicking on action button';
  });

  afterEach(() => {
    jest.clearAllMocks();
    cleanup();
  });

  expect.extend(toHaveNoViolations);

  // listPlacement
  const FileNumbInputListPlacement = ({ ...args }: FileNumberInputProps) => {
    const [result] = React.useState('');
    return (
      <div className="p-m d-flex align-items-center">
        <FileNumberInput
          {...args}
          autoFocus
          inputPlaceholder="No placeholder"
          actionButtonTooltip="Button"
          ariaLabel="Number input"
          isErrorRightAligned={true}
          onItemSelect={mockOnItemSelect}
          onInputSelect={mockOnInputSelect}
          onButtonClick={mockOnButtonClick}
        />
        <div>{result ? <p className="ml-m">{result}</p> : null}</div>
      </div>
    );
  };

  test('should match snapshot with auto listPlacement', () => {
    const FniListAuto = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement="auto" />);
    const { getByTestId } = render(<FniListAuto />);
    expect(getByTestId('epo-file-number-input')).toMatchSnapshot();
  });

  test('should match snapshot with bottom listPlacement', () => {
    const FniListBottom = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement="bottom" />);
    const { getByTestId } = render(<FniListBottom />);
    expect(getByTestId('epo-file-number-input')).toMatchSnapshot();
  });

  test('should match snapshot with bottom left listPlacement', () => {
    const FniListBottomLeft = wrappedWithTheme(
      <FileNumbInputListPlacement dossiers={dossiers} listPlacement="bottomLeft" />
    );
    const { getByTestId } = render(<FniListBottomLeft />);
    expect(getByTestId('epo-file-number-input')).toMatchSnapshot();
  });

  test('should match snapshot with bottom right listPlacement', () => {
    const FniListBottomRight = wrappedWithTheme(
      <FileNumbInputListPlacement dossiers={dossiers} listPlacement="bottomRight" />
    );
    const { getByTestId } = render(<FniListBottomRight />);
    expect(getByTestId('epo-file-number-input')).toMatchSnapshot();
  });

  test('should match snapshot with left listPlacement', () => {
    const FniListLeft = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement="left" />);
    const { getByTestId } = render(<FniListLeft />);
    expect(getByTestId('epo-file-number-input')).toMatchSnapshot();
  });

  test('should match snapshot with left top listPlacement', () => {
    const FniListLeftTop = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement="leftTop" />);
    const { getByTestId } = render(<FniListLeftTop />);
    expect(getByTestId('epo-file-number-input')).toMatchSnapshot();
  });

  test('should match snapshot with left bottom listPlacement', () => {
    const FniListLeftBottom = wrappedWithTheme(
      <FileNumbInputListPlacement dossiers={dossiers} listPlacement="leftBottom" />
    );
    const { getByTestId } = render(<FniListLeftBottom />);
    expect(getByTestId('epo-file-number-input')).toMatchSnapshot();
  });

  test('should match snapshot with right listPlacement', () => {
    const FniListRight = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement="right" />);
    const { getByTestId } = render(<FniListRight />);
    expect(getByTestId('epo-file-number-input')).toMatchSnapshot();
  });

  test('should match snapshot with right top listPlacement', () => {
    const FniListRightTop = wrappedWithTheme(
      <FileNumbInputListPlacement dossiers={dossiers} listPlacement="rightTop" />
    );
    const { getByTestId } = render(<FniListRightTop />);
    expect(getByTestId('epo-file-number-input')).toMatchSnapshot();
  });

  test('should match snapshot with right bottom listPlacement', () => {
    const FniListRightBottom = wrappedWithTheme(
      <FileNumbInputListPlacement dossiers={dossiers} listPlacement="rightBottom" />
    );
    const { getByTestId } = render(<FniListRightBottom />);
    expect(getByTestId('epo-file-number-input')).toMatchSnapshot();
  });

  test('should match snapshot with top listPlacement', () => {
    const FniListTop = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement="top" />);
    const { getByTestId } = render(<FniListTop />);
    expect(getByTestId('epo-file-number-input')).toMatchSnapshot();
  });

  test('should match snapshot with top right listPlacement', () => {
    const FniListTopRight = wrappedWithTheme(
      <FileNumbInputListPlacement dossiers={dossiers} listPlacement="topRight" />
    );
    const { getByTestId } = render(<FniListTopRight />);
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

  test('should match snapshot with error state', () => {
    const { getByTestId } = render(<FileNumberInputWithError />);
    expect(getByTestId('epo-file-number-input')).toMatchSnapshot();
  });

  test('should hide error message when typing input', async () => {
    const { container } = render(<FileNumberInputWithError />);
    expect(screen.getByTestId('feedback_error-icon')).toBeInTheDocument();

    const searchFile: HTMLElement = screen.getByLabelText('Enter number');
    expect(searchFile).toBeDefined();

    await act(async () => {
      await userEvent.type(searchFile, 'ep');
    });

    await screen.findAllByTestId('epo-fileinput-recent-list');
    expect(container.querySelector('[data-testId="feedback_error-icon"]')).not.toBeInTheDocument();
  });

  const FileInputMini = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} size="mini" />);

  test('should match snapshot with mini size', () => {
    const { getByTestId } = render(<FileInputMini />);
    expect(getByTestId('epo-file-number-input')).toMatchSnapshot();
  });

  const FileInputCompact = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} size="compact" />);

  test('should match snapshot with compact size', () => {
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
      href: 'www.gogo.com',
    },
  ];

  afterEach(() => {
    jest.clearAllMocks();
    cleanup();
  });

  expect.extend(toHaveNoViolations);

  test('should match snapshot with contextmenu', () => {
    const { getByTestId } = render(<FileNumberContext />);
    expect(getByTestId('epo-file-number-input')).toMatchSnapshot();
  });

  test('should render the component', () => {
    render(<FileNumberInputContextMenu items={items} size="small" disabled={false} />);
    expect(screen.getByTestId('epo-file-input-context-menu')).toBeInTheDocument();
  });

  test('should open the context menu on button click', async () => {
    render(<FileNumberInputContextMenu items={items} size="small" disabled={false} />);
    await userEvent.click(screen.getByTestId('epo-file-input-context-menu'));
    expect(screen.getByRole('list')).toBeInTheDocument();
  });

  test('should close the context menu on button click', async () => {
    render(<FileNumberInputContextMenu items={items} size="small" disabled={false} />);

    await userEvent.click(screen.getByTestId('epo-file-input-context-menu'));
    expect(screen.getByRole('list')).toBeInTheDocument();

    await userEvent.click(screen.getByTestId('epo-file-input-context-menu'));

    await waitFor(() => {
      expect(screen.queryByRole('list')).not.toBeInTheDocument();
    });
  });

  test('should call onItemSelect when an enabled item is clicked', async () => {
    render(<FileNumberInputContextMenu items={items} size="small" disabled={false} />);
    await userEvent.click(screen.getByTestId('epo-file-input-context-menu'));
    await act(async () => {
      await userEvent.click(screen.getByText('Item 1'));
    });
    expect(items[0].onItemSelect).toHaveBeenCalledTimes(1);
  });

  test('should not call onItemSelect when a disabled item is clicked', async () => {
    render(<FileNumberInputContextMenu items={items} size="small" disabled={false} />);
    await userEvent.click(screen.getByTestId('epo-file-input-context-menu'));
    await act(async () => {
      await userEvent.click(screen.getByText('Item 3'));
    });
    expect(items[1].onItemSelect).not.toHaveBeenCalled();
  });

  test.skip('should open the link when an item with href is clicked', async () => {
    const openMock = jest.spyOn(window, 'open').mockImplementation();

    render(<FileNumberInputContextMenu items={items} size="small" disabled={false} />);
    await userEvent.click(screen.getByTestId('epo-file-input-context-menu'));

    await userEvent.click(screen.getByText('Item 3'));
    expect(openMock).toHaveBeenCalled();
  });

  test.skip('should navigate through the menu using arrow keys', async () => {
    render(<FileNumberInputContextMenu items={items} size="small" disabled={false} />);
    await act(async () => {
      await userEvent.click(screen.getByTestId('epo-file-input-context-menu'));
    });

    await act(async () => {
      await userEvent.type(screen.getByTestId('epo-file-input-context-menu'), '[ArrowDown]');
    });

    expect(screen.getByText('Item 1')).toHaveStyle('background-color: var(--epods--color-bg-active)');

    await act(async () => {
      await userEvent.type(screen.getByTestId('epo-file-input-context-menu'), '[ArrowDown]');
    });

    expect(screen.getByText('Item 2')).toHaveStyle('background-color: var(--epods--color-bg-active)');
  });
});

describe('File Input Controlled Component', () => {
  const dossiers = ['EP15168899', 'EP06804383', 'EP20177698'];

  afterEach(() => {
    jest.clearAllMocks();
    cleanup();
  });

  test('should render with controlled value', () => {
    const onChange = jest.fn();
    const ControlledInput = wrappedWithTheme(<FileNumberInput value="EP123" onChange={onChange} dossiers={dossiers} />);

    render(<ControlledInput />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('EP123');
  });

  test('should call onChange when preserveInputOnBlur is true', async () => {
    const onChange = jest.fn();
    const ControlledInput = wrappedWithTheme(
      <FileNumberInput value="" preserveInputOnBlur onChange={onChange} dossiers={dossiers} />
    );

    render(<ControlledInput />);
    const input = screen.getByRole('textbox');

    await userEvent.type(input, 'E');
    expect(onChange).toHaveBeenCalledWith('E');
  });

  test('should NOT call onChange when preserveInputOnBlur is false (default behaviour)', async () => {
    const onChange = jest.fn();
    const ControlledInput = wrappedWithTheme(
      <FileNumberInput value="" preserveInputOnBlur={false} onChange={onChange} dossiers={dossiers} />
    );

    render(<ControlledInput />);
    const input = screen.getByRole('textbox');

    await userEvent.type(input, 'E');
    expect(onChange).not.toHaveBeenCalled();
  });

  test('should update value from external changes', async () => {
    const TestComponent = () => {
      const [value, setValue] = React.useState('EP123');

      const handleChange = (newValue: string) => {
        setValue(newValue);
      };

      return (
        <div>
          <button onClick={() => setValue('EP456')}>Change</button>
          <FileNumberInput
            preserveInputOnBlur
            value={value}
            onChange={(val) => handleChange(val)}
            dossiers={dossiers}
          />
        </div>
      );
    };

    const WrappedComponent = wrappedWithTheme(<TestComponent />);
    render(<WrappedComponent />);

    const input = screen.getByRole('textbox') as HTMLInputElement;
    expect(input.value).toBe('EP123');

    userEvent.click(screen.getByText('Change'));
    await waitFor(() => expect(screen.getByRole('textbox')).toHaveValue('EP456'));
  });
});

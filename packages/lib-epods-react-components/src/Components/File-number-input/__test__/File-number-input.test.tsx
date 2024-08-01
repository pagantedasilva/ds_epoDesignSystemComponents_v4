import React from 'react';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { BaseProvider } from 'baseui';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme } from '../../../Themes/themeProvider/ThemeProvider';

import { FileNumberInput, FileNumberInputProps } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import userEvent from '@testing-library/user-event';
import { keyboard } from '@testing-library/user-event/dist/keyboard';
import { PLACEMENT } from 'baseui/popover';
import FileNumberInputContextMenu from '../Components/FileNumberInputContextMenu';

describe('File Input component', () => {
  const mockDossiers = ['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899'];
  const mockonItemSelect = jest.fn((item) => {
    item + ' was selected by selecting an item';
  });
  const mockonInputSelect = jest.fn((item) => {
    item + ' was selected from input';
  });
  const mockonButtonClick = jest.fn((item) => {
    item + ' was selected by clicking on action button';
  });

  const FileNumbInput = (props: FileNumberInputProps) => {
    //default values for props
    const {
      disabled,
      autoFocus,
      listPlacement = 'auto',
      arialLabel = 'Number input',
      actionButtonTooltip = 'Open',
      inputPlaceholder = 'Enter number',
      dossiers = mockDossiers,
      isErrorRightAligned = true,
      enableContextMenu = false,
      contextMenuItems = [],
      ...rest
    } = props;

    const [result, setResult] = React.useState('');
    const engine = new Styletron({ prefix: 'epo_' });
    return (
      <StyletronProvider value={engine}>
        <BaseProvider theme={Theme}>
          <div className="p-m d-flex align-items-center">
            <FileNumberInputContextMenu
              dossiers={dossiers}
              disabled={disabled}
              autoFocus={autoFocus}
              listPlacement={listPlacement}
              arialLabel={arialLabel}
              actionButtonTooltip={actionButtonTooltip}
              inputPlaceholder={inputPlaceholder}
              isErrorRightAligned={isErrorRightAligned}
              enableContextMenu={enableContextMenu}
              contextMenuItems={contextMenuItems}
              onItemSelect={mockonItemSelect}
              onInputSelect={mockonInputSelect}
              onButtonClick={mockonButtonClick}
              {...rest}
            />
            <div>{result ? <p className="ml-m">{result}</p> : null}</div>
          </div>
        </BaseProvider>
      </StyletronProvider>
    );
  };

  afterEach(() => {
    jest.clearAllMocks();
    cleanup();
  });
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = render(<FileNumbInput dossiers={mockDossiers} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  xtest('should match snapshot', () => {
    const { getByTestId } = render(<FileNumbInput dossiers={mockDossiers} />);
    expect(getByTestId('epo-file-number-input')).toMatchSnapshot();
  });
});

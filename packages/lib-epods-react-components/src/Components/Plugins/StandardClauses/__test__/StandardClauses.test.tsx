import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { BaseProvider } from 'baseui';
import React, { useState } from 'react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { StandardClauses as StandardClausesComponent } from '..';
import { Theme } from '../../../../Themes/themeProvider/ThemeProvider';
import { Button } from '../../../Button';
import { dataSC } from '../../MockData';
import { keyboard } from '@testing-library/user-event/dist/keyboard';
import userEvent from '@testing-library/user-event';
import { actions } from 'react-table';
import { act } from 'react-test-renderer';

const StandardClauses = (props: { handleClose: () => void; handleSave: (text: string) => void }) => {
  const engine = new Styletron({ prefix: 'epo_' });
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => {
    setIsOpen(false);
    props.handleClose();
  };
  const handleSave = (e) => {
    props.handleSave(e);
  };
  return (
    <StyletronProvider value={engine}>
      <BaseProvider theme={Theme}>
        <Button data-testid="open-sc-dialog" onClick={() => setIsOpen(true)}>
          Open standard clauses
        </Button>
        <StandardClausesComponent
          openModal={isOpen}
          standardCauses={dataSC}
          handleClose={handleClose}
          handleSave={handleSave}
        ></StandardClausesComponent>
      </BaseProvider>
    </StyletronProvider>
  );
};

describe('Standard clauses plugin', () => {
  // Removed console.warn from testing logs
  beforeEach(() => {
    jest.spyOn(console, 'warn').mockImplementation(() => {});
  });
  afterEach(() => {
    cleanup();
  });

  test('is correctly rendered', () => {
    render(<StandardClauses handleClose={() => {}} handleSave={(e) => {}} />);
    fireEvent.click(screen.getByTestId('open-sc-dialog'));
    expect(screen.getByTestId('epods-standard-clauses-dialog')).toBeInTheDocument();
    expect(screen.getByTestId('epods-standard-clauses-context')).toBeInTheDocument();
  });

  test('is correctly closed', () => {
    render(<StandardClauses handleClose={() => {}} handleSave={(e) => {}} />);
    fireEvent.click(screen.getByTestId('open-sc-dialog'));
    expect(screen.getByTestId('epods-standard-clauses-dialog')).toBeInTheDocument();
    expect(screen.getByTestId('epods-standard-clauses-context')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Cancel'));
    expect(screen.queryByTestId('epods-standard-clauses-dialog')).not.toBeInTheDocument();
    expect(screen.queryByTestId('epods-standard-clauses-context')).not.toBeInTheDocument();
  });

  test('close event is triggered', () => {
    const mockHandleClose = jest.fn();
    const mockHandleSave = jest.fn();
    render(<StandardClauses handleClose={mockHandleClose} handleSave={mockHandleSave} />);
    fireEvent.click(screen.getByTestId('open-sc-dialog'));
    fireEvent.click(screen.getByText('Cancel'));
    expect(mockHandleClose).toHaveBeenCalledTimes(1);
  });

  test('insert button disabled if no option is selected', () => {
    const mockHandleClose = jest.fn();
    const mockHandleSave = jest.fn();
    render(<StandardClauses handleClose={mockHandleClose} handleSave={mockHandleSave} />);
    fireEvent.click(screen.getByTestId('open-sc-dialog'));
    const insertButton: HTMLButtonElement = screen.getByText('Insert');
    expect(insertButton).toBeDisabled();
    fireEvent.click(insertButton);
    expect(mockHandleSave).not.toBeCalled();
  });

  test('save event is triggered', () => {
    const mockHandleClose = jest.fn();
    const mockHandleSave = jest.fn();
    render(<StandardClauses handleClose={mockHandleClose} handleSave={mockHandleSave} />);
    fireEvent.click(screen.getByTestId('open-sc-dialog'));
    // Selecting 'Quality of documents' -> 'Typeface'
    fireEvent.click(screen.getByText('Quality of documents'));
    fireEvent.click(screen.getByText('Typeface'));
    fireEvent.click(screen.getByText('Insert'));
    expect(mockHandleSave).toHaveBeenCalledTimes(1);
    expect(mockHandleSave).toHaveBeenCalledWith(
      expect.stringContaining('The examination as to formal requirements has revealed that')
    );
  });

  test('search filters elements', () => {
    const mockHandleClose = jest.fn();
    const mockHandleSave = jest.fn();
    render(<StandardClauses handleClose={mockHandleClose} handleSave={mockHandleSave} />);
    fireEvent.click(screen.getByTestId('open-sc-dialog'));
    const accordionComponent = screen.getByTestId('epods-sc-accordion');
    const searchComponent = screen.getByPlaceholderText('Search standard clauses') as HTMLInputElement;
    expect(accordionComponent.childElementCount).toEqual(dataSC.length);
    // Only 'Summary of consultation' should be displayed
    userEvent.type(searchComponent, 'summ');
    expect(accordionComponent.childElementCount).toEqual(1);
    expect(screen.getByText('Summary of consultation')).toBeInTheDocument();
    searchComponent.setSelectionRange(0, 4);
    userEvent.type(searchComponent, '{backspace}');
    expect(accordionComponent.childElementCount).toEqual(dataSC.length);
  });
});

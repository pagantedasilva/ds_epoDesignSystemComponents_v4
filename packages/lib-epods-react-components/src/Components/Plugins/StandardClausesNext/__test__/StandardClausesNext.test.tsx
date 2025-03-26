import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { BaseProvider } from 'baseui';
import React, { useState } from 'react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { StandardClausesNext as StandardClausesComponent } from '..';
import { Theme } from '../../../../Themes/themeProvider/ThemeProvider';
import { Button } from '../../../Button';
import { dataSC } from '../../MockData';
import userEvent from '@testing-library/user-event';

const StandardClausesNext = (props: { handleClose: () => void; handleSave: (text: string) => void; minSearchLength?:number}) => {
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
  const mockHandleClose = jest.fn();
  const mockHandleSave = jest.fn();

  afterEach(() => {
    jest.restoreAllMocks();
    cleanup();
  });

  test('is correctly rendered', () => {
    render(<StandardClausesNext handleClose={mockHandleClose} handleSave={mockHandleSave} />);
    fireEvent.click(screen.getByTestId('open-sc-dialog'));
    expect(screen.getByTestId('epods-standard-clauses-dialog')).toBeInTheDocument();
    expect(screen.getByTestId('epods-standard-clauses-context')).toBeInTheDocument();
  });

  // TODO: investigate and fix issue with failing test on CI
  test.skip('search filters elements', async () => {
    render(<StandardClausesNext handleClose={mockHandleClose} handleSave={mockHandleSave} />);
    fireEvent.click(screen.getByTestId('open-sc-dialog'));
    const accordionComponent = screen.getByTestId('epods-sc-accordion');
    const searchComponent = screen.getByPlaceholderText('Search') as HTMLInputElement;
    expect(accordionComponent.childElementCount).toEqual(dataSC.length);
    // Only 'Summary of consultation' should be displayed
    act(() => {
      userEvent.type(searchComponent, 'summ');
    });
    await waitFor(() => expect(accordionComponent.childElementCount).toEqual(1));
    expect(screen.getByText('Summary of consultation')).toBeInTheDocument();
    searchComponent.setSelectionRange(0, 4);
    act(() => {
      userEvent.clear(searchComponent);
    });
    await waitFor(() => expect(accordionComponent.childElementCount).toEqual(dataSC.length));
  }, 6000);

  test('is correctly closed', () => {
    render(<StandardClausesNext handleClose={() => {}} handleSave={(e) => {}} />);
    fireEvent.click(screen.getByTestId('open-sc-dialog'));
    expect(screen.getByTestId('epods-standard-clauses-dialog')).toBeInTheDocument();
    expect(screen.getByTestId('epods-standard-clauses-context')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Close'));
    expect(screen.queryByTestId('epods-standard-clauses-dialog')).not.toBeInTheDocument();
    expect(screen.queryByTestId('epods-standard-clauses-context')).not.toBeInTheDocument();
  });

  test('close event is triggered', () => {
    render(<StandardClausesNext handleClose={mockHandleClose} handleSave={mockHandleSave} />);
    fireEvent.click(screen.getByTestId('open-sc-dialog'));
    fireEvent.click(screen.getByText('Close'));
    expect(mockHandleClose).toHaveBeenCalledTimes(1);
  });

  test('insert button disabled if no option is selected', () => {
    render(<StandardClausesNext handleClose={mockHandleClose} handleSave={mockHandleSave} />);
    fireEvent.click(screen.getByTestId('open-sc-dialog'));
    const insertButton: HTMLButtonElement = screen.getByText('Insert');
    const insertAndCloseButton: HTMLButtonElement = screen.getByText('Insert and close');
    expect(insertButton).toBeDisabled();
    expect(insertAndCloseButton).toBeDisabled();
    fireEvent.click(insertButton);
    expect(mockHandleSave).not.toBeCalled();
  });

  test('save event is triggered', () => {
    render(<StandardClausesNext handleClose={mockHandleClose} handleSave={mockHandleSave} />);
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

  // TODO: investigate and fix issue with failing test on CI
  test.skip('search filters elements when typing', async () => {
    render(<StandardClausesNext handleClose={mockHandleClose} handleSave={mockHandleSave} />);
    fireEvent.click(screen.getByTestId('open-sc-dialog'));
  
    const accordionComponent = screen.getByTestId('epods-sc-accordion');
    const searchComponent = screen.getByPlaceholderText('Search') as HTMLInputElement;
  
    expect(accordionComponent.childElementCount).toEqual(dataSC.length);
  
    act(() => {
      userEvent.type(searchComponent, 'summ');
    });
  
    await waitFor(() => expect(accordionComponent.childElementCount).toEqual(1));
  }, 10000); 
  
  // TODO: investigate and fix issue with failing test on CI
  test.skip('search resets when clearing input', async () => {
    render(<StandardClausesNext handleClose={mockHandleClose} handleSave={mockHandleSave} />);
    fireEvent.click(screen.getByTestId('open-sc-dialog'));
  
    const accordionComponent = screen.getByTestId('epods-sc-accordion');
    const searchComponent = screen.getByPlaceholderText('Search') as HTMLInputElement;
  
    act(() => {
      userEvent.type(searchComponent, 'summ');
    });
  
    await waitFor(() => expect(accordionComponent.childElementCount).toEqual(1));
  
    act(() => {
      searchComponent.setSelectionRange(0, 4);
      userEvent.clear(searchComponent);
    });
  
    await waitFor(() => expect(accordionComponent.childElementCount).toEqual(dataSC.length));
  }, 10000);
  
});

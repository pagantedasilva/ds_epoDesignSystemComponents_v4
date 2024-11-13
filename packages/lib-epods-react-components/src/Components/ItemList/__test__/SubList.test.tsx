import React from 'react';
import { render, cleanup, fireEvent, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { useSelectHandler } from '../components/Utils';
import { useSimpleFocusManager } from '../../../Lib/SimpleFocusManager';
import { SubList } from '../components/SubItems';

jest.mock('../components/Utils', () => ({

    useSelectHandler: jest.fn(),
}));
jest.mock('../../../Lib/SimpleFocusManager', () => ({
    useSimpleFocusManager: jest.fn(),
}));

describe('SubList Component', () => {
    const mockOnClickHandler = jest.fn();
    const mockHandleKeyDown = jest.fn();

    beforeEach(() => {
        (useSelectHandler as jest.Mock).mockReturnValue({
            selectedOption: ['id'],
            setSelectedOption: jest.fn(),
            onClickHandler: mockOnClickHandler,
        });

        (useSimpleFocusManager as jest.Mock).mockReturnValue({
            handleKeyDown: mockHandleKeyDown,
            setupParent: jest.fn(),
            parentRef: { current: null },
        });
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    expect.extend(toHaveNoViolations);

    test('SubList has no a11y errors', async () => {
        const TestComponent = () => {
            const { selectedOption, setSelectedOption, onClickHandler } = useSelectHandler();

            return (
                <SubList
                    onSelect={(subitem, clickedItem) => {
                        onClickHandler(['id'], () => console.log("callback"));
                        console.log(selectedOption, clickedItem, subitem);
                    }}
                    parentSelected={selectedOption.find((s) => s === 'id')}
                    items={[
                        {
                            id: '0.3.2.1',
                            label: 'Subitem 201',
                        },
                        {
                            id: '0.3.2.2',
                            label: 'Subitem 202',
                            actions: [
                                {
                                    icon: 'apps',
                                    onClick: () => alert('action 2.1a'),
                                    'aria-label': 'Apps action',
                                },
                                {
                                    icon: 'home',
                                    onClick: () => alert('action 2.2b'),
                                    'aria-label': 'Home action',
                                },
                            ],
                        },
                    ]}
                    path="id"
                    selectedPath={selectedOption}
                />
            );
        };

        const { container } = render(<TestComponent />);
        const results = await axe(container);
        expect(results).toHaveNoViolations();
    });

    test('should render items and call onClickHandler with correct arguments', () => {
        const items = [
            { id: '0.3.2.1', label: 'Subitem 201' },
            { id: '0.3.2.2', label: 'Subitem 202', actions: [{ icon: 'apps', 'aria-label': 'Apps action' }] },
        ];
        const onSelectMock = jest.fn();
        const { getByText } = render(
            <SubList
                onSelect={onSelectMock}
                items={items}
                path="id"
                selectedPath={['id']}
            />
        );

        fireEvent.click(getByText('Subitem 201'));

        expect(onSelectMock).toHaveBeenCalledWith(['id', '0.3.2.1'], '0.3.2.1');
        expect(onSelectMock).toHaveBeenCalledTimes(1);
    });

    test('should call handleKeyDown when navigating with keyboard', () => {
        const items = [
            { id: '0.3.2.1', label: 'Subitem 201' },
            { id: '0.3.2.2', label: 'Subitem 202', actions: [{ icon: 'apps', 'aria-label': 'Apps action' }] },
        ];

        const { getByText } = render(
            <SubList
                onSelect={() => { }}
                items={items}
                path="id"
                selectedPath={['id']}
            />
        );

        fireEvent.keyDown(getByText('Subitem 201'), { key: 'ArrowDown' });
        expect(mockHandleKeyDown).toHaveBeenCalledWith(expect.any(Object), 0, items.length);
    });

});
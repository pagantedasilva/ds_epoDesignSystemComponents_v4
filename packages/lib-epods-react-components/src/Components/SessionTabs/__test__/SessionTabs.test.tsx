import React, { useState } from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import SessionTabs from '../component/SessionTabs/SessionTabs';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('SessionTabs component', () => {
    const activateTab = jest.fn();
	const swapSession = jest.fn();
	const onDropdownAction = jest.fn();

    const SessionsTab = (args: any) => {
        const numTabs = 3;

        const proceduralTabs = Array.from({ length: numTabs }, (_, index) => ({
            id: index.toString(),
            name: `Tab ${index + 1}`,
            editName: newName => {
                handleNameChange(newName, index.toString());
            },
            disabled: index === 2,
        }));
    
        const [tabs, setTabs] = useState(proceduralTabs);
    
        const [selectedTab, setSelectedTab] = useState(args.activeItemId);
        const dropdownOptions = args.dropdownOptions;
        const contextMenuOptions = args.contextMenuOptions;
    
        const swapElements = (index1, index2) => {
            let newTabs = Array.from(tabs);
            let temp = newTabs[index1];
            newTabs[index1] = newTabs[index2];
            newTabs[index2] = temp;
            setTabs(newTabs);
        };
    
        const handleAction = (action, tabId) => {
            switch (action.item.actionId) {
                case 'clone':
                    const selectedTab = tabs.find(tab => tab.id === tabId);
                    if (selectedTab) {
                        const newCloneTabs = tabs.concat([
                            {
                                id: tabs.length.toString(),
                                name: selectedTab.name,
                                editName: (newName: any) => {},
                                disabled: false,
                            },
                        ]);
                        setTabs(newCloneTabs);
                    }
                    break;
                case 'delete':
                    const newDeleteTabs = tabs.filter(tab => tab.id !== tabId);
                    setTabs(newDeleteTabs);
                    setSelectedTab(newDeleteTabs[0].id);
                    break;
            }
        };
    
        const handleCreateTab = e => {
            const id = (tabs.length + 1).toString();
            const newTab = {
                id: tabs.length.toString(),
                name: `Tab ${id}`,
                editName: newName => {
                    handleNameChange(newName, id);
                },
                disabled: false,
            };
            const newTabs = tabs.concat([newTab]);
            setTabs(newTabs);
        };
    
        const handleNameChange = (newName, id) => {
            setTabs(prevTabs => {
                return prevTabs.map(tab => {
                    if (tab.id === id) {
                        return { ...tab, name: newName };
                    } else {
                        return tab;
                    }
                });
            });
        };
    
        return (
            <div className="p-m" data-testid="epo-tabs">
                <SessionTabs
				 	activateTab={setSelectedTab}
                    items={tabs}
                    createTab={handleCreateTab}
                    activeItemId={selectedTab && selectedTab.toString()}
                    allowCreate={args.allowCreate}
                    allowEdit={args.allowEdit}
                    allowDnd={args.allowDnd}
                    swapSession={swapElements}
                    dropdownOptions={dropdownOptions}
                    contextMenuOptions={contextMenuOptions}
                    onDropdownAction={handleAction}
                />
                <p>Content for {tabs.find(tab => tab.id == selectedTab)?.name}</p>
            </div>
        );
    };

    const SessionTabsComponent = wrappedWithTheme(<SessionsTab/>);

	window.ResizeObserver = jest.fn().mockImplementation(() => ({
		observe: jest.fn(),
		unobserve: jest.fn(),
		disconnect: jest.fn(),
	}));

	// const SessionTabsComponent = wrappedWithTheme(
	// 	<div style={{ width: '400px', marginLeft: '40px' }}>
	// 		<SessionTabs data-testid="epo-tabs"/>
	// 	</div>,
	// );

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
        const { container } = render(<SessionTabsComponent />);
        const results = await axe(container);
        expect(results).toHaveNoViolations();
    });

	test('is rendered with default props', () => {
		const { getByTestId } = render(<SessionTabsComponent />);
		expect(getByTestId('epo-tabs')).toMatchSnapshot();
	});

    test('should change active tab', () => {
		render(<SessionTabsComponent />);
        // screen.debug();
        const tabs = screen.queryAllByTestId("session-tabs-tab");
        fireEvent.focus(tabs[1]);
        expect(document.activeElement).toHaveTextContent('Tab 2');
        expect(screen.queryByText('Content for Tab 1')).not.toBeInTheDocument();
        fireEvent.click(tabs[0]);
        // expect(activateTab).toHaveBeenCalled();
        expect(document.activeElement).toHaveTextContent('Tab 1');
        expect(screen.getByText('Content for Tab 1')).toBeInTheDocument();
    });
    
    test.only('should create new tab', () => {
        render(<SessionTabsComponent />);
        const tabsBefore = screen.queryAllByTestId("session-tabs-tab");
        expect(tabsBefore.length).toBe(3);
        const newSessionBtt = screen.queryByTestId("add-new-session-link");
        console.log(newSessionBtt?.outerHTML);
        // fireEvent.click(screen.getByText('New session'));
        // const tabsAfter = screen.queryAllByTestId("session-tabs-tab");
        // expect(tabsAfter.length).toBe(4);
        /*
        - The example has "TEST TAB 2" selected by default.
        - Click "+ New session". 
            - Expected result: A new tab with name "TEST TAB 4" appears.
        - Click the newly created "TEST TAB 4". 
            - Expected result: Active tab and content changes.
        */ 
    });
    
    test('should rename tab', () => {
        render(<SessionTabsComponent />);
        const tabs = screen.queryAllByTestId("session-tabs-tab");
        /*
        - The example has "TEST TAB 2" selected by default.
        - Click in the title of the active tab "TEST TAB 2". 
            - Expected result: The tab name is an input.
        - Replace the content with "TEST TAB 2 RENAMED".
        - Click in the tab content (outside the tab). 
            - Expected result: The tab title is updated.
        */ 
    });
    
    xtest('should move tab', () => {
        const { getByTestId } = render(<SessionTabsComponent />);

        /* 
        // Get references to the tabs
        const tab1 = screen.getByText('Content for Tab 1');
        const tab2 = screen.getByText('Content for Tab 2');
        
        const itemToBeDragged = tab2;
        const placeToDrop = screen.getByTestId("drop box 2");
        fireEvent.dragStart(itemToBeDragged);
        fireEvent.dragEnter(placeToDrop);
        fireEvent.dragOver(placeToDrop);
        fireEvent.drop(placeToDrop);
        
        // Check if tab1 comes before tab2 in the DOM
        expect(element1.compareDocumentPosition(element2) & Node.DOCUMENT_POSITION_FOLLOWING).toBeGreaterThan(0); // or Node.DOCUMENT_POSITION_PRECEDING
        */
    });

    /* 
    05. Actions - context menu (right click)
            - The example has "TEST TAB 2" selected by default.
            - Right-click in the active tab.
                - Expected result: a contextual menu appears.
            - Click "Clone". 
                - Expected result: A new tab appears with the same name at the end of the tabs.
            - Right-click in the active tab.
                - Expected result: a contextual menu appears.
            - Click "Delete".
                - Expected result: The tab dissapears and the first one is active.
                    

    06. Actions - Dropdown button (options)
            - The example has "TEST TAB 2" selected by default.
            - Click in the 3-dots icon of the active tab.
                - Expected result: a contextual menu appears.
            - Click "Clone". 
                - Expected result: A new tab appears with the same name at the end of the tabs.
            - Click in the 3-dots icon of the active tab.
                - Expected result: a contextual menu appears.
            - Click "Delete".
                - Expected result: The tab dissapears and the first one is active.

    07. Accessibility - navigate with keys
            - The example has "Test tab 2" selected by default.
            - Click outside de component
            - Press "tab" key to ensure the focus moves between tabs. In the example, the tab "Test tab 3" is disabled, so should not get the focus.
            - When a tab has the focus, press "Enter" to activate it.
            - Then change tabs order. For this, press "Space", then arrow right. Press "Space" again to confirm the movement.

	08. Reorder with Keys
		To pick up a draggable item, press the space bar.
        While dragging, use the arrow keys to move the item.
        Press space again to drop the item in its new position, or press escape to cancel.
    */
});

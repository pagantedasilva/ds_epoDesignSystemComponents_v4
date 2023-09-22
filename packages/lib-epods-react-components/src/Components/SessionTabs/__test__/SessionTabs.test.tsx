import React, { useState } from 'react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import { keyboard } from '@testing-library/user-event/dist/keyboard';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import SessionTabs from '../component/SessionTabs/SessionTabs';
import { forEach } from 'lodash';

describe('SessionTabs component', () => {
    /* const activateTab = jest.fn();
	const swapSession = jest.fn();
	const onDropdownAction = jest.fn(); */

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
                    allowCreate={true} // New session/tab btt
                    allowEdit={true} // to be able to edit title
                    allowDnd={true} // to be able to grag & drop
                    swapSession={swapElements}
                    dropdownOptions={dropdownOptions}
                    contextMenuOptions={contextMenuOptions}
                    onDropdownAction={handleAction}
                />
                <p>Content for {tabs.find(tab => tab.id == selectedTab)?.name}</p>
            </div>
        );
    };

    // const SessionTabsComponent = props => <>{wrappedWithTheme(<SessionsTab {...props} />)}</>;
    const SessionTabsComponent = wrappedWithTheme(<SessionsTab/>);

	window.ResizeObserver = jest.fn().mockImplementation(() => ({
		observe: jest.fn(),
		unobserve: jest.fn(),
		disconnect: jest.fn(),
	}));

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
        const { container } = render(<SessionTabsComponent/>);
        const results = await axe(container);
        expect(results).toHaveNoViolations();
    });

	test('is rendered with default props', () => {
		const { getByTestId } = render(<SessionTabsComponent />);
		expect(getByTestId('epo-tabs')).toMatchSnapshot();
	});

    test('should change active tab with click', () => {
		render(<SessionTabsComponent />);
        const tabs = screen.queryAllByTestId("session-tabs-tab");
        fireEvent.focus(tabs[1]);
        expect(screen.queryByText('Content for Tab 1')).not.toBeInTheDocument();
        fireEvent.click(tabs[0]);
        // expect(activateTab).toHaveBeenCalled();
        expect(screen.getByText('Content for Tab 1')).toBeInTheDocument();
    });

    test('should change active tab with keyboard', () => {
		render(<SessionTabsComponent />);
        const tabs = screen.queryAllByTestId("session-tabs-tab");
        fireEvent.click(tabs[1]);
        // console.log('-- After Event ------------ \n',document.activeElement?.outerHTML,'\n------------');
        expect(screen.queryByText('Content for Tab 1')).not.toBeInTheDocument();
        
        userEvent.tab({ shift: false }); // :O it works like this?! With only one [Tab]?!
        keyboard('{Enter}');
        
        expect(screen.getByText('Content for Tab 1')).toBeInTheDocument();
    });
    
    test('should create new tab', () => {
        render(<SessionTabsComponent />);
        // screen.debug();
        const tabsBefore = screen.queryAllByTestId("session-tabs-tab");
        expect(tabsBefore.length).toBe(3);
        const newSessionBtt = screen.queryByTestId("add-new-session-link");
        fireEvent.click(screen.getByText('+ New session'));
        const tabsAfter = screen.queryAllByTestId("session-tabs-tab");
        expect(tabsAfter.length).toBe(4);
    });
    
    xtest('should rename active tab with click', () => {
        render(<SessionTabsComponent />);
        expect(screen.getByTestId('session-tabs-list').textContent).toBe('Tab 1Tab 2Tab 3');
        const tabTitle = screen.getAllByTestId('session-tabs-menu-input-container');
        const elementToClick = tabTitle[1];
        
        elementToClick.focus();
        // fireEvent.click(elementToClick);
        /* screen.getAllByTestId('session-tabs-menu-input-container').forEach(element => {
            console.log('-- FireEvent\n', element.outerHTML, '\n-- ');
        }); */
        console.log('-- After1 ------------ \n',document.activeElement?.innerHTML,'\n------------');
        // console.log('-- After Click ------------ \n',screen.getAllByTestId('session-tabs-menu-input-container')[1].innerHTML,'\n------------');
        


        // elementToClick.focus();
        fireEvent.click(elementToClick);
        /* screen.getAllByTestId('session-tabs-menu-input-container').forEach(element => {
            console.log('-- Focus\n', element.outerHTML, '\n-- ');
        }); */
        console.log('-- After2 ------------ \n',document.activeElement?.innerHTML,'\n------------');
        // console.log('-- After Focus ------------ \n',screen.getAllByTestId('session-tabs-menu-input-container')[1].innerHTML,'\n------------');
        // console.log(screen.getAllByTestId('session-tabs-menu-input-container')[1].getElementsByTagName('input')[0].outerHTML);
        // const tabTitleInput = tabTitle[1].getElementsByTagName('input')[0];
        // console.log(tabTitleInput.outerHTML);
        // keyboard('000');
        // keyboard('{Enter}');
        // expect(tabTitle[1].textContent).toBe('Tab 2000');

        // const tabs = screen.queryAllByTestId("session-tabs-tab");
    });
    
    xtest('should rename inactive tab with doubleclick', () => { 
        render(<SessionTabsComponent />);
        const tabTitle = screen.getAllByTestId('session-tabs-menu-input-container');
        expect(tabTitle[0].textContent).toBe('Tab 1');
        expect(tabTitle[1].textContent).toBe('Tab 2');
        expect(tabTitle[2].textContent).toBe('Tab 3');
        //double click
    });
    xtest('should rename active tab with keyboard', () => { 
        render(<SessionTabsComponent />);
        const tabTitle = screen.getAllByTestId('session-tabs-menu-input-container');
        expect(tabTitle[0].textContent).toBe('Tab 1');
        expect(tabTitle[1].textContent).toBe('Tab 2');
        expect(tabTitle[2].textContent).toBe('Tab 3');
        //what is active? then single enter press
    });
    xtest('should rename inactive tab with keyboard', () => { 
        render(<SessionTabsComponent />);
        const tabTitle = screen.getAllByTestId('session-tabs-menu-input-container');
        expect(tabTitle[0].textContent).toBe('Tab 1');
        expect(tabTitle[1].textContent).toBe('Tab 2');
        expect(tabTitle[2].textContent).toBe('Tab 3');
        // not active tab, then double Enter
    });

    xtest('should move tab with dragNdrop', () => {
        render(<SessionTabsComponent />);
        // console.log(screen.getByTestId('session-tabs-list').textContent);
        expect(screen.getByTestId('session-tabs-list').textContent).toBe('Tab 1Tab 2Tab 3');
        
        const tabTitle = screen.getAllByTestId('session-tabs-menu-input-container');
        const itemToBeDragged = tabTitle[1];
        const placeToDrop = tabTitle[0].parentElement?.parentElement as HTMLElement;
        fireEvent.dragStart(itemToBeDragged);
        fireEvent.dragEnter(placeToDrop);
        fireEvent.dragOver(placeToDrop);
        fireEvent.drop(placeToDrop);
        
        expect(screen.getByTestId('session-tabs-list').textContent).toBe('Tab 2Tab 1Tab 3');        
    });

    xtest('should move tab with keyboard', () => {
        render(<SessionTabsComponent />);
        expect(screen.getByTestId('session-tabs-list').textContent).toBe('Tab 1Tab 2Tab 3');
        
        // const tabTitle2 = screen.getAllByTestId('session-tabs-tab')[0] as HTMLElement;
        const tabTitle2 = screen.getAllByTestId('session-tabs-menu-input-container')[1] as HTMLElement;
        // const tabTitle2 = screen.getAllByTestId('session-tabs-menu-input-label')[0] as HTMLElement;
        
        // tabTitle2?.click();
        fireEvent.click(tabTitle2);
        userEvent.tab({ shift: false }); // change to Tab 1
        keyboard('{Enter}');

        /* const tabTitle1 = screen.getAllByTestId('session-tabs-menu-input-container')[0] as HTMLElement;
        const keyDownEvent = new KeyboardEvent('keydown', { key: ' ', code: 'Space' });
        const keyPressEvent = new KeyboardEvent('keypress', { key: ' ', code: 'Space' });
        const keyUpEvent = new KeyboardEvent('keyup', { key: ' ', code: 'Space' });

        // Dispatch the events
        tabTitle1.dispatchEvent(keyDownEvent);
        tabTitle1.dispatchEvent(keyPressEvent);

        fireEvent.keyDown(tabTitle1, { key: 'ArrowRight', code: 'ArrowRight' });

        tabTitle1.dispatchEvent(keyUpEvent); */
        // userEvent.keyboard('{Space}{ArrowRight}');
        // keyboard('{Space>}[ArrowRight]{/Space}');
        // Focusing a tab and pressing space, then move the tab with the arrows
        expect(screen.getByTestId('session-tabs-list').textContent).toBe('Tab 2Tab 1Tab 3');
    });

    xtest('should clone tab after right click and Clone option', () => {
        render(<SessionTabsComponent />);
        expect(screen.getByTestId('session-tabs-list').textContent).toBe('Tab 1Tab 2Tab 3');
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

describe.skip('SessionTabs component with false props', () => {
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
                    allowCreate={false} // New session/tab btt
                    allowEdit={false} // to be able to edit title
                    allowDnd={false} // to be able to grag & drop
                    swapSession={swapElements}
                    dropdownOptions={dropdownOptions}
                    contextMenuOptions={contextMenuOptions}
                    onDropdownAction={handleAction}
                />
                <p>Content for {tabs.find(tab => tab.id == selectedTab)?.name}</p>
            </div>
        );
    };

    // const SessionTabsComponent = props => <>{wrappedWithTheme(<SessionsTab {...props} />)}</>;
    const SessionTabsComponent = wrappedWithTheme(<SessionsTab/>);

	window.ResizeObserver = jest.fn().mockImplementation(() => ({
		observe: jest.fn(),
		unobserve: jest.fn(),
		disconnect: jest.fn(),
	}));

	// afterEach(cleanup);
	// expect.extend(toHaveNoViolations);
    
    // cannot create new tab
    // cannot edit title
    // cannot move tab
});

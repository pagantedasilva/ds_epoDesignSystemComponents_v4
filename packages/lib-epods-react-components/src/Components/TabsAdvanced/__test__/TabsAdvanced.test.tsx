import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import React, { useState } from 'react';
import { TabsAdvanced } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { TAB_ITEM_TEST_ID } from '../constants';
import { debug } from 'console';
import { ITabItem, ITabPopoverOption } from '../types';
import { findIndexes, getProcessedOptions } from '../utils';

describe('TabsAdvanced component', () => {
  const defaultTabOptions = [
    {
      label: 'Session history',
      icon: false,
    },
    { label: 'Clone', icon: 'content_copy', actionId: 'clone' },
    { label: 'Rename', icon: 'mode_edit', actionId: 'rename' },
    { label: 'Delete', icon: 'delete', actionId: 'delete' },
  ];

  const SessionsTab = (args: any) => {
    const numTabs = args.numOfItems || 3;

    const proceduralTabs = Array.from({ length: numTabs }, (_, index) => ({
      id: index.toString(),
      name: `Tab ${index + 1}`,
      editName: (newName) => {
        handleNameChange(newName, index.toString());
      },
      disabled: index === 2,
    }));

    const [tabs, setTabs] = useState(proceduralTabs);

    const [selectedTab, setSelectedTab] = useState(args.activeItemId);
    const dropdownOptions = defaultTabOptions;
    const contextMenuOptions = defaultTabOptions;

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
          const selectedTab = tabs.find((tab) => tab.id === tabId);
          if (selectedTab) {
            const newCloneTabs = tabs.concat([
              {
                id: tabs.length.toString(),
                name: selectedTab.name,
                editName: (newName: any) => { },
                disabled: false,
              },
            ]);
            setTabs(newCloneTabs);
          }
          break;
        case 'delete':
          const newDeleteTabs = tabs.filter((tab) => tab.id !== tabId);
          setTabs(newDeleteTabs);
          setSelectedTab(newDeleteTabs[0].id);
          break;
      }
    };

    const handleCreateTab = (e) => {
      const id = (tabs.length + 1).toString();
      const newTab = {
        id: tabs.length.toString(),
        name: `Tab ${id}`,
        editName: (newName) => {
          handleNameChange(newName, id);
        },
        disabled: false,
      };
      const newTabs = tabs.concat([newTab]);
      setTabs(newTabs);
    };

    const handleNameChange = (newName, id) => {
      setTabs((prevTabs) => {
        return prevTabs.map((tab) => {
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
        <TabsAdvanced
          activateTab={setSelectedTab}
          items={tabs}
          createTab={handleCreateTab}
          activeItemId={selectedTab && selectedTab.toString()}
          allowCreate={true} // New session/tab btt
          allowEdit={true} // to be able to edit title
          allowDnd={true} // to be able to drag & drop
          swapSession={swapElements}
          dropdownOptions={dropdownOptions}
          contextMenuOptions={contextMenuOptions}
          onDropdownAction={handleAction}
          phantom={true}
          size={args.size ? args.size : 'default'}
          controlsOnDisabledTabs={false}
        />
        <p data-testid="tab-content">Content for {tabs.find((tab) => tab.id == selectedTab)?.name}</p>
      </div>
    );
  };

  const SessionTabsComponent = wrappedWithTheme(<SessionsTab />);

  window.ResizeObserver = jest.fn().mockImplementation(() => ({
    observe: jest.fn(),
    unobserve: jest.fn(),
    disconnect: jest.fn(),
  }));

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = render(<SessionTabsComponent />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered with default props', () => {
    const { getByTestId } = render(<SessionTabsComponent />);
    const tabs = getByTestId('epo-tabs');
    const removeFloatingUiIds = (element) => {
      element.querySelectorAll('[id]').forEach((node) => {
        if (/^floating-ui-.*/.test(node.id)) {
          node.removeAttribute('id');
        }
      });
    };

    removeFloatingUiIds(tabs);

    expect(tabs).toMatchSnapshot();
  });

  test('should render with mini size', () => {
    const SessionTabsMini = wrappedWithTheme(<SessionsTab size="mini" />);
    const { getByTestId } = render(<SessionTabsMini />);
    const tabs = getByTestId('epo-tabs');
    const removeFloatingUiIds = (element) => {
      element.querySelectorAll('[id]').forEach((node) => {
        if (/^floating-ui-.*/.test(node.id)) {
          node.removeAttribute('id');
        }
      });
    };

    removeFloatingUiIds(tabs);

    expect(tabs).toMatchSnapshot();
  });

  test('should render with compact size', () => {
    const SessionTabsCompact = wrappedWithTheme(<SessionsTab size="compact" />);
    const { getByTestId } = render(<SessionTabsCompact />);
    const tabs = getByTestId('epo-tabs');
    const removeFloatingUiIds = (element) => {
      element.querySelectorAll('[id]').forEach((node) => {
        if (/^floating-ui-.*/.test(node.id)) {
          node.removeAttribute('id');
        }
      });
    };

    removeFloatingUiIds(tabs);

    expect(tabs).toMatchSnapshot();
  });

  test('should change active tab with click', () => {
    render(<SessionTabsComponent />);
    const tabs = screen.queryAllByTestId(TAB_ITEM_TEST_ID);
    fireEvent.focus(tabs[1]);
    expect(screen.queryByText('Content for Tab 1')).not.toBeInTheDocument();
    fireEvent.click(tabs[0]);
    expect(screen.getByText('Content for Tab 1')).toBeInTheDocument();
  });

  test.skip('should change active tab with keyboard', async () => {
    render(<SessionTabsComponent />);
    const tabs = screen.queryAllByTestId(TAB_ITEM_TEST_ID);
    fireEvent.click(tabs[1]);
    expect(screen.getByTestId('tab-content').innerHTML).toEqual('Content for Tab 2');
    userEvent.tab({ shift: false });
    userEvent.keyboard('{Enter}');
    expect(screen.getByTestId('tab-content').innerHTML).toEqual('Content for Tab 1'); // Needs innerHTML so string is not separated
  });

  test('should create new tab', () => {
    render(<SessionTabsComponent />);
    const tabsBefore = screen.queryAllByTestId(TAB_ITEM_TEST_ID);
    expect(tabsBefore.length).toBe(3);
    fireEvent.click(screen.getByText('New tab'));
    const tabsAfter = screen.queryAllByTestId(TAB_ITEM_TEST_ID);
    expect(tabsAfter.length).toBe(4);
  });

  test.skip('should create new tab with keyboard', () => {
    render(<SessionTabsComponent />);
    const tabsBefore = screen.queryAllByTestId(TAB_ITEM_TEST_ID);
    expect(tabsBefore.length).toBe(3);
    userEvent.tab({ shift: false }); // Tab 1
    userEvent.tab({ shift: false }); // Tab 2
    userEvent.tab({ shift: false }); // Tab 2 DropdownMenu
    // userEvent.tab({ shift: false }); // Tab 3 is disabled
    expect(screen.getByTestId('add-new-session-link')).toHaveFocus();
    userEvent.keyboard('{Enter}');
    const tabsAfter = screen.queryAllByTestId(TAB_ITEM_TEST_ID);
    expect(tabsAfter.length).toBe(4);
  });

  xtest('should rename active tab with click', () => {
    const { container } = render(<SessionTabsComponent />);
    expect(screen.getByTestId('session-tabs-list').textContent).toBe('Tab 1Tab 2Tab 3');
    const tabTitle = screen.getAllByTestId('session-tabs-menu-input-label');

    // userEvent.click(tabTitle[1]);
    // expect(tabTitle[1]).toHaveFocus();
    // fireEvent.focus(tabTitle[1]);
    // userEvent.click(tabTitle[1]);
    userEvent.dblClick(tabTitle[1]);
    // console.log(container.getElementsByTagName('input')[0].outerHTML);

    userEvent.keyboard('000');
    // console.log(screen.getAllByTestId('session-tabs-list-item')[1].outerHTML);
    fireEvent.click(screen.getByText('Content for Tab 2'));
    // console.log(
    //   '-- TExt content -----------------------\n',
    //   screen.getByTestId('session-tabs-list-item-1').textContent
    // );
    expect(tabTitle[1].textContent).toBe('Tab 2000');

    // const tabs = screen.queryAllByTestId("session-tabs-tab");
  });

  test.skip('should rename active tab with keyboard', () => {
    const { container } = render(<SessionTabsComponent />);
    const tabTitle = screen.getAllByTestId('session-tabs-menu-input-container');
    expect(tabTitle[0].textContent).toBe('Tab 1');
    expect(tabTitle[1].textContent).toBe('Tab 2');
    expect(tabTitle[2].textContent).toBe('Tab 3');
    userEvent.tab({ shift: false }); // li Tab 1
    userEvent.tab({ shift: false }); // li Tab 2
    userEvent.keyboard('{Enter}');
    userEvent.keyboard('{Enter}');
    // console.log(container.getElementsByTagName('input')[0].outerHTML);
    userEvent.keyboard('000');
    userEvent.keyboard('{Enter}');
    expect(tabTitle[0].textContent).toBe('Tab 1');
    expect(tabTitle[1].textContent).toBe('Tab 2000');
    expect(tabTitle[2].textContent).toBe('Tab 3');
  });

  // test should move tab with dragNdrop

  xtest('should move tab with keyboard', () => {
    render(<SessionTabsComponent />);
    expect(screen.getByTestId('session-tabs-list').textContent).toBe('Tab 1Tab 2Tab 3');
    // Focusing a tab and pressing space, then move the tab with the arrows
    userEvent.tab({ shift: false }); // Tab 1
    // userEvent.tab({ shift: false }); // Tab 2
    expect(screen.getByTestId('add-new-session-link')).toHaveFocus();
    userEvent.keyboard('{Space}');
    userEvent.keyboard('[ArrowRight]');
    // userEvent.keyboard('[ArrowLeft]');
    userEvent.keyboard('{Space}');
    expect(screen.getByTestId('session-tabs-list').textContent).toBe('Tab 2Tab 1Tab 3');
  });

  test.skip('should clone tab after right click and Clone option', () => {
    const { container } = render(<SessionTabsComponent />);
    expect(screen.getByTestId('session-tabs-list').textContent).toBe('Tab 1 Tab 2 Tab 3 ');
    const tabs = screen.queryAllByTestId(TAB_ITEM_TEST_ID);
    fireEvent.contextMenu(tabs[0]);
    expect(screen.queryByLabelText('Clone')).toBeInTheDocument(); // TODO: Fix test
    // console.log(container.querySelector('[aria-label="Menu"]')?.parentElement?.outerHTML);
    // navigate to options
    // open options
    // expect options menu
    // navigate to Clone
    // select clone
    // expect tab title twice and options menu not visible
  });

  xtest('should clone tab with keyboard on Dropdown button', () => {
    render(<SessionTabsComponent />);
    const tabsBefore = screen.queryAllByTestId(TAB_ITEM_TEST_ID);
    expect(tabsBefore.length).toBe(3);
    userEvent.tab({ shift: false }); // Tab 1
    userEvent.tab({ shift: false }); // Tab 2
    userEvent.tab({ shift: false }); // Tab 2 options
    userEvent.keyboard('{Enter}');
    userEvent.tab({ shift: false }); // Clone Tab 2
    userEvent.keyboard('{Enter}');
    const tabsAfter = screen.queryAllByTestId(TAB_ITEM_TEST_ID);
    expect(tabsAfter.length).toBe(4);
    expect(screen.getByTestId('session-tabs-list').textContent).toBe('Tab 1Tab 2Tab 2Tab 3');
  });

  xtest('should delete active tab with keyboard on Dropdown button', () => {
    render(<SessionTabsComponent />);
    expect(screen.getByTestId('session-tabs-list').textContent).toBe('Tab 1Tab 2Tab 3');
    userEvent.tab({ shift: false }); // Tab 1
    userEvent.tab({ shift: false }); // Tab 2
    // userEvent.tab({ shift: false }); // Tab 2 options
    userEvent.keyboard('{Enter}');
    userEvent.tab({ shift: false }); // Tab 2 options Clone
    userEvent.keyboard('[ArrowDown]');
    userEvent.keyboard('{Enter}');
    expect(screen.getByTestId('session-tabs-list').textContent).toBe('Tab 1Tab 3');
  });

  //  test delete tab w/ keyboard on contextmenu
  //  test delete tab w/ click on contextmenu

  test('Show input when is clicked an active item', async() => {  
    const SessionTabsMini = wrappedWithTheme(<SessionsTab numOfItems={1} />);
    const { container, getByLabelText, getByTestId, queryByRole } = render(<SessionTabsMini />);
    const buttonTabOptions = getByLabelText('Tab options');
    const sessionTabsTab = getByTestId('session-tabs-tab');
    const inputEdit = container.querySelector('#session-tabs-menu-input-0');
    expect(buttonTabOptions).toBeInTheDocument();
    expect(sessionTabsTab).toBeInTheDocument();
    expect(inputEdit).not.toBeInTheDocument();

    fireEvent.click(sessionTabsTab);
    fireEvent.click(sessionTabsTab);

    await waitFor(() => {
      const inputEdit = container.querySelector('#session-tabs-menu-input-0');
      const sessionTabsTab = getByTestId('session-tabs-tab');
      const buttonTabOptions = container.querySelector('button[aria-label="Tab options"]');

      expect(inputEdit).toBeInTheDocument();
      expect(inputEdit).toHaveStyle(`
        max-width: 100%;
      `);
      expect(inputEdit).toHaveFocus();
      expect(sessionTabsTab).toHaveStyle(`
        z-index: 1;
      `);
      expect(buttonTabOptions).not.toBeInTheDocument();
    });
  });

  test('Show name when is blur the input', async() => {  
    const SessionTabsMini = wrappedWithTheme(<SessionsTab numOfItems={1} />);
    const { container, getByLabelText, getByTestId } = render(<SessionTabsMini />);
    const buttonTabOptions = getByLabelText('Tab options');
    const sessionTabsTab = getByTestId('session-tabs-tab');
    const inputEdit = container.querySelector('input[type="text"]') as Element | Node | Document | Window;
    expect(buttonTabOptions).toBeInTheDocument();
    expect(sessionTabsTab).toBeInTheDocument();
    expect(inputEdit).not.toBeInTheDocument();

    fireEvent.click(sessionTabsTab);
    fireEvent.click(sessionTabsTab);

    await waitFor(() => {
      const inputEdit = container.querySelector('input[type="text"]') as Element | Node | Document | Window;
      expect(inputEdit).toBeInTheDocument();
    });

    const inputEdit2 = container.querySelector('input[type="text"]') as Element | Node | Document | Window;
    fireEvent.change(inputEdit2, { target: { value: 'item 1 edited' } });

    fireEvent.blur(inputEdit2);
    await waitFor(() => {
      const spanText = getByTestId('session-tabs-menu-input-label');
      expect(spanText).toBeInTheDocument();
      expect(spanText).toHaveTextContent('item 1 edited');
      const inputEdit2 = container.querySelector('input[type="text"]') as Element | Node | Document | Window;
      expect(inputEdit2).not.toBeInTheDocument();
    });

    const sessionTabsTab2 = getByTestId('session-tabs-tab');
    expect(sessionTabsTab2).toBeInTheDocument();

    fireEvent.click(sessionTabsTab2);
    fireEvent.click(sessionTabsTab2);

    await waitFor(() => {
      const inputEdit = container.querySelector('input[type="text"]') as Element | Node | Document | Window;
      expect(inputEdit).toBeInTheDocument();
    });

    const inputEdit3 = container.querySelector('input[type="text"]') as Element | Node | Document | Window;

    fireEvent.change(inputEdit3, { target: { value: 'item 1 edited 2' } });

    fireEvent.keyDown(inputEdit3, { key: 'Enter', code: 'Enter', keyCode: 13 });

    await waitFor(() => {
      const spanText = getByTestId('session-tabs-menu-input-label');
      expect(spanText).toBeInTheDocument();
      expect(spanText).toHaveTextContent('item 1 edited 2');
      const inputEdit3 = container.querySelector('input[type="text"]') as Element | Node | Document | Window;
      expect(inputEdit3).not.toBeInTheDocument();

    });

    const sessionTabsTab3 = getByTestId('session-tabs-tab');
    expect(sessionTabsTab3).toBeInTheDocument();

    fireEvent.click(sessionTabsTab3);
    fireEvent.click(sessionTabsTab3);

    await waitFor(() => {
      const inputEdit = container.querySelector('input[type="text"]') as Element | Node | Document | Window;
      expect(inputEdit).toBeInTheDocument();
    });

    const inputEdit4 = container.querySelector('input[type="text"]') as Element | Node | Document | Window;

    fireEvent.change(inputEdit4, { target: { value: 'item 1 edited 3' } });

    fireEvent.keyDown(inputEdit4, { key: 'Tab', code: 'Tab', keyCode: 9 });

    await waitFor(() => {
      const spanText = getByTestId('session-tabs-menu-input-label');
      expect(spanText).toBeInTheDocument();
      expect(spanText).toHaveTextContent('item 1 edited 3');
      const inputEdit4 = container.querySelector('input[type="text"]') as Element | Node | Document | Window;
      expect(inputEdit4).not.toBeInTheDocument();
    });
  });

});

describe('SessionTabs component with tab overflow', () => {
  const defaultTabOptions = [
    {
      label: 'Session history',
      icon: false,
    },
    {
      label: 'Session history',
      icon: false,
    },
    { label: 'Clone', icon: 'content_copy', actionId: 'clone' },
    { label: 'Rename', icon: 'mode_edit', actionId: 'rename' },
    { label: 'Delete', icon: 'delete', actionId: 'delete' },
  ];

  const OverflowSessionTabs = (args: any) => {
    const numTabs = 30;

    const proceduralTabs = Array.from({ length: numTabs }, (_, index) => ({
      id: index.toString(),
      name: `Tab ${index + 1}`,
      editName: (newName) => {
        handleNameChange(newName, index.toString());
      },
      disabled: index === 2,
    }));

    const [tabs, setTabs] = useState(proceduralTabs);

    const [selectedTab, setSelectedTab] = useState<string | number>('19');
    const dropdownOptions = defaultTabOptions;
    const contextMenuOptions = defaultTabOptions;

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
          const selectedTab = tabs.find((tab) => tab.id === tabId);
          if (selectedTab) {
            const newCloneTabs = tabs.concat([
              {
                id: tabs.length.toString(),
                name: selectedTab.name,
                editName: (newName: any) => { },
                disabled: false,
              },
            ]);
            setTabs(newCloneTabs);
          }
          break;
        case 'delete':
          const newDeleteTabs = tabs.filter((tab) => tab.id !== tabId);
          setTabs(newDeleteTabs);
          setSelectedTab(newDeleteTabs[0].id);
          break;
      }
    };

    const handleCreateTab = (e) => {
      const id = (tabs.length + 1).toString();
      const newTab = {
        id: tabs.length.toString(),
        name: `Tab ${id}`,
        editName: (newName) => {
          handleNameChange(newName, id);
        },
        disabled: false,
      };
      const newTabs = tabs.concat([newTab]);
      setTabs(newTabs);
    };

    const handleNameChange = (newName, id) => {
      setTabs((prevTabs) => {
        return prevTabs.map((tab) => {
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
        <TabsAdvanced
          activateTab={setSelectedTab}
          items={tabs}
          createTab={handleCreateTab}
          activeItemId={selectedTab && selectedTab.toString()}
          swapSession={swapElements}
          dropdownOptions={dropdownOptions}
          contextMenuOptions={contextMenuOptions}
          onDropdownAction={handleAction}
        />
        <p data-testid="tab-content">Content for {tabs.find((tab) => tab.id == selectedTab)?.name}</p>
      </div>
    );
  };

  test('should show active tab when tabs overflow', () => {
    render(<OverflowSessionTabs />);
    expect(screen.getByTestId('tab-content').textContent).toBe('Content for Tab 20');
  });

  test('should change active tab when tabs overflow', () => {
    render(<OverflowSessionTabs />);
    expect(screen.getByTestId('tab-content').textContent).toBe('Content for Tab 20');
    const tabs = screen.queryAllByTestId(TAB_ITEM_TEST_ID);
    fireEvent.focus(tabs[1]);
    expect(screen.queryByText('Content for Tab 1')).not.toBeInTheDocument();
    fireEvent.click(tabs[0]);
    expect(screen.getByText('Content for Tab 1')).toBeInTheDocument();
  });

  xtest('navigation arrow buttons disabled/enabled when 1st tab is active', () => {
    const { container } = render(<OverflowSessionTabs />);
    expect(screen.getByTestId('tab-content').textContent).toBe('Content for Tab 20');
    const tabs = screen.queryAllByTestId(TAB_ITEM_TEST_ID);
    fireEvent.click(tabs[0]);
    expect(container.querySelector('[data-dir="left"]')).toBeDisabled();
    expect(container.querySelector('[data-dir="right"]')).toBeEnabled();
  });

  xtest('both navigation arrow buttons enabled when mid tab is active', () => {
    const { container } = render(<OverflowSessionTabs />);
    expect(screen.getByTestId('tab-content').textContent).toBe('Content for Tab 20');
    expect(container.querySelector('[data-dir="left"]')).toBeEnabled();
    expect(container.querySelector('[data-dir="right"]')).toBeEnabled();
  });

  xtest('navigation arrow buttons enabled/disabled when last tab is active', () => {
    const { container } = render(<OverflowSessionTabs />);
    expect(screen.getByTestId('tab-content').textContent).toBe('Content for Tab 20');
    const tabs = screen.queryAllByTestId(TAB_ITEM_TEST_ID);
    fireEvent.click(tabs[tabs.length - 1]);
    expect(container.querySelector('[data-dir="left"]')).toBeEnabled();
    expect(container.querySelector('[data-dir="right"]')).toBeDisabled();
  });
});

describe('SessionTabs component with false props', () => {
  const SessionsTab = (args: any) => {
    const numTabs = 3;

    const proceduralTabs = Array.from({ length: numTabs }, (_, index) => ({
      id: index.toString(),
      name: `Tab ${index + 1}`,
      editName: (newName) => {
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
          const selectedTab = tabs.find((tab) => tab.id === tabId);
          if (selectedTab) {
            const newCloneTabs = tabs.concat([
              {
                id: tabs.length.toString(),
                name: selectedTab.name,
                editName: (newName: any) => { },
                disabled: false,
              },
            ]);
            setTabs(newCloneTabs);
          }
          break;
        case 'delete':
          const newDeleteTabs = tabs.filter((tab) => tab.id !== tabId);
          setTabs(newDeleteTabs);
          setSelectedTab(newDeleteTabs[0].id);
          break;
      }
    };

    const handleCreateTab = (e) => {
      const id = (tabs.length + 1).toString();
      const newTab = {
        id: tabs.length.toString(),
        name: `Tab ${id}`,
        editName: (newName) => {
          handleNameChange(newName, id);
        },
        disabled: false,
      };
      const newTabs = tabs.concat([newTab]);
      setTabs(newTabs);
    };

    const handleNameChange = (newName, id) => {
      setTabs((prevTabs) => {
        return prevTabs.map((tab) => {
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
        <TabsAdvanced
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
        <p>Content for {tabs.find((tab) => tab.id == selectedTab)?.name}</p>
      </div>
    );
  };

  const SessionTabsComponent = wrappedWithTheme(<SessionsTab />);

  window.ResizeObserver = jest.fn().mockImplementation(() => ({
    observe: jest.fn(),
    unobserve: jest.fn(),
    disconnect: jest.fn(),
  }));

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('is rendered with default props', () => {
    const { getByTestId } = render(<SessionTabsComponent />);
    const tabs = getByTestId('epo-tabs');
    const removeFloatingUiIds = (element) => {
      element.querySelectorAll('[id]').forEach((node) => {
        if (/^floating-ui-.*/.test(node.id)) {
          node.removeAttribute('id');
        }
      });
    };

    removeFloatingUiIds(tabs);

    expect(tabs).toMatchSnapshot();
  });

  test('should not be able to create new tab', () => {
    render(<SessionTabsComponent />);
    const tabs = screen.queryAllByTestId(TAB_ITEM_TEST_ID);
    expect(tabs.length).toBe(3);
    expect(screen.queryByTestId('add-new-session-link')).not.toBeInTheDocument();
  });

  test('should not be able to edit tab title', () => {
    const { container } = render(<SessionTabsComponent />);
    const tabTitle = screen.getAllByTestId('session-tabs-menu-input-container');
    expect(tabTitle[0].textContent).toBe('Tab 1');
    expect(tabTitle[1].textContent).toBe('Tab 2');
    expect(tabTitle[2].textContent).toBe('Tab 3');
    userEvent.tab({ shift: false }); // li Tab 1
    userEvent.tab({ shift: false }); // li Tab 2
    userEvent.keyboard('{Enter}');
    userEvent.keyboard('{Enter}');
    expect(container.querySelector("input")).not.toBeInTheDocument();
    userEvent.keyboard('000');
    userEvent.keyboard('{Enter}');
    expect(tabTitle[1].textContent).toBe('Tab 2');
  });

  // cannot move tab
});

describe('findIndexes', () => {
  test('should return correct indexes when both IDs are found', () => {
    const items: ITabItem[] = [
      { id: '1', name: 'Tab 1', editName: jest.fn() },
      { id: '2', name: 'Tab 2', editName: jest.fn() },
      { id: '3', name: 'Tab 3', editName: jest.fn() },
    ];
    const result = findIndexes(items, '1', '3');
    expect(result).toEqual({ oldIndex: 0, newIndex: 2 });
  });

  test('should return -1 for indexes when IDs are not found', () => {
    const items: ITabItem[] = [
      { id: '1', name: 'Tab 1', editName: jest.fn() },
      { id: '2', name: 'Tab 2', editName: jest.fn() },
    ];
    const result = findIndexes(items, '4', '5');
    expect(result).toEqual({ oldIndex: -1, newIndex: -1 });
  });

  test('should return -1 for both indexes when the list is empty', () => {
    const items: ITabItem[] = [];
    const result = findIndexes(items, '1', '2');
    expect(result).toEqual({ oldIndex: -1, newIndex: -1 });
  });

  test('should return -1 for indexes when items is undefined', () => {
    const result = findIndexes(undefined as unknown as ITabItem[], '1', '2');
    expect(result).toEqual({ oldIndex: -1, newIndex: -1 });
  });

});

describe('getProcessedOptions', () => {
  test('should return undefined when showOptions is false', () => {
    const item: ITabItem = { id: '1', name: 'Tab 1', editName: jest.fn() };
    const result = getProcessedOptions(item, false, []);
    expect(result).toBeUndefined();
  });

  test('should return combined options when showOptions is true', () => {
    const item: ITabItem = {
      id: '1',
      name: 'Tab 1',
      editName: jest.fn(),
      prependPopoverOptions: [{ label: 'Prepend 1', disabled: false }],
      appendPopoverOptions: [{ label: 'Append 1', disabled: false }],
    };
    const options: ITabPopoverOption[] = [{ label: 'Default 1', disabled: false }];
    const result = getProcessedOptions(item, true, options);

    expect(result).toEqual([
      { label: 'Prepend 1', disabled: false },
      { separator: true, disabled: true },
      { label: 'Default 1', disabled: false },
      { separator: true, disabled: true },
      { label: 'Append 1', disabled: false },
    ]);
  });

  test('should handle missing prependPopoverOptions and appendPopoverOptions gracefully', () => {
    const item: ITabItem = { id: '1', name: 'Tab 1', editName: jest.fn() };
    const options: ITabPopoverOption[] = [{ label: 'Default 1', disabled: false }];
    const result = getProcessedOptions(item, true, options);

    expect(result).toEqual([{ label: 'Default 1', disabled: false }]);
  });

  test('should return empty array when options and item options are undefined', () => {
    const item: ITabItem = { id: '1', name: 'Tab 1', editName: jest.fn() };
    const result = getProcessedOptions(item, true, undefined);

    expect(result).toEqual([]);
  });
});

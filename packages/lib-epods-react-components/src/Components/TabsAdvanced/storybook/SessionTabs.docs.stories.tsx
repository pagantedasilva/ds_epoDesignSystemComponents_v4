import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import React, { useState, useMemo } from 'react';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import TabsAdvanced from '../component/TabsAdvanced/TabsAdvanced';
import { examplesJson, infoDescription } from './config/DocsConfig';

const defaultTabOptions = [
  {
    label: 'Session history',
    icon: false,
  },
  { label: 'Clone', icon: 'content_copy', actionId: 'clone' },
  { label: 'Rename', icon: 'mode_edit', actionId: 'rename' },
  {
    label: 'Delete',
    icon: 'delete',
    actionId: 'delete',
    colorIcon: 'var(--epods--color-text-disabled)',
    disabled: true,
  },
];

export default {
  title: 'Navigation/TabsAdvanced',
  component: TabsAdvanced,
  argTypes: {
    activeItemId: { description: 'Item identifier of active tab.' },
    dropdownOptions: { description: 'JSON to configure the actions of each tab.' },
    contextMenuOptions: { description: 'JSON to configure the actions of each tab.' },
    allowCreate: { description: 'Flag to show or hide the create new tab button.' },
    allowEdit: { description: 'Flag to allow tab name changes.' },
    allowDnd: { description: 'Flag to allow tab order changes.' },
    items: { description: 'JSON to configure the tabs.' },
    createTab: {
      description:
        "This method is called when 'New Tab' button is pressed. It should update 'items' property with the new tab.",
    },
    activateTab: {
      description: "This method is called when user activates a different tab. It should update the 'activeItemId'.",
    },
    swapTabs: {
      description:
        "This method is called when user changes the tabs order. It should update 'items' property with the new order.",
    },
    onDropdownAction: {
      description:
        'This method is called when user performs an action in a tab. It receives as argument the action itself and the tab identifier.',
    },
    size: {
      description: 'Defines the size of the component based on a list of presets',
      table: {
        category: 'Theme and layout',
        type: {
          summary: '"mini" | "compact" | "default"',
        },
        defaultValue: {
          summary: 'default',
        },
      },
      control: {
        type: 'select',
        options: ['mini', 'compact', 'default'],
      },
    },
    phantomTabs: { description: 'Allows to select between the default solid tabs or phantom styled tabs' },
    contextMenuOnlyOnActive: { description: 'Disables the right click context menu on non active tabs.' },
    truncateText: { description: 'Limits the text size to 150px and truncates it on overflow.' },
    showOptions: {
      description: 'Set the display property of the handle dropdown button.',
    },
    className: {
      description: 'Set the custom styles for the tabs container.',
    },
    controlsOnDisabledTabs: {
      description: 'Enables the Dropdown and the Context menus for disabled tabs and makes them focusable.',
    },
  },
  args: {
    activeItemId: '1',
    allowCreate: true,
    allowEdit: true,
    allowDnd: true,
    dropdownOptions: defaultTabOptions,
    contextMenuOptions: defaultTabOptions,
    items: [
      {
        id: '0',
        name: 'Test tab 1',
        editName: (newName) => {
          handleNameChange(newName, '0');
        },
      },
      {
        id: '1',
        name: 'Test tab 2',
        editName: (newName) => {
          handleNameChange(newName, '1');
        },
      },
      {
        id: '2',
        name: 'Test tab 3',
        editName: (newName) => {
          handleNameChange(newName, '2');
        },
        popoverOptions: [{ label: 'Option 1', icon: false, id: 'option-1', actionId: 'option-1' }],
      },
    ],
    phantomTabs: false,
    size: 'default',
    contextMenuOnlyOnActive: false,
    truncateText: false,
    showOptions: true,
    className: {},
    controlsOnDisabledTabs: true,
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, {}),
  },
};

export const PlaygroundLite = (args: any) => {
  const fixedTabs = [
    {
      id: '0',
      name: 'Test tab 1',
      editName: (newName) => {
        handleNameChange(newName, '0');
      },
    },
    {
      id: '1',
      name: 'Test tab 2',
      editName: (newName) => {
        handleNameChange(newName, '1');
      },
      prependPopoverOptions: [{ label: 'Option 1', icon: false, id: 'option-1', actionId: 'option-1' }],
    },
    {
      id: '2',
      name: 'Test tab 3',
      editName: (newName) => {
        handleNameChange(newName, '2');
      },
      appendPopoverOptions: [
        {
          label: 'Option 1',
          icon: false,
          id: 'option-1',
          subList: [
            { label: 'You have to update the style', actionId: 'option-1' },
            { label: '..and then the overrides props', actionId: 'option-1' },
            { label: 'with a custom component', actionId: 'option-1' },
          ],
        },
      ],
    },
  ];

  const appendPopoverOptions = useMemo(
    () => [
      {
        label: 'Option 1',
        icon: false,
        id: 'option-1',
        subList: [
          { label: 'You have to update the style', actionId: 'option-1' },
          {
            label:
              '..and then the overrides props in a very very very very very very very very very very very long text',
            actionId: 'option-1',
            subList: [
              { label: 'You have to update the style', actionId: 'option-1' },
              { label: '..and then the overrides props', actionId: 'option-1' },
              {
                label: 'with a custom component in a very very very very very very very very very very very long text',
                actionId: 'option-1',
              },
            ],
          },
          { label: 'with a custom component', actionId: 'option-1' },
        ],
      },
    ],
    []
  );

  // Sets multiple tabs for overflow testing
  const numTabs = 30;

  const proceduralTabs = Array.from({ length: numTabs }, (_, index) => ({
    id: index.toString(),
    name: `Test tab ${index + 1}`,
    editName: (newName) => {
      handleNameChange(newName, index.toString());
    },
    disabled: index === 2,
  }));

  const [tabs, setTabs] = useState(proceduralTabs);

  const tabsWithCustomMenu = useMemo(() => {
    return tabs.map((tab) => ({
      prependPopoverOptions: [...appendPopoverOptions],
      ...tab,
      appendPopoverOptions: [...appendPopoverOptions],
    }));
  }, [tabs, appendPopoverOptions]);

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
        const selectedTabIndex = tabs.findIndex((tab) => tab.id === tabId);
        if (selectedTab) {
          const newTab = {
            id: (tabs.length + 1).toString(),
            name: selectedTab.name,
            editName: (newName: any) => { },
            disabled: false,
          };

          const tabsCopy = JSON.parse(JSON.stringify(tabs));
          tabsCopy.splice(selectedTabIndex + 1, 0, newTab);
          setTabs(tabsCopy);
        }
        break;
      case 'rename':
        break;
      case 'delete':
        const newDeleteTabs = tabs.filter((tab) => tab.id !== tabId);
        setTabs(newDeleteTabs);
        setSelectedTab(newDeleteTabs[0].id);
        break;
      case 'option-1':
        alert('Custom tab options');
        break;
    }
  };

  const handleCreateTab = (e) => {
    const id = (tabs.length + 1).toString();
    const newTab = {
      id: id,
      name: `Test tab ${id}`,
      editName: (newName) => {
        handleNameChange(newName, id);
      },
      disabled: false,
    };
    const newTabs = tabs.concat([newTab]);
    setTabs(newTabs);
    setSelectedTab(id);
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
    <div className="p-m">
      <TabsAdvanced
        activateTab={setSelectedTab}
        items={tabsWithCustomMenu}
        createTab={handleCreateTab}
        activeItemId={selectedTab && selectedTab.toString()}
        allowCreate={args.allowCreate}
        allowEdit={args.allowEdit}
        allowDnd={args.allowDnd}
        swapSession={swapElements}
        dropdownOptions={dropdownOptions}
        contextMenuOptions={contextMenuOptions}
        onDropdownAction={handleAction}
        phantom={args.phantomTabs}
        size={args.size}
        contextMenuOnlyOnActive={args.contextMenuOnlyOnActive}
        truncateText={args.truncateText}
        showOptions={args.showOptions}
        className={args.className}
        controlsOnDisabledTabs={args.controlsOnDisabledTabs}
      />
      <p>Content for {tabs.find((tab) => tab.id == selectedTab)?.name}</p>
    </div>
  );
};

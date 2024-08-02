import React, { ReactNode } from 'react';
import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';
import { Header } from '..';
import { Dropdown } from '../../Dropdown';
import { FormControl } from '../../Form-control';
import { useStyletron } from '../../../Themes';
import { KeyboardShortcutsProvider } from '../../../Lib/KeyboardShortcuts';
import { headerShortcuts } from '../shortcuts/headerShortcuts';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { userData } from './mockData';
import { UserData } from '../types';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';
import { PlaceholderComponent } from '../../../Utilities/utils/Storybook/Customs';

export default {
  title: 'EPO/HeaderNext',
  component: Header,
  argTypes: {
    epoLogo: { table: { category: 'Custom layout properties', disable: true }, control: { type: 'boolean' } },
    hamburgerMenu: {
      table: { category: 'Custom layout properties', disable: true },
      control: { type: 'boolean' },
      defaultValue: false,
    },
    search: {
      table: { category: 'Custom layout properties', disable: true },
      control: { type: 'boolean' },
      defaultValue: false,
    },
    searchButton: {
      table: { category: 'Custom layout properties', disable: true },
      control: { type: 'boolean' },
      defaultValue: false,
    },
    connectivityStatus: {
      table: { category: 'Custom layout properties', disable: true },
      control: { type: 'boolean' },
      defaultValue: false,
    },
    languageSelector: {
      table: { category: 'Custom layout properties', disable: true },
      control: { type: 'boolean' },
      defaultValue: false,
    },
    voiceCommand: { table: { category: 'Custom layout properties', disable: true }, control: { type: 'boolean' } },
    themeSwitch: {
      table: { category: 'Custom layout properties', disable: true },
      control: { type: 'boolean' },
      defaultValue: false,
    },
    secondWindow: { table: { category: 'Custom layout properties', disable: true }, control: { type: 'boolean' } },
    keyboardShortcut: {
      table: { category: 'Custom layout properties' },
      control: { type: 'boolean' },
      defaultValue: true,
    },
    settings: {
      table: { category: 'Custom layout properties', disable: true },
      control: { type: 'boolean' },
      defaultValue: false,
    },
    help: {
      table: { category: 'Custom layout properties', disable: true },
      control: { type: 'boolean' },
      defaultValue: false,
    },
    isAppSwitcherDraggable: {
      table: { category: 'Custom layout properties' },
      control: { type: 'boolean' },
      defaultValue: true,
    },
    productName: {
      table: { category: 'Custom layout properties' },
      control: { type: 'text' },
      defaultValue: 'EPO Product name',
    },
    globalNavigation: {
      table: { category: 'Custom layout properties' },
      control: { type: 'boolean' },
      defaultValue: true,
    },
    onClickEpoLogo: { table: { disable: true } },
    onClickProductName: { table: { disable: true } },
    onHamburgerMenu: { table: { disable: true } },
    onSearchType: { table: { disable: true } },
    onClickSearchButton: { table: { disable: true } },
    onClickConnectivityStatus: { table: { disable: true } },
    onClickLanguageSelector: { table: { disable: true } },
    onClickVoiceCommand: { table: { disable: true } },
    onThemeSwitch: { table: { disable: true } },
    onClickSecondWindow: { table: { disable: true } },
    onClickKeyboardShortcut: { table: { disable: true } },
    onClickSettings: { table: { disable: true } },
    onClickHelp: { table: { disable: true } },
    onClickGlobalNavigation: { table: { disable: true } },
    onClickAvatar: { table: { disable: true } },
    backgroundColor: { table: { category: 'Theme and layout', disable: true }, control: { type: 'color' } },
    reposiveWidth: { table: { disable: false }, control: { type: 'number' } },
    size: {
      description: 'Defines the size variant of the component',
      defaultValue: undefined,
      name: (
        <>
          <h5 className="m-0 mb-xs">size</h5>
          {/* <div>
					<span className="table-tag">v3.0</span>
				</div> */}
        </>
      ),
      table: {
        category: 'Theme',
        disable: false,
        type: {
          summary: 'String',
        },
        defaultValue: {
          summary: 'default',
        },
      },
      type: {
        required: false,
      },
      control: {
        type: 'select',
        options: ['mini', 'compact', 'default', 'large'],
      },
    },
    zIndex: { table: { disable: true } },
    neutralLogo: { table: { disable: true } },
    leftLayout: { table: { disable: false }, control: { type: 'text' } },
    epoLogoSrcPath: { table: { disable: true } },
    epoLogoTargetUrl: { table: { disable: true } },
    customUtilities: { table: { disable: true } },
    onUserStateChange: { table: { disable: true } },
    username: { table: { disable: true } },
    rightLayout: { table: { disable: false }, control: { type: 'text' } },
    shortcuts: { table: { disable: true } },
    loggedInUser: { table: { disable: true } },
    ...getStorybookBaseTableConfig,
    // -----------------------------------
    id: { table: { disable: true } },
    key: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    name: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    'input-props': { table: { disable: true } },
    src: { table: { disable: true }, hide: true },
    theme: { table: { disable: true }, hide: true },
    story: { table: { disable: true }, hide: true },
  },
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

// todo-a11y: wrapper DIV required? currently removed

const HeaderV2 = ({ ...args }) => {
  return (
    <div style={{ margin: 0 }}>
      <Header
        {...args}
        backgroundColor="var(--epods--color-bg)"
        onClickKeyboardShortcut={() => console.log('Shortcut clicked')}
        epoLogo
        epoLogoSrcPath="https://www.epo.org/themes/custom/epo_org/logo.svg"
        epoLogoTargetUrl="https://www.epo.org"
        help
        onClickHelp={() => console.log('Click help pressed')}
      />
    </div>
  );
};

const HeaderV2all = ({ ...args }) => {
  return (
    <Header
      {...args}
      languageSelector
      hamburgerMenu
      backgroundColor="var(--epods--color-bg)"
      epoLogo
      epoLogoSrcPath="https://www.epo.org/themes/custom/epo_org/logo.svg"
      epoLogoTargetUrl="https://www.epo.org"
      onClickKeyboardShortcut={() => console.log('Shortcut clicked')}
    />
  );
};

export const PlaygroundLite = ({ ...args }) => {
  const options = [
    { label: 'Pedro Agante Da Silva', id: '1' },
    { label: 'Manuel Calvo Catalan', id: '2' },
    { label: 'Florinel Maierean', id: '3' },
    { label: 'Ionut Pistol', id: '4' },
    { label: 'Enric Ruhi Velasco', id: '5' },
    { label: 'Martin Augustinovic', id: '6' },
    { label: 'Sara Martins', id: '7' },
  ];
  const [loggedUserId, setLoggedUserId] = React.useState('1');
  const [loggedInUser, setLoggedInUser] = React.useState<UserData>({
    userId: '0',
    userName: '',
    allProjects: [],
    highlightedProjects: [],
  });
  const [dropdownValue, setDropdownValue] = React.useState([options[0]]);

  const mock = new MockAdapter(axios);
  mock.onGet('/user', { params: { loggedUserId } }).reply(
    200,
    userData.find((user) => user.userId.toString() === loggedUserId)
  );

  const setUser = (data) => {
    setDropdownValue(data);
    setLoggedUserId(data[0].id);
  };

  React.useEffect(() => {
    const fetchUsers = async () => {
      try {
        const result = await axios.get('/user', { params: { loggedUserId } });
        setLoggedInUser(result.data);
      } catch (e) {
        return [];
      }
    };

    fetchUsers();
  }, [loggedUserId]);
  return (
    <div style={{ height: '400px' }}>
      <style>
        {`.docs-story > div[class *= "css-"] {
					margin: 0;
					padding: 0;
				}
				.docs-story .innerZoomElementWrapper > div {
					border-top-width: 0 !important;
					border-bottom-width: 0 !important;
					border-right-width: 0 !important;
					border-left-width: 0 !important;
				}`}
      </style>
      <KeyboardShortcutsProvider allShortcuts={headerShortcuts} offset="55px" workspace="HEADER_STORY">
        <style>{`body{margin: 0 !important; padding: 0 !important;}`}</style>
        <HeaderV2all
          keyboardShortcut
          onClickKeyboardShortcut={() => console.log('test click Shortcuts')}
          loggedInUser={loggedInUser}
          onUserStateChange={(newUserData) => {
            console.log('-----------New user data-----------');
            console.log(newUserData);
            console.log('-----------------------------------');
          }}
          {...args}
        />
        <div className="p-m" style={{ width: '300px' }}>
          <FormControl
            label={
              <>
                Select a <span className="regular">user</span>
              </>
            }
          >
            <Dropdown
              id="epo-dropdown-appSwitcher"
              value={dropdownValue}
              onChange={(params) => setUser(params.value)}
              options={options}
              clearable={false}
            ></Dropdown>
          </FormControl>
        </div>{' '}
      </KeyboardShortcutsProvider>
    </div>
  );
};

export const HeaderV2KS = ({ ...args }) => {
  return (
    <KeyboardShortcutsProvider
      allShortcuts={headerShortcuts}
      offset="65px"
      workspace="HEADER_STORY_2"
      disableKSInternalDrawer
    >
      <style>{`body{margin: 0 !important; padding: 0 !important;}`}</style>
      <HeaderV2 {...args} help keyboard />
    </KeyboardShortcutsProvider>
  );
};

export const HeaderV2ALL = ({ ...args }) => {
  const options = [
    { label: 'Pedro Agante Da Silva', id: '1' },
    { label: 'Manuel Calvo Catalan', id: '2' },
    { label: 'Florinel Maierean', id: '3' },
    { label: 'Ionut Pistol', id: '4' },
    { label: 'Enric Ruhi Velasco', id: '5' },
    { label: 'Martin Augustinovic', id: '6' },
    { label: 'Sara Martins', id: '7' },
  ];

  const [loggedUserId, setLoggedUserId] = React.useState('1');
  const [loggedInUser, setLoggedInUser] = React.useState<UserData>({
    userId: '0',
    userName: '',
    allProjects: [],
    highlightedProjects: [],
  });
  const [dropdownValue, setDropdownValue] = React.useState([options[0]]);
  const [css] = useStyletron();

  var mock = new MockAdapter(axios);
  mock.onGet('/user', { params: { loggedUserId } }).reply(
    200,
    userData.find((user) => user.userId.toString() === loggedUserId)
  );

  const setUser = (data) => {
    setDropdownValue(data);
    setLoggedUserId(data[0].id);
  };

  React.useEffect(() => {
    const fetchUsers = async () => {
      try {
        const result = await axios.get('/user', { params: { loggedUserId } });
        setLoggedInUser(result.data);
      } catch (e) {
        return [];
      }
    };

    fetchUsers();
  }, [loggedUserId]);

  return (
    <KeyboardShortcutsProvider
      allShortcuts={headerShortcuts}
      offset="65px"
      workspace="HEADER_STORY_3"
      disableKSInternalDrawer
    >
      <HeaderV2all
        data-testid="epo-header-test"
        backgroundColor="var(--epods--color-bg)"
        epoLogo
        onClickEpoLogo={() => console.log('EPO logo click test')}
        neutralLogo={
          <a
            href="https://www.epo.org"
            title="Go to EPO Homepage"
            aria-label="Go to EPO Homepage"
            data-testid="epo-logo-anchor"
          >
            <img src="https://via.placeholder.com/125x60" alt="Logo placeholder" />
          </a>
        }
        productName="EPO Header-next Test"
        onClickProductName={() => console.log('test click product name')}
        hamburgerMenu
        languageSelector
        onClickSettings={() => console.log('test click settings')}
        settings
        searchButton
        globalNavigation
        search
        onSearchType={() => console.log('test type search bar')}
        onClickSearchButton={() => console.log('Test click search button')}
        connectivityStatus
        help
        voiceCommand
        onClickConnectivityStatus={() => console.log('test Connectivity Status')}
        onClickVoiceCommand={() => console.log('test language selector')}
        secondWindow
        onClickSecondWindow={() => console.log('test click second window')}
        onClickLanguageSelector={() => console.log('test language selector')}
        themeSwitch
        username="John Doe"
        onClickAvatar={() => console.log('avatar test click')}
        keyboardShortcut
        onClickKeyboardShortcut={() => console.log('test click Shortcuts')}
        onClickHelp={() => console.log('test click help')}
        isAppSwitcherDraggable
        loggedInUser={loggedInUser}
      />
      <style>{`body{margin: 0 !important; padding: 0 !important;}`}</style>
      <div className="p-m" style={{ position: 'relative', zIndex: '1' }}>
        <FormControl
          label={
            <>
              Select a <span className="regular">user</span>
            </>
          }
        >
          <Dropdown
            ControlContainerStyle={{ width: '300px' }}
            DropdownContainerStyle={{ width: '300px' }}
            className={css({ width: '300px' })}
            id="epo-dropdown-appSwitcher"
            value={dropdownValue}
            onChange={(params) => setUser(params.value)}
            options={options}
            clearable={false}
          ></Dropdown>
        </FormControl>
      </div>
    </KeyboardShortcutsProvider>
  );
};

export const HeaderV2DisabledDefault = ({ ...args }) => {
  return (
    <KeyboardShortcutsProvider
      allShortcuts={headerShortcuts}
      offset="65px"
      workspace="HEADER_STORY_4"
      disableKSInternalDrawer
    >
      <style>{`body{margin: 0 !important; padding: 0 !important;}`}</style>
      <HeaderV2 {...args} />
    </KeyboardShortcutsProvider>
  );
};

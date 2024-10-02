import React from 'react';

import { EPOLogoBase64, Header } from '../index';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs';
import { Link } from '../../Link';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Button } from '../../Button';
import { Input } from '../../Input';
import { Avatar } from '../../Avatar';
import { PriorityContainer, ToggleDropdownButton } from '../../Priority-container';
import { DropdownButton } from '../../Dropdown-button';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';

export default {
  title: 'EPO/Header',
  component: Header,
  argTypes: {
    logo: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' }, defaultValue: true },
    headerActions: { table: { disable: true }, control: { type: 'boolean' }, defaultValue: true },
    globalMenu: {
      table: { category: 'Custom layout properties' },
      control: { type: 'boolean' },
      defaultValue: true,
    },
    onClickGlobalMenu: { table: { disable: true }, control: { type: 'boolean' }, defaultValue: true },
    appName: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' }, defaultValue: true },
    leftSide: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' }, defaultValue: true },
    rightSide: {
      table: { category: 'Custom layout properties' },
      control: { type: 'boolean' },
      defaultValue: true,
    },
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
        options: ['compact', 'default'],
      },
    },
    zIndex: { table: { disable: true } },
    backgroundColor: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, [], {}, {}),
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/Nk3Qxy3Gwx0p167KLAL6gd/3.0.1-Button?node-id=558-39021&t=eeCcsiZ8NaY193P8-0', // <-- paste here!
    },
  },
};

export const PlaygroundLite = ({ logo, appName, globalMenu, rightSide, leftSide, ...args }) => {
  const priorityConteinerRef = React.useRef(null);
  const [page, setPage] = React.useState('Home');

  const MenuSection = ({ mountNode }) => {
    return (
      <div className="d-flex ml-m flex-grow-1 align-items-center justify-content-center">
        <div className="mr-m" style={{ whiteSpace: 'nowrap' }}>
          <Link
            as="button"
            onClick={() => {
              setPage('Home');
            }}
            iconBefore="home"
            className={`d-flex align-items-center ${page == 'Home' && 'text-semibold'}`}
          >
            Home
          </Link>
        </div>
        <div className="mr-m" style={{ whiteSpace: 'nowrap' }}>
          <Link
            as="button"
            onClick={() => {
              setPage('Orders');
            }}
            iconBefore="account_balance"
            className={`d-flex align-items-center ${page == 'Orders' && 'text-semibold'}`}
          >
            Orders
          </Link>
        </div>
        <div className="mr-m" style={{ whiteSpace: 'nowrap' }}>
          <Link
            as="button"
            onClick={() => {
              setPage('Invoices');
            }}
            iconBefore="receipt"
            className={`d-flex align-items-center ${page == 'Invoices' && 'text-semibold'}`}
          >
            Invoices
          </Link>
        </div>

      </div>
    );
  };

  const UtilityComponent = ({ mountNode, size }) => {
    const defaultConfig = {
      create: false,
      notifications: false,
      userProfile: false,
    };
    const [activeKeyDrawer, setActiveKeyDrawer] = React.useState(defaultConfig);

    return (
      <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
        {/* <Input
          size={size}
          placeholder="Search"
          clearable
          value=""
          aria-label="Real label"
          iconBefore="search"
          className="w-22-24 mr-m"
        /> */}
        <DropdownButton
          icon="mode_edit"
          theme="tertiary"
          aria-label="edit"
          popoverMountNode={mountNode.current}
          styleListContainer={{
            width: '300px',
          }}
          onItemSelect={(item: any) => console.log('selected item', item)}
          items={[{ label: 'Item one' }, { label: 'Item two' }, { label: 'Item three' }, { label: 'Item four' }]}
        />
        <Button
          theme="toggle"
          iconBefore="mode_edit"
          className="h-100 px-l border-0 rounded-0"
          isSelected={activeKeyDrawer['create']}
          onClick={() => setActiveKeyDrawer({ ...defaultConfig, create: true })}
        />
        <Button
          theme="toggle"
          iconBefore="notifications"
          className="h-100 px-l border-0 rounded-0"
          isSelected={activeKeyDrawer['notifications']}
          onClick={() => setActiveKeyDrawer({ ...defaultConfig, notifications: true })}
        />
        <Button
          theme="toggle"
          style={{ width: '60px' }}
          className="h-100 px-l border-0 rounded-0"
          isSelected={activeKeyDrawer['userProfile']}
          onClick={() => setActiveKeyDrawer({ ...defaultConfig, userProfile: true })}
        >
          <Avatar name="Agustin Bernal" />
        </Button>
      </div>
    );
  };

  return (
    <div style={{ margin: '-9px', height: '250px' }}>
      <style>{`.docs-story > div { margin: 0; padding: 0; } // Storybook styles`}</style>
      <Header
        {...args}
        logo={logo && EPOLogoBase64}
        appName={appName && 'This is a title'}
        leftSide={leftSide && <MenuSection mountNode={priorityConteinerRef} />}
        globalMenu={globalMenu && globalMenu}
        rightSide={rightSide && <UtilityComponent mountNode={priorityConteinerRef} size={args.size} />}
        zIndex={9999}
      />
      <span ref={priorityConteinerRef}></span>
      <div className="p-m text-muted">
        <h1>{page}</h1>
      </div>
    </div>
  );
};

import React, { useState } from 'react';

import { Header, HeaderProps } from '..';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Input } from '../../Input';
import { Link } from '../../Link';
import { Drawer } from '../../Drawer';
import { DrawerTitle } from '../../Drawer';
import { Sidebar, SidebarGroup, SidebarItem } from '../../Sidebar';
import { Button } from '../../Button';
import { Avatar } from '../../Avatar';
import { useStyletron } from '../../../Themes';

const logo = require('./EPO-logo.gif');

export default {
  title: 'Navigation/Header',
  component: Header,
  argTypes: {
    ...getStorybookBaseTableConfig,
  },
  parameters: {
    actions: {},
    docs: {
      description: {
        component: 'Header appears in the main region on the top of the page',
      },
    },
  },
};

const MenuSection = (
  <div className="d-flex ml-xl">
    <Link href={'#'} iconBefore="home" className="mr-l text-nowrap">
      Go to Home
    </Link>
    <Link href={'#'} iconBefore="account_balance" className="mr-l text-nowrap">
      Go to Orders
    </Link>
    <Link href={'#'} iconBefore="receipt" className="mr-l text-nowrap">
      Go to Invoices
    </Link>
  </div>
);

export const UtilityComponent = () => {
  const defaultConfig = {
    create: false,
    notifications: false,
    userProfile: false,
  };
  const [activeKeyDrawer, setActiveKeyDrawer] = useState(defaultConfig);
  const [activeKey, setActiveKey] = useState('create');

  return (
    <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
      <Input
        placeholder="Placeholder"
        clearable
        value=""
        aria-label="Real label"
        iconBefore="search"
        className="w-22-24 mr-m"
      />
      {/*These buttons are used till we implement the toolbar component */}
      <Button
        theme="toggle"
        iconBefore="mode_edit"
        className="h-100 px-l border-0 rounded-0"
        aria-label="edit"
        isSelected={activeKeyDrawer['create']}
        onClick={() => {
          setActiveKey('create');
          setActiveKeyDrawer({ ...defaultConfig, create: true });
        }}
      />
      <Button
        theme="toggle"
        iconBefore="notifications"
        className="h-100 px-l border-0 rounded-0"
        isSelected={activeKeyDrawer['notifications']}
        aria-label="notifications"
        onClick={() => {
          setActiveKey('notifications');
          setActiveKeyDrawer({ ...defaultConfig, notifications: true });
        }}
      />
      <Button
        theme="toggle"
        style={{ width: '60px' }}
        className="h-100 px-l border-0 rounded-0"
        isSelected={activeKeyDrawer['userProfile']}
        onClick={() => {
          setActiveKey('userProfile');
          setActiveKeyDrawer({ ...defaultConfig, userProfile: true });
        }}
      >
        <Avatar name="Agustin Bernal" />
      </Button>
      <Drawer
        showBackdrop={false}
        anchor="right"
        isOpen={activeKeyDrawer[activeKey]}
        onClose={() => {
          setActiveKeyDrawer({ ...activeKeyDrawer, [activeKey]: false });
        }}
        offset="75px"
      >
        <DrawerTitle>{activeKey.substring(0, 1).toUpperCase() + activeKey.substring(1)}</DrawerTitle>
      </Drawer>
    </div>
  );
};

export const LogoDrawerBrandNameHeader = ({ ...args }: HeaderProps) => {
  const [displaySidebar, setDisplaySidebar] = useState(false);

  return (
    <div style={{ margin: 0 }}>
      <Header
        id="header-basic"
        logo={logo.default}
        appName="This is a title"
        globalMenu
        onClickGlobalMenu={() => {
          setDisplaySidebar((displaySidebar) => !displaySidebar);
        }}
        leftSide={MenuSection}
        rightSide={<UtilityComponent />}
        backgroundColor="var(--epods--color-bg)"
        zIndex={100}
      />
      {displaySidebar && (
        <Sidebar>
          <SidebarGroup aria-label="Actions">
            <SidebarItem icon="account_balance" href="#">
              Menu Item
            </SidebarItem>
            <SidebarItem icon="account_balance" href="#" isActive>
              Medium menu item
            </SidebarItem>
            <SidebarItem icon="account_balance" href="#">
              This is a long menu item
            </SidebarItem>
            <SidebarItem icon="account_balance" href="#">
              This is a very very long menu item, This is a very very long menu item
            </SidebarItem>
          </SidebarGroup>
        </Sidebar>
      )}
    </div>
  );
};

export const BrandNameAndDrawerMenuInHeader = () => {
  const [displaySidebar, setDisplaySidebar] = useState(false);

  return (
    <div style={{ margin: 0 }}>
      <Header
        appName="This is a title"
        globalMenu
        onClickGlobalMenu={() => {
          setDisplaySidebar((displaySidebar) => !displaySidebar);
        }}
        leftSide={MenuSection}
        rightSide={<UtilityComponent />}
        backgroundColor="var(--epods--color-bg)"
        zIndex={100}
      />
      {displaySidebar && (
        <Sidebar>
          <SidebarGroup aria-label="Actions">
            <SidebarItem icon="account_balance" href="#">
              Menu Item
            </SidebarItem>
            <SidebarItem icon="account_balance" href="#" isActive>
              Medium menu item
            </SidebarItem>
            <SidebarItem icon="account_balance" href="#">
              This is a long menu item
            </SidebarItem>
            <SidebarItem icon="account_balance" href="#">
              This is a very very long menu item, This is a very very long menu item
            </SidebarItem>
          </SidebarGroup>
        </Sidebar>
      )}
    </div>
  );
};

export const OnlyDrawerMenuInHeader = () => {
  const [displaySidebar, setDisplaySidebar] = useState(false);

  return (
    <div style={{ margin: 0 }}>
      <Header
        globalMenu
        onClickGlobalMenu={() => {
          setDisplaySidebar((displaySidebar) => !displaySidebar);
        }}
        leftSide={MenuSection}
        rightSide={<UtilityComponent />}
        backgroundColor="var(--epods--color-bg)"
        zIndex={101}
      />
      {displaySidebar && (
        <Sidebar>
          <SidebarGroup aria-label="Actions">
            <SidebarItem icon="account_balance" href="#">
              Menu Item
            </SidebarItem>
            <SidebarItem icon="account_balance" href="#" isActive>
              Medium menu item
            </SidebarItem>
            <SidebarItem icon="account_balance" href="#">
              This is a long menu item
            </SidebarItem>
            <SidebarItem icon="account_balance" href="#">
              This is a very very long menu item, This is a very very long menu item
            </SidebarItem>
          </SidebarGroup>
        </Sidebar>
      )}
    </div>
  );
};

export const SampleHeaderWithoutFlexLayout = () => {
  const [displaySidebar, setDisplaySidebar] = useState(false);
  const [css] = useStyletron();

  return (
    <div className={css({ margin: 0 })}>
      <Header
        globalMenu
        onClickGlobalMenu={() => {
          setDisplaySidebar((displaySidebar) => !displaySidebar);
        }}
        leftSide={MenuSection}
        rightSide={<UtilityComponent />}
        backgroundColor="var(--epods--color-bg)"
        zIndex={101}
      />
      <div
        className={css({
          backgroundColor: 'var(--epods--color-bg)',
          boxShadow: '3px 0px 3px -3px gray',
          height: '100vh',
          overflow: 'hidden',
          display: 'flex',
        })}
      >
        {displaySidebar && (
          <Sidebar>
            <SidebarGroup aria-label="Actions" className="border-top-0">
              <SidebarItem icon="account_balance" href="#">
                Menu Item
              </SidebarItem>
              <SidebarItem icon="account_balance" href="#" isActive>
                Medium menu item
              </SidebarItem>
              <SidebarItem icon="account_balance" href="#">
                This is a long menu item
              </SidebarItem>
              <SidebarItem icon="account_balance" href="#">
                This is a very very long menu item, This is a very very long menu item
              </SidebarItem>
            </SidebarGroup>
          </Sidebar>
        )}
        <div className={'p-m ' + css({ display: 'flex', flex: '1', flexDirection: 'column' })}>
          <h1>Container application</h1>
          <p>The current implementation is a sample of using header without Flex Layout libray</p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
            ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
            nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum.
          </p>
        </div>
      </div>
    </div>
  );
};

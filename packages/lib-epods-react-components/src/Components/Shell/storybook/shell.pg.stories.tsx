import React, { useState } from 'react';

import { FormControlFieldset } from '../../Form-control';
import { Radio } from '../../Radio';
import { useStyletron } from '../../../Themes';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Header } from '../../Header';
import { Link } from '../../Link';
import { Tooltip } from '../../Tooltip';
import { Input } from '../../Input';
import { Button } from '../../Button';
import { Avatar } from '../../Avatar';
import { Drawer, DrawerTitle } from '../../Drawer';
import { Popover } from '../../Popover';
import { Sidebar, SidebarGroup, SidebarItem } from '../../Sidebar';
import { ButtonGroup } from '../../Button-group';
import { FocusManager } from '../../../Lib/FocusManager';

export default {
  title: 'Drupal/Templates/Shell',
  //component: RadioGroup,
  argTypes: {
    id: { table: { disable: true } },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          {/* <Title />
			<Subtitle />
			<Description /> */}
          <Primary />
          {/* <ArgsTable story={PRIMARY_STORY} /> */}
          {/* <Stories /> */}
        </div>
      ),
    },
  },
};

const ButtonGroupInstance = () => (
  <ButtonGroup theme="tertiary" className="mr-s">
    <Button iconBefore="edit">Fixed toolbar</Button>
    <Button iconBefore="edit" />
    <Button iconBefore="edit" />
    <Button iconBefore="edit" />
    <Button iconBefore="edit" />
  </ButtonGroup>
);

export const PlaygroundLite = ({ ...args }: any) => {
  const [value, setValue] = useState('1');
  // Search
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const myRef = React.useRef(null);
  //Utiilities
  const defaultConfig: any = {
    create: false,
    notifications: false,
    userProfile: false,
  };
  const [activeKeyDrawer, setActiveKeyDrawer] = useState(defaultConfig);
  const [activeKey, setActiveKey] = useState('create');
  const [css]: any = useStyletron();
  const classNames = `h-100 border-0 rounded-0 mr-s ${css({
    width: 'var(--epods--header-utility-default-button-width)',
    maxWidth: 'none !important',
  })}`;
  //
  const [displaySidebar, setDisplaySidebar] = useState<boolean>(false);

  const handleSidebar = (status: any) => {
    setDisplaySidebar(status);
  };
  const radioHandler = (e: any) => {
    setValue(e.target.value);
  };
  return (
    <div className={`App vh-100 vw-100 d-flex flex-column`} style={{ margin: '-10px' }}>
      <Header
        logo={'./assets/logo.gif'}
        appName={'APP name'}
        globalMenu
        onClickGlobalMenu={() => {
          handleSidebar(!displaySidebar);
        }}
        leftSide={
          <div className="ml-l ml-md-xl">
            <>
              <Link href={'#'} iconBefore={'home'} className="mr-l text-nowrap d-none d-lg-inline">
                <span className=" text-primary">{'Home'}</span>
              </Link>

              <span className="d-none d-md-inline d-lg-none">
                <Tooltip content={'Home'} ignoreBoundary placement="bottomLeft">
                  <Link href={'#'} iconBefore={'home'} className="mr-l text-nowrap"></Link>
                </Tooltip>
              </span>
            </>

            <>
              <Link href={'#'} iconBefore={'account_balance'} className="mr-l text-nowrap d-none d-lg-inline">
                <span className=" text-primary">{'Orders'}</span>
              </Link>

              <span className="d-none d-md-inline d-lg-none">
                <Tooltip content={'Orders'} ignoreBoundary placement="bottomLeft">
                  <Link href={'#'} iconBefore={'account_balance'} className="mr-l text-nowrap"></Link>
                </Tooltip>
              </span>
            </>
          </div>
        }
        rightSide={
          <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
            <div ref={myRef}>
              <Popover
                isOpen={isOpen}
                placement="bottom"
                onClickOutside={() => setIsOpen(false)}
                onClick={() => setIsOpen(true)}
                onEsc={() => setIsOpen(false)}
                mountNode={myRef.current as any}
                autoFocus
                content={
                  <div className="m-s">
                    <p>
                      Press <kbd>tab</kbd> key
                    </p>
                    <Input aria-label="first input"></Input>
                    <br />
                    <Button theme="tertiary" onClick={() => setIsOpen(false)}>
                      Close
                    </Button>
                  </div>
                }
              >
                <Button
                  className={'d-block d-md-none mr-m'}
                  theme="tertiary"
                  iconBefore="search"
                  onClick={() => setIsOpen(false)}
                />
              </Popover>
            </div>
            <Input
              placeholder="Placeholder"
              clearable
              value=""
              aria-label="Real label"
              iconBefore="search"
              className="w-auto mr-m d-none d-md-flex"
            />
            <Button
              theme="toggle"
              iconBefore="warning"
              aria-label="warning"
              className={classNames}
              isSelected={activeKeyDrawer['create']}
              onClick={() => {
                setActiveKey('create');
                setActiveKeyDrawer({ ...defaultConfig, create: true });
              }}
            />
            <Button
              theme="toggle"
              iconBefore="notifications"
              aria-label="notifications"
              className={classNames}
              isSelected={activeKeyDrawer['notifications']}
              onClick={() => {
                setActiveKey('notifications');
                setActiveKeyDrawer({ ...defaultConfig, notifications: true });
              }}
            />
            <Avatar
              name="Manuel Calvo"
              role="button"
              className={`mr-s ${css({ cursor: 'pointer' })}`}
              onClick={() => {
                setActiveKey('userProfile');
                setActiveKeyDrawer({ ...defaultConfig, userProfile: true });
              }}
            />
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
        }
        backgroundColor="var(--epods--color-bg)"
        data-epo="epo-header"
        zIndex={1061}
      />
      <div
        className="flex-grow-1 d-flex overflow-hidden align-items-stretch position-relative"
        style={{
          backgroundColor: 'var(--epods--color-bg-canvas)',
        }}
      >
        <div className="sidebar-container d-md-block">
          <Sidebar
            className="border-right"
            bottomGroup={
              <SidebarGroup aria-label="Actions">
                <SidebarItem icon="account_balance" href="javascript:void(0)">
                  Menu item
                </SidebarItem>
                <SidebarItem icon="account_balance" href="javascript:void(0)">
                  Medium menu item
                </SidebarItem>
              </SidebarGroup>
            }
          >
            <SidebarGroup aria-label="Primary">
              <SidebarItem icon="account_balance" href="javascript:void(0)">
                Menu item
              </SidebarItem>
              <SidebarItem icon="account_balance" href="javascript:void(0)" isactive="true">
                Medium menu item
              </SidebarItem>
              <SidebarItem icon="account_balance" href="javascript:void(0)">
                This is a long menu item
              </SidebarItem>
            </SidebarGroup>
          </Sidebar>
        </div>
        <div className="flex-grow-1 overflow-hidden scrollable-y position-relative main-content-container mt-s">
          <div
            className="p-s pl-m pb-m d-flex"
            style={{
              borderBottom: '1px solid var(--epods--color-bluegrey-100)',
            }}
          >
            <FocusManager whitelistSelector="*:first-of-type">
              <ButtonGroup theme="tertiary" className="mr-s" disableKeyboardSupport>
                <Button iconBefore="edit">Fixed toolbar</Button>
                <Button iconBefore="edit" />
                <Button iconBefore="edit" />
                <Button iconBefore="edit" />
                <Button iconBefore="edit" />
              </ButtonGroup>
              <ButtonGroup theme="tertiary" className="mr-s" disableKeyboardSupport>
                <Button iconBefore="edit">Fixed toolbar</Button>
                <Button iconBefore="edit" />
                <Button iconBefore="edit" />
                <Button iconBefore="edit" />
                <Button iconBefore="edit" />
              </ButtonGroup>
              <Button iconBefore="more_horiz" theme="tertiary" />
            </FocusManager>
          </div>
          <div className="p-m">
            <PlaceholderComponent />
          </div>
        </div>
      </div>
    </div>
  );
};

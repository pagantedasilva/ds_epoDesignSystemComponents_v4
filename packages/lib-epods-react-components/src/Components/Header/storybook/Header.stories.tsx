import React, { useState } from "react";

import { DocHeader as Header, IPropTypes} from './HeaderDoc';
import {getStorybookBaseTableConfig} from "../../../Utilities/types/SharedProps";
import { DocInput as Input } from "../../Input/storybook/InputDoc";
import { DocLink as Link } from "../../Link/storybook/LinkDoc";
import { DocDrawer as Drawer } from "../../Drawer/storybook/DrawerDoc";
import { DrawerTitle } from "../../Drawer";
import { Sidebar, SidebarGroup, SidebarItem } from "../../Sidebar";
import { Button } from '../../Button';
import { useStyletron } from "../../../Themes";

import epoLogo from './EPO-logo.gif';

export default {
    title: 'Navigation/Header',
    component: Header,
    argTypes: {
        ...getStorybookBaseTableConfig,
    },
    parameters: {
        actions: {
            //argTypesRegex: '^on.*',
            //handles: ['mouseover', 'click .btn'],
        },
        docs: {
            source: {
                // type: 'code' // It shows all code of story not only the button definition
            },
            description: {
                component: '',
            },
        },
    },
};

const icon = <img src={epoLogo} />

const MenuSection = <div style={{display: 'flex'}}>
    <div style={{paddingRight: 10}}>
        <Link href={'#'} iconBefore="home" >
            Go to Home 2
        </Link>
    </div>
    <div style={{paddingRight: 10}}>
        <Link href={'#'} iconBefore="account_balance">
            Go to Orders
        </Link>
    </div>
    <div style={{paddingRight: 10}}>
        <Link href={'#'} iconBefore="receipt">
            Go to Invoices
        </Link>
    </div>
</div>

const UtilityComponent = () => {
    const defaultConfig = {
      'create': false,
      'notifications': false,
      'userProfile': false
    }
    const [activeKeyDrawer, setActiveKeyDrawer] = useState(defaultConfig);
    const [activeKey, setActiveKey] = useState('create');
    const [css]: any = useStyletron();

    return <div style={{display: 'flex', alignItems: 'center', height: '100%'}}>
        <Input
          placeholder="Placeholder"
          clearable
          value=""
          aria-label="Real label"
          iconBefore="search"
          className="w-22-24"
        />
        {/*These buttons are used till we implement the toolbar component */}
        <Button theme="toggle"
                iconBefore="create"
                className="h-100 px-l border-0 rounded"
                isSelected={activeKeyDrawer['create']}
                onClick={() => {
                    setActiveKey('create');
                    setActiveKeyDrawer({...defaultConfig, 'create': true});
                }}/>
        <Button theme="toggle"
                iconBefore="notifications"
                className="h-100 px-l border-0 rounded"
                isSelected={activeKeyDrawer['notifications']}
                onClick={() => {
                    setActiveKey('notifications');
                    setActiveKeyDrawer({...defaultConfig, 'notifications': true})
                }}/>
        <Button theme="toggle"
                className="h-100 border-0 rounded"
                isSelected={activeKeyDrawer['userProfile']}
                onClick={() => {
                    setActiveKey('userProfile');
                    setActiveKeyDrawer({...defaultConfig, 'userProfile': true})
                }}>
            <span className={css(
              {
                padding: '7px',
                fontSize: '14px',
                borderRadius: '50%',
                color: 'var(--epods--color-white)',
                lineHeight: '18px',
                backgroundColor: 'var(--epods--color-bluegrey-500)'})}
            >AB</span>
        </Button>
        <Drawer
          showBackdrop={false}
          anchor="right"
          isOpen={activeKeyDrawer[activeKey]}
          onClose={() => {
              setActiveKeyDrawer({...activeKeyDrawer, [activeKey]: false});
          }}
          offset="75px"
        >
            <DrawerTitle>{activeKey.substring(0,1).toUpperCase() + activeKey.substring(1)}</DrawerTitle>
        </Drawer>
    </div>;
}

export const BasicHeader = ({...args}: IPropTypes) => {
    const [displaySidebar, setDisplaySidebar] = useState(false);

    return <div style={{margin: 0}}>
        <Header id="header-basic"
          icon={icon}
          iconClass="icon"
          appName="This is a title"
          hasDrawerMenu
          onClickDrawerMenu={() => { setDisplaySidebar(displaySidebar => !displaySidebar); }}
          leftSide={MenuSection}
          rightSide={<UtilityComponent />}
          zIndex={199}
          backgroundColor='white'
          {...args}>
            {displaySidebar && <Sidebar>
                <SidebarGroup aria-label='Actions'>
                    <SidebarItem icon='account_balance' href="#">Menu Item</SidebarItem>
                    <SidebarItem icon='account_balance' href="#" isActive>Medium menu item</SidebarItem>
                    <SidebarItem icon='account_balance' href="#">This is a long menu item</SidebarItem>
                    <SidebarItem icon='account_balance' href="#">This is a very very long menu item, This is a very very long menu item</SidebarItem>
                </SidebarGroup>
            </Sidebar>}
        </Header>
    </div>;
}

export const OnlyDrawerMenuInHeader = ({...args}: IPropTypes) => {
    const [displaySidebar, setDisplaySidebar] = useState(false);

    return <div style={{margin: 0}}>
        <Header
          appName="This is a title"
          hasDrawerMenu
          onClickDrawerMenu={() => setDisplaySidebar(displaySidebar => !displaySidebar)}
          leftSide={MenuSection}
          rightSide={<UtilityComponent />}
          {...args}>
            <Drawer
              {...args}
              showBackdrop={false}
              anchor="left"
              isOpen={displaySidebar}
              onClose={() => {
                  setDisplaySidebar(displaySidebar => !displaySidebar);
              }}
            >
                <DrawerTitle>Menu items</DrawerTitle>
                <div style={{display: 'flex', flexDirection: 'column'}}>
                    <div style={{padding: 10}}>
                        <Link href={'#'} iconBefore="home" >
                            Go to Home 2
                        </Link>
                    </div>
                    <div style={{padding: 10}}>
                        <Link href={'#'} iconBefore="account_balance">
                            Go to Orders
                        </Link>
                    </div>
                    <div style={{padding: 10}}>
                        <Link href={'#'} iconBefore="receipt">
                            Go to Invoices
                        </Link>
                    </div>
                </div>
            </Drawer>
        </Header>
    </div>
}

export const NoDrawerMenuInHeader = ({...args}: IPropTypes) => {
    return <div style={{margin: 0}}>
        <Header
          icon={icon}
          iconClass="icon"
          appName="This is a title"
          leftSide={MenuSection}
          rightSide={<UtilityComponent />}
          {...args} />
    </div>
}
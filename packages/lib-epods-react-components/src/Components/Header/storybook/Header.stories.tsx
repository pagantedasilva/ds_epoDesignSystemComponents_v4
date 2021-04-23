import React, { useState } from "react";

import { DocHeader as Header, IPropTypes} from './HeaderDoc';
import {getStorybookBaseTableConfig} from "../../../Utilities/types/SharedProps";
import { DocInput as Input } from "../../Input/storybook/InputDoc";
import { DocLink as Link } from "../../Link/storybook/LinkDoc";
import { MIcon } from '../../Icon';
import { DocDrawer as Drawer } from "../../Drawer/storybook/DrawerDoc";
import { DrawerSubtitle, DrawerTitle } from "../../Drawer";
import { Sidebar, SidebarGroup, SidebarItem } from "../../Sidebar";
import { DocButtonGroup as ButtonGroup } from '../../Button-group';
import { Button } from '../../Button';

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

const icon = <img src="https://picsum.photos/96/60" />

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

// export const ButtonsGroup = () => {
//     const [selected, setSelected] = React.useState<any>([4]);
//     const myRef = React.createRef<any>();
//
//     return (
//       <ButtonGroup
//         id="id-group"
//         aria-label="asdf"
//         root-ref={myRef}
//         className="mr-xs"
//         onClick={() => console.log('pressed click')}
//         selected={selected}
//       >
//           <Button shape="first">Primary</Button>
//           <Button iconBefore="edit">Primary</Button>
//           <Button iconAfter="edit">Primary</Button>
//           <Button iconBefore="edit"></Button>
//           <Button>Primary</Button>
//           <Button>Primary</Button>
//           <Button disabled>Primary</Button>
//           <Button shape="last">Primary</Button>
//       </ButtonGroup>
//     );
// };

const SearchSection = <div style={{display: 'flex', alignItems: 'center'}}>
    <Input
      placeholder="Placeholder"
      clearable
      value=""
      aria-label="Real label"
      iconBefore="search"
      className="w-22-24"
    />
    <div style={{paddingLeft: '4px', paddingRight: '2px'}}>
        <MIcon icon="create" size="24px" color='var(--epods--color-bluegrey-500)'/>
    </div>
    <div style={{paddingLeft: '4px', paddingRight: '2px'}}>
        <MIcon icon="notifications" size="24px" color='var(--epods--color-bluegrey-500)'/>
    </div>
    <div>

    </div>
    <div style={{paddingLeft: '2px'}}>
        <div style={
            { borderRadius: '50%', fontSize: '10px', backgroundColor: 'var(--epods--color-bluegrey-500)', padding: '5px', color: 'var(--epods--color-grey-0)'}
        }>AB</div>
    </div>
</div>

export const BasicHeader = ({...args}: IPropTypes) => {
    const [displaySidebar, setDisplaySidebar] = useState(false);

    return <Header
      data-xyz="xyz"
      id="header-basic"
      icon={icon}
      iconClass="icon"
      appName="This is a title"
      hasDrawerMenu
      onClickDrawerMenu={() => { setDisplaySidebar(displaySidebar => !displaySidebar); }}
      leftSide={MenuSection}
      rightSide={SearchSection}
      {...args}>
        {displaySidebar && <Sidebar>
            <SidebarGroup aria-label='Actions'>
                <SidebarItem icon='account_balance' href="#">Menu Item</SidebarItem>
                <SidebarItem icon='account_balance' href="#" isActive>Medium menu item</SidebarItem>
                <SidebarItem icon='account_balance' href="#">This is a long menu item</SidebarItem>
                <SidebarItem icon='account_balance' href="#">This is a very very long menu item, This is a very very long menu item</SidebarItem>
            </SidebarGroup>
        </Sidebar>}
    </Header>;
}

export const OnlyDrawerMenuInHeader = ({...args}: IPropTypes) => {
    const [displaySidebar, setDisplaySidebar] = useState(false);

    return <Header
      appName="This is a title"
      hasDrawerMenu
      onClickDrawerMenu={() => setDisplaySidebar(displaySidebar => !displaySidebar)}
      leftSide={MenuSection}
      rightSide={SearchSection}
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
}

export const NoDrawerMenuInHeader = ({...args}: IPropTypes) => {
    return <Header
      icon={icon}
      iconClass="icon"
      appName="This is a title"
      leftSide={MenuSection}
      rightSide={SearchSection}
      {...args} />
}
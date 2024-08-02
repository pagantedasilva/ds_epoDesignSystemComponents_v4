import React from 'react';

const Story = () => (
  <div className="p-m w-lg-16-24 mx-auto">
    <style>
      {`
            .bd-example-border-utils [class^="border"] {
                display: inline-block;
                width: 50px;
                height: 50px;
                margin: 2px;
                background-color: #f9f9f9;
            }
            .bd-example-border-utils-0 [class^="border"] {
                border: 1px solid var(--epods--color-border);
            }
            .bd-example {
                position: relative;
                padding: 10px;
                border-style: solid;
                border-color: #f8f9fa;
                border-width: 2px;
            }
            .highlight {
				line-height: var(--epods--line-height-p);
                padding: 10px;
                margin-bottom: 10px;
                background-color: var(--epods--color-brand-light);
                -ms-overflow-style: -ms-autohiding-scrollbar;
            }
            .highlighter-rouge {
                    padding: 2px 4px;
                    font-size: 90%;
                    color: #c7254e;
                    background-color: #f9f2f4;
                    border-radius: 4px;
                    font-size: 14px; 
                    font-weight: 700; 
                    line-height: 28px;
            }
            `}
    </style>
    <p>&nbsp;</p>
    <h2>Cleanup</h2>
    <hr />
    <p>Remove or edit some files:</p>
    <ul>
      <li style={{ listStyle: 'none' }}>
        <b>src</b>
        <ul className="ul-tree">
          <li>App.css</li>
          <li>Index %HOME% variable</li>
          <li>...</li>
        </ul>
      </li>
    </ul>
    <p>&nbsp;</p>
    <h2>Add utilities</h2>
    <hr />
    <p>Include some components for building the layout in the existing folder.</p>
    <p>Add to this files:</p>
    <ul>
      <li style={{ listStyle: 'none' }}>
        <b>src</b>
        <ul className="ul-tree">
          <li>App.tsx</li>
        </ul>
      </li>
    </ul>
    <div className="highlight border-bottom border-left border-right">
      <pre>
        <code className="language-javascript hljs " style={{ overflowX: 'auto' }}>
          {`...
import '@epo/epods-react-components-alpha/lib/CSS/utilities.min.css';
...`}
        </code>
      </pre>
    </div>
    <p>&nbsp;</p>
    <h2>Add some css global styles</h2>
    <hr />
    <p>Include some components for building the layout in the existing folder.</p>
    <p>Add these files:</p>
    <ul>
      <li style={{ listStyle: 'none' }}>
        <b>src</b>
        <ul className="ul-tree">
          <li>
            assets
            <ul className="ul-tree">
              <li>SearchComponent</li>
              <li>HeaderComponent</li>
              <li>SidebarComponent</li>
            </ul>
          </li>
        </ul>
      </li>
    </ul>

    <p>&nbsp;</p>
    <h4>SearchComponent</h4>
    <div className="highlight scrollable-y" style={{ height: '300px', overflow: 'auto' }}>
      <pre>
        <code style={{ overflowX: 'unset' }}>{`import React from "react";
import { Popover } from "@epo/epods-react-components-alpha/lib/Components/Popover";
import { Input } from "@epo/epods-react-components-alpha/lib/Components/Input";
import { Button } from "@epo/epods-react-components-alpha/lib/Components/Button";

export const SearchComponent = (props: any) => {
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const myRef = React.useRef(null);
  return (
    <div ref={myRef}>
      <Popover
        isOpen={isOpen}
        placement="bottom"
        onClickOutside={() => setIsOpen(false)}
        onClick={() => setIsOpen(true)}
        onEsc={() => setIsOpen(false)}
        mountNode={myRef.current as any}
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
          className={props.className}
          theme="tertiary"
          iconBefore="search"
          onClick={() => setIsOpen(false)}
        />
      </Popover>
    </div>
  );
};
`}</code>
      </pre>
    </div>
    <p>&nbsp;</p>
    <h4>HeaderComponent</h4>
    <div className="highlight scrollable-y" style={{ height: '300px', overflow: 'auto' }}>
      <pre>
        <code style={{ overflowX: 'unset' }}>{`import React, { useState } from "react";
import { Button } from "@epo/epods-react-components-alpha/lib/Components/Button";
import { DrawerTitle } from "@epo/epods-react-components-alpha/lib/Components/Drawer";
import { Drawer } from "@epo/epods-react-components-alpha/lib/Components/Drawer";
import { Header } from "@epo/epods-react-components-alpha/lib/Components/Header";
import { Input } from "@epo/epods-react-components-alpha/lib/Components/Input";
import { Link } from "@epo/epods-react-components-alpha/lib/Components/Link";
import { useStyletron } from "@epo/epods-react-components-alpha/lib/Themes";
import { SearchComponent } from "./Dummy.Search";

const MenuSection = (
  <div className="ml-l ml-md-xl">
    <Link href={"#"} iconBefore="home" className="mr-l text-nowrap">
      <span className="d-none d-lg-inline text-primary">Go to Home</span>
    </Link>
    <Link href={"#"} iconBefore="account_balance" className="mr-l text-nowrap">
      <span className="d-none d-lg-inline text-primary">Go to Orders</span>
    </Link>
    <Link href={"#"} iconBefore="receipt" className="mr-l text-nowrap">
      <span className="d-none d-lg-inline text-primary">Go to Invoices</span>
    </Link>
  </div>
);

const UtilityComponent = ({ extraItems }: any) => {
  const defaultConfig = {
    create: false,
    notifications: false,
    userProfile: false,
  };
  const [activeKeyDrawer, setActiveKeyDrawer] = useState(defaultConfig);
  const [activeKey, setActiveKey] = useState("create");
  const [css]: any = useStyletron();

  return (
    <div style={{ display: "flex", alignItems: "center", height: "100%" }}>
      <SearchComponent className="d-block d-md-none mr-m" />
      <Input
        placeholder="Placeholder"
        clearable
        value=""
        aria-label="Real label"
        iconBefore="search"
        className="w-auto mr-m d-none d-md-flex"
      />
      {/*These buttons are used till we implement the toolbar component */}
      {extraItems}
      <Button
        theme="toggle"
        iconBefore="warning"
        className={\`h-100 border-0 rounded-0 \${css({
          width: "var(--epods--header-utility-default-button-width)",
          maxWidth: "none !important",
        })}\`}
        isSelected={activeKeyDrawer["create"]}
        onClick={() => {
          setActiveKey("create");
          setActiveKeyDrawer({ ...defaultConfig, create: true });
        }}
      />
      <Button
        theme="toggle"
        iconBefore="notifications"
        className={\`h-100 border-0 rounded-0 \${css({
          width: "var(--epods--header-utility-default-button-width)",
          maxWidth: "none !important",
        })}\`}
        isSelected={activeKeyDrawer["notifications"]}
        onClick={() => {
          setActiveKey("notifications");
          setActiveKeyDrawer({ ...defaultConfig, notifications: true });
        }}
      />
      <Button
        theme="toggle"
        className={\`h-100 border-0 rounded-0 mr-s \${css({
          width: "var(--epods--header-utility-default-button-width)",
          maxWidth: "none !important",
        })}\`}
        isSelected={activeKeyDrawer["userProfile"]}
        onClick={() => {
          setActiveKey("userProfile");
          setActiveKeyDrawer({ ...defaultConfig, userProfile: true });
        }}
        startEnhancer={
          <span
            className={css({
              padding: "7px",
              fontSize: "14px",
              borderRadius: "50%",
              color: "var(--epods--color-text-inverted)",
              lineHeight: "18px",
              backgroundColor: "var(--epods--color-bluegrey-500)",
            })}
          >
            AB
          </span>
        }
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
        <DrawerTitle>
          {activeKey.substring(0, 1).toUpperCase() + activeKey.substring(1)}
        </DrawerTitle>
      </Drawer>
    </div>
  );
};

export const HeaderComponent = ({ displaySidebarStatus, extraItems }: any) => {
  const [displaySidebar, setDisplaySidebar] = useState(false);

  const handleSidebar = (status: any) => {
    setDisplaySidebar(status);
    displaySidebarStatus(status);
  };

  return (
    <Header
      logo={"dist/logo_epo.png"}
      appName={
        <span className="text-nowrap ml-s d-none d-md-block">
          This is a title
        </span>
      }
      hasDrawerMenu
      onClickDrawerMenu={() => {
        handleSidebar(!displaySidebar);
      }}
      leftSide={MenuSection}
      rightSide={<UtilityComponent extraItems={extraItems} />}
      backgroundColor="var(--epods--color-bg)"
      data-epo="epo-header-20x"
      zIndex={100}
    />
  );
};
`}</code>
      </pre>
    </div>
    <p>&nbsp;</p>
    <h4>SidebarComponent</h4>
    <div className="highlight scrollable-y" style={{ height: '300px', overflow: 'auto' }}>
      <pre>
        <code style={{ overflowX: 'unset' }}>{`import React, { useState } from "react";
import {
  Sidebar,
  SidebarGroup,
  SidebarItem,
} from "@epo/epods-react-components-alpha/lib/Components/Sidebar";

export const SidebarComponent = (props: any) => {
  return (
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
        <SidebarItem
          icon="account_balance"
          href="javascript:void(0)"
          isactive="true"
        >
          Medium menu item
        </SidebarItem>
        <SidebarItem icon="account_balance" href="javascript:void(0)">
          This is a long menu item
        </SidebarItem>
      </SidebarGroup>
    </Sidebar>
  );
};
`}</code>
      </pre>
    </div>
  </div>
);

export default {
  title: 'ComponentsLibrary/GettingStarted',
};

export const CreatingLayout = Story.bind({});

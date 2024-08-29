import React from 'react';
import { Shell } from '..';
import { Button } from '../../Button';
import { Header } from '../../Header';
import { Drawer } from '../../Drawer';
import { OuterDrawerComponent } from './FlexLayoutSamples/OuterDrawerComponent';
import { Sidebar, SidebarItem, SidebarGroup } from '../../Sidebar';
import { Input } from '../../Input';
import { useStyletron } from '../../../Themes';
import logo from './assets/logo.gif';
import {
  useKeyboardShortcut,
  KeyboardShortcutsProvider,
  ShortcutsPanel,
  SHORTCUT_DRAWER_SHORTCUT,
} from '../../../Lib/KeyboardShortcuts';
import { Tooltip } from '../../Tooltip';
import { ListComponent } from './FlexLayoutSamples/ListComponent';
import { FormComponent } from './FlexLayoutSamples/FormComponent';
import { Avatar } from '../..';

export default {
  title: 'Experimental/Shell',
  component: Shell,
  argTypes: {},
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: '',
      },
    },
  },
};

enum UtilityPanels {
  KeyboardShortcuts,
  Settings,
  Help,
}
export function ShellV2() {
  const [css]: any = useStyletron();
  const [activeDrawer, setActiveDrawer] = React.useState<UtilityPanels | null>(null);
  const { keys } = useKeyboardShortcut({
    id: 'TOGGLE_SHORTCUTS_PANEL',
    handler: () => {
      if (activeDrawer === UtilityPanels.KeyboardShortcuts) {
        setActiveDrawer(null);
      } else {
        setActiveDrawer(UtilityPanels.KeyboardShortcuts);
      }
    },
  });

  return (
    <Shell
      componentMap={{ listComponent: ListComponent, form: FormComponent }}
      sidebar={
        <Sidebar>
          <SidebarGroup aria-label="Actions">
            <SidebarItem icon="account_balance" href="#">
              Menu Item
            </SidebarItem>
            <SidebarItem icon="account_balance" href="#" isactive="true">
              Medium menu item
            </SidebarItem>
            <SidebarItem icon="account_balance" href="#">
              This is a long menu item
            </SidebarItem>
            <SidebarItem icon="account_balance" href="#">
              This is a very very long menu item
            </SidebarItem>
          </SidebarGroup>
        </Sidebar>
      }
      header={({ isKeyboardShortcutsDrawerOpened, toggleKeyboardShortcutDrawer }) => (
        <Header
          className="flex-shrink-0"
          leftSide={<img src={logo} alt="EPO logo" className="h-100" />}
          rightSide={
            <div className="d-flex align-items-center h-100">
              <Input
                placeholder="Placeholder"
                clearable
                value=""
                aria-label="Real label"
                iconBefore="search"
                className="w-22-24"
              />

              <Tooltip content={`Keyboard Shortcuts (${keys})`} placement="bottom">
                <div className="h-100">
                  <Button
                    theme="toggle"
                    size="large"
                    iconBefore="keyboard"
                    className="h-100 px-l border-0 rounded-0"
                    isSelected={activeDrawer === UtilityPanels.KeyboardShortcuts}
                    onClick={() => {
                      setActiveDrawer(UtilityPanels.KeyboardShortcuts);
                      toggleKeyboardShortcutDrawer();
                    }}
                  />
                </div>
              </Tooltip>

              <Button
                theme="toggle"
                size="large"
                iconBefore="help_outline"
                className="h-100 px-l border-0 rounded-0"
                isSelected={activeDrawer === UtilityPanels.Help}
                onClick={() => setActiveDrawer(UtilityPanels.Help)}
              />
              <Button
                theme="toggle"
                size="large"
                iconBefore="settings"
                className="h-100 px-l border-0 rounded-0"
                isSelected={activeDrawer === UtilityPanels.Settings}
                onClick={() => setActiveDrawer(UtilityPanels.Settings)}
              />
              <Avatar name="Manuel Calvo" role="button" className={`mr-s ${css({ cursor: 'pointer' })}`} />
            </div>
          }
        />
      )}
      other={
        <Drawer
          showBackdrop={false}
          anchor="right"
          isOpen={activeDrawer !== null}
          onClose={() => setActiveDrawer(null)}
          overrides={{
            DrawerBody: {
              style: {
                margin: '0 !important',
              },
            },
            Close: {
              style: {
                position: 'absolute',
              },
            },
          }}
        >
          {activeDrawer === UtilityPanels.KeyboardShortcuts ? <ShortcutsPanel id={'DEMO'} /> : null}
          {activeDrawer === UtilityPanels.Help ? <h1>Help Panel goes here</h1> : null}
          {activeDrawer === UtilityPanels.Settings ? (
            <>
              <h1 className="m-m">Manage Flex layout tabs from outside</h1>
              <OuterDrawerComponent />
            </>
          ) : null}
        </Drawer>
      }
    >
      {/* TODO: children aren't used */}
      <p>Children go here</p>
    </Shell>
  );
}
const KEYBOARD_SHORTCUT_PROVIDER_DECORATOR = (Story) => (
  <KeyboardShortcutsProvider id="DEMO" allShortcuts={[SHORTCUT_DRAWER_SHORTCUT]}>
    <Story />
  </KeyboardShortcutsProvider>
);
ShellV2.decorators = [KEYBOARD_SHORTCUT_PROVIDER_DECORATOR];

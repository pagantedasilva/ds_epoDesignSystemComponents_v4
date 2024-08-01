//import { DocAvatar as Avatar } from './AvatarDoc';
import { Primary } from '@storybook/addon-docs';
import React from 'react';
import { Sidebar, SidebarGroup, SidebarItem, SidebarMenuItem } from '..';
import { ReactFocusLock, useStyletron } from '../../../Themes';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/Sidebar/Patterns/NestedSubmenus',
  component: Sidebar,
  argTypes: {
    ...argTypes,
  },
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        type: 'code',
        code: ` TODO`,
      },
    },
  },
};

export const NestedSubmenus = () => {
  const [css] = useStyletron();
  const [isNestedOpened, setIsNestedOpened] = React.useState<number>(0);
  const boxShadow = '3px 0px 3px -3px gray';
  const sideBarContainerStyle = {
    background: '#fafafa',
    height: '600px',
    display: 'flex',
    color: 'var(--epods--color-grey-950)',
  };

  return (
    <div className={css(sideBarContainerStyle)}>
      <div
        className={css({
          background: 'var(--epods-bg)',
          boxShadow,
          height: '100%',
        })}
      >
        <Sidebar asOverlay defaultIsCollapsed expandAsOverlay onlyExpandOnClick>
          <SidebarGroup aria-label="Primary">
            <ReactFocusLock>
              <SidebarMenuItem
                callToClose={isNestedOpened}
                icon="account_balance"
                hasTooltip={true}
                id="submenu-1"
                isCollapsible={true}
                subItems={({ groupProps }) => (
                  <div className={css({ width: '250px' })}>
                    <SidebarGroup {...groupProps} aria-label={'sub group'}>
                      <ReactFocusLock returnFocus persistentFocus autoFocus>
                        <SidebarItem
                          hasTooltip={false}
                          isCollapsible={false}
                          href="javascript:void(0)"
                          onClick={(e) => {
                            setIsNestedOpened(e);
                          }}
                        >
                          Sub item 1
                        </SidebarItem>
                        <SidebarItem
                          hasTooltip={false}
                          isCollapsible={false}
                          href="javascript:void(0)"
                          onClick={(e) => {
                            setIsNestedOpened(e);
                          }}
                        >
                          Sub item 2
                        </SidebarItem>
                      </ReactFocusLock>
                    </SidebarGroup>
                  </div>
                )}
              >
                Submenu 1
              </SidebarMenuItem>
              <SidebarMenuItem
                callToClose={isNestedOpened}
                icon="account_balance"
                id="submenu-2"
                isCollapsible={true}
                subItems={({ groupProps }) => (
                  <div className={css({ width: '250px' })}>
                    <SidebarGroup {...groupProps} aria-label={'sub group'}>
                      <ReactFocusLock returnFocus persistentFocus autoFocus>
                        <SidebarItem
                          hasTooltip={false}
                          isCollapsible={false}
                          href="javascript:void(0)"
                          onClick={(e) => {
                            setIsNestedOpened(e);
                          }}
                        >
                          Sub item 1
                        </SidebarItem>
                        <SidebarItem
                          hasTooltip={false}
                          isCollapsible={false}
                          href="javascript:void(0)"
                          onClick={(e) => {
                            setIsNestedOpened(e);
                          }}
                        >
                          Sub item 2
                        </SidebarItem>
                        <SidebarMenuItem
                          icon="account_balance"
                          id="submenu-3"
                          isCollapsible={false}
                          subItems={({ groupProps }) => (
                            <div className={css({ width: '250px' })}>
                              <SidebarGroup {...groupProps} aria-label={'sub group'}>
                                <ReactFocusLock persistentFocus autoFocus>
                                  <SidebarItem
                                    hasTooltip={false}
                                    isCollapsible={false}
                                    href="javascript:void(0)"
                                    onClick={(e) => {
                                      setIsNestedOpened(e);
                                    }}
                                  >
                                    Sub item 1
                                  </SidebarItem>
                                  <SidebarItem
                                    hasTooltip={false}
                                    isCollapsible={false}
                                    href="javascript:void(0)"
                                    onClick={(e) => {
                                      setIsNestedOpened(e);
                                    }}
                                  >
                                    Sub item 2
                                  </SidebarItem>
                                  <SidebarMenuItem
                                    icon="account_balance"
                                    id="submenu-4"
                                    isCollapsible={false}
                                    subItems={({ groupProps }) => (
                                      <div className={css({ width: '250px' })}>
                                        <SidebarGroup {...groupProps} aria-label={'sub group'}>
                                          <ReactFocusLock persistentFocus autoFocus>
                                            <SidebarItem
                                              hasTooltip={false}
                                              isCollapsible={false}
                                              href="javascript:void(0)"
                                              onClick={(e) => {
                                                setIsNestedOpened(e);
                                              }}
                                            >
                                              Sub item 1
                                            </SidebarItem>
                                            <SidebarItem
                                              hasTooltip={false}
                                              isCollapsible={false}
                                              href="javascript:void(0)"
                                              onClick={(e) => {
                                                setIsNestedOpened(e);
                                              }}
                                            >
                                              Sub item 2
                                            </SidebarItem>
                                          </ReactFocusLock>
                                        </SidebarGroup>
                                      </div>
                                    )}
                                  >
                                    Submenu 4
                                  </SidebarMenuItem>
                                </ReactFocusLock>
                              </SidebarGroup>
                            </div>
                          )}
                        >
                          Submenu 3
                        </SidebarMenuItem>
                        <SidebarMenuItem
                          icon="account_balance"
                          id="submenu-5"
                          isCollapsible={false}
                          subItems={({ groupProps }) => (
                            <div className={css({ width: '250px' })}>
                              <SidebarGroup {...groupProps} aria-label={'sub group'}>
                                <ReactFocusLock persistentFocus autoFocus>
                                  <SidebarItem
                                    hasTooltip={false}
                                    isCollapsible={false}
                                    href="javascript:void(0)"
                                    onClick={(e) => {
                                      setIsNestedOpened(e);
                                    }}
                                  >
                                    Sub item 1
                                  </SidebarItem>
                                  <SidebarItem
                                    hasTooltip={false}
                                    isCollapsible={false}
                                    href="javascript:void(0)"
                                    onClick={(e) => {
                                      setIsNestedOpened(e);
                                    }}
                                  >
                                    Sub item 2
                                  </SidebarItem>
                                </ReactFocusLock>
                              </SidebarGroup>
                            </div>
                          )}
                        >
                          Submenu 5
                        </SidebarMenuItem>
                      </ReactFocusLock>
                    </SidebarGroup>
                  </div>
                )}
              >
                Submenu 2
              </SidebarMenuItem>
            </ReactFocusLock>
          </SidebarGroup>
        </Sidebar>
      </div>
      <div className={'p-m ' + css({ display: 'flex', flex: '1' })}>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
          consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id
          est laborum.
        </p>
      </div>
    </div>
  );
};

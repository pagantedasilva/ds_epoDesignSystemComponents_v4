/* eslint-disable no-script-url */
import React from 'react';
import { render, fireEvent, screen } from "@testing-library/react";

import { Sidebar, SidebarItem, SidebarGroup, SidebarGroupProps } from "../";
import { wrappedWithTheme } from "../../../Utilities/test/test-utils";
import { Button } from "../../Button";

describe('Sidebar component', () => {
  test('is rendered', () => {
    const SidebarWithTheme = wrappedWithTheme(
        <div>
            <div>
                <Sidebar data-testid="epo-sidebar">
                    <SidebarGroup aria-label="Actions">
                        <SidebarItem icon="account_balance" href="javascript:void(0)">
                            Menu item
                        </SidebarItem>
                        <SidebarItem icon="account_balance" href="javascript:void(0)" isactive="true">
                            Medium menu item
                        </SidebarItem>
                        <SidebarItem icon="account_balance" href="javascript:void(0)">
                            This is a long menu item
                        </SidebarItem>
                        <SidebarItem icon="account_balance" href="javascript:void(0)">
                            This is a very very long menu item, This is a very very long menu item
                        </SidebarItem>
                    </SidebarGroup>
                </Sidebar>
            </div>
            <div className={'p-m '}>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
                    et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                    aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
                    cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                    culpa qui officia deserunt mollit anim id est laborum.
                </p>
            </div>
        </div>
    );

    render(<SidebarWithTheme />);

    expect(screen.getByText('Menu item')).toBeInTheDocument();
    expect(screen.getByText('Medium menu item')).toBeInTheDocument();
    expect(screen.getByText('This is a long menu item')).toBeInTheDocument();
    expect(screen.getByText('This is a very very long menu item, This is a very very long menu item')).toBeInTheDocument();
  });


})

import { StatefulPopover } from '../../Popover';
import React from 'react';
import { useUID } from 'react-uid';
import { Sidebar, SidebarItem, SidebarGroup, SideBarProps } from '..';
import { useStyletron } from '../../../Themes';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/Sidebar',
  component: Sidebar,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = ({
  widthExpanded = '300px',
  defaultIsCollapsed,
  onlyExpandOnClick,
  ...args
}: SideBarProps) => {
  const [css] = useStyletron();

  return (
    <div
      className={css({
        backgroundColor: 'var(--epods--color-bg-canvas)',
        height: '600px',
        display: 'flex',
        overflow: 'hidden',
      })}
    >
      <div
        className={css({
          backgroundColor: 'var(--epods--color-bg)',
          height: '100%',
          /* overflowX: 'hidden',
          overflowY: 'hidden', */
        })}
      >
        <Sidebar
          {...args}
          className="  "
          widthExpanded={widthExpanded}
          defaultIsCollapsed={defaultIsCollapsed}
          onlyExpandOnClick={onlyExpandOnClick}
          autoFocusExpandButton
          middleGroup={
            <SidebarGroup aria-label="Actions" className={`border-top border-bottom border-light`}>
              <SidebarItem icon="mode_edit" href="javascript:void(0)" hasTooltip>
                Middle menu item 1
              </SidebarItem>
              <SidebarItem icon="mode_edit" href="javascript:void(0)">
                Middle menu item 2
              </SidebarItem>
            </SidebarGroup>
          }
          bottomGroup={
            <SidebarGroup aria-label="Actions" className={`border-top border-light`}>
              <SidebarItem icon="mode_edit" href="javascript:void(0)" hasTooltip>
                Menu item
              </SidebarItem>
              <SidebarItem icon="mode_edit" href="javascript:void(0)">
                Medium menu item
              </SidebarItem>
              <SidebarItem icon="mode_edit" href="javascript:void(0)">
                This is a long menu item
              </SidebarItem>
              <SidebarItem icon="mode_edit" href="javascript:void(0)">
                This is a very very long menu item, This is a very very long menu item
              </SidebarItem>
            </SidebarGroup>
          }
        >
          <SidebarGroup aria-label="Primary" className={`border-bottom border-light`}>
            <SidebarItem icon="mode_edit" href="javascript:void(0)">
              Menu item
            </SidebarItem>
            <SidebarItem icon="mode_edit" href="javascript:void(0)" isactive="true">
              Medium menu item
            </SidebarItem>
            <SidebarItem icon="mode_edit" href="javascript:void(0)">
              This is a long menu item
            </SidebarItem>
            <SidebarItem icon="mode_edit" href="javascript:void(0)">
              This is a very very long menu item, This is a very very long menu item
            </SidebarItem>
          </SidebarGroup>
        </Sidebar>
      </div>
      <div className={css({ display: 'flex', flex: '1' }) + ' border border-light border-left-0 '}>
        <div className={`p-m m-m bg border border-light rounded`}>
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

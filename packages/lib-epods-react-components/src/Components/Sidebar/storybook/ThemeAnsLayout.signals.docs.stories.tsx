//import { DocAvatar as Avatar } from './AvatarDoc';
import React, { useId } from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Sidebar, SidebarGroup, SidebarGroupProps, SidebarItem, SideBarProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs';
import { focusRing } from '../../../Themes/base/focusRing';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
import { StatefulPopover } from '../../Popover';
export default {
  title: 'Navigation/Sidebar/Theme and layout/Signal Options',
  component: Sidebar,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

export const SignalOptions = () => {
  const [css] = useStyletron();

  type SidebarMenuItemProps = {
    id: string;
    isCollapsible: boolean;
    subItems(props: { groupProps: React.ComponentProps<'nav'> }): React.ReactElement<SidebarGroupProps>;
  } & React.ComponentProps<typeof SidebarItem>;

  function SidebarMenuItem(props: SidebarMenuItemProps) {
    const menuId = useId();
    const [isOpened, setIsOpened] = React.useState(false);

    return (
      <StatefulPopover
        inverted
        ignoreBoundary
        autoFocus={true}
        focusLock={true}
        content={() =>
          props.subItems({
            groupProps: {
              id: menuId,
            },
          })
        }
        placement="rightTop"
        accessibilityType={'none'}
        triggerType={'click'}
        onOpen={() => setIsOpened(true)}
        onClose={() => setIsOpened(false)}
      >
        {/* for some reason, we do need a div in here,
					otherwise, baseweb doesn't correctly position
					the layer */}

        <div>
          <SidebarItem
            as="button"
            {...props}
            hasSubitems
            aria-expanded={isOpened}
            aria-controls={menuId}
            icon={props.icon}
            isCollapsible={props.isCollapsible}
            className="test-classname"
          >
            {props.children}
          </SidebarItem>
        </div>
      </StatefulPopover>
    );
  }

  return (
    <div className={'bg-light d-flex ' + css({ height: '600px', overflow: 'hidden' })}>
      <div
        className={css({
          backgroundColor: 'var(--epods--color-bg)',
          height: '100%',
        })}
      >
        <Sidebar>
          <SidebarGroup aria-label="Primary">
            <SidebarItem icon="mode_edit" color="error">
              Error
            </SidebarItem>
            <SidebarItem icon="mode_edit" as="button" color="warning">
              Warning
            </SidebarItem>
            <SidebarItem icon="mode_edit" as="button" color="success">
              Success
            </SidebarItem>
            <SidebarItem icon="mode_edit" as="button" color="info">
              Info
            </SidebarItem>
            <SidebarMenuItem
              icon="menu"
              hasTooltip={true}
              id="sidebar-item-1-item-trigger"
              isCollapsible={true}
              subItems={({ groupProps }) => (
                <div className={css({ width: '250px' })}>
                  <SidebarGroup {...groupProps} aria-label={'sub group'}>
                    <SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)" color="error">
                      Sub item 1
                    </SidebarItem>
                    <SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)" color="warning">
                      Sub item 2
                    </SidebarItem>
                    <SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)" color="success">
                      Sub item 3
                    </SidebarItem>
                    <SidebarItem hasTooltip={false} isCollapsible={false} href="javascript:void(0)" color="info">
                      Sub item 4
                    </SidebarItem>
                  </SidebarGroup>
                </div>
              )}
            >
              Menu
            </SidebarMenuItem>
          </SidebarGroup>
        </Sidebar>
      </div>
      <div className={'p-m d-flex flex-grow-1'}>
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

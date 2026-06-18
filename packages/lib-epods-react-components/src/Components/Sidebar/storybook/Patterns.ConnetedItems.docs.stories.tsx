import { Primary } from '@storybook/addon-docs';
import React from 'react';
import { SideBarProps, Sidebar, SidebarGroup, SidebarItem, SidebarMultiItem } from '../';
import { useStyletron } from '../../../Themes';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Button } from '../../Button';
import { StatefulPopover } from '../../Popover';
import { SidebarMenuItemProps } from '../types';
import { useId } from '@radix-ui/react-id';

export default {
  title: 'Navigation/Sidebar/Patterns/Connected Items',
  component: Sidebar,
  argTypes: {
    widthExpanded: { table: { category: 'Theme and layout' }, defaultValue: '300px' },
    defaultIsCollapsed: { table: { category: 'Theme and layout' }, defaultValue: false },
    collapseButtonPlacement: {
      table: { category: 'Theme and layout' },
      options: ['top', 'bottom'],
      defaultValue: 'top',
    },
    fit: { table: { disable: true } },
    items: { table: { disable: true } },
    bottomGroup: { table: { disable: true } },
    onIsCollapsedChange: { table: { disable: true } },
    hideCollapseButton: { table: { category: 'Theme and layout' }, defaultValue: false },
    asOverlay: { table: { category: 'Theme and layout' }, defaultValue: false },
    fixable: { table: { category: 'Theme and layout' }, control: { type: 'boolean' }, defaultValue: false },
    resizable: { table: { category: 'Theme and layout' }, control: { type: 'boolean' }, defaultValue: false },
    size: {
      table: { category: 'Theme and layout' },
      control: {
        type: 'select',
        options: ['mini', 'compact', 'default', 'large'],
      },
      default: 'default',
    },
    // -----------------------------------
    /* id: { table: { disable: true } },
		key: { table: { disable: true } },
		ref: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
		name: { table: { disable: true } },
		tabIndex: { table: { disable: true } },
		'input-props': { table: { disable: true } }, */
  },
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

export const ConnectedItems = ({ widthExpanded = '300px', defaultIsCollapsed = true, ...args }: SideBarProps) => {
  const [selected, setSelected] = React.useState(3);
  const [css] = useStyletron();

  // TODO: replace with common SidebarMenuItem component
  function SidebarMenuItem(props: SidebarMenuItemProps) {
    const menuId = useId();

    return (
      <StatefulPopover
        inverted
        ignoreBoundary
        autoFocus
        focusLock
        renderAll
        content={() =>
          typeof props.subItems === 'function'
            ? props.subItems({
                groupProps: {
                  id: menuId,
                },
              })
            : props.subItems
        }
        placement="rightTop"
        accessibilityType={'none'}
        triggerType={'hover'}
      >
        {/* for some reason, we do need a div in here,
					otherwise, baseweb doesn't correctly position
					the layer */}

        <div>
          <SidebarItem
            as="button"
            {...props}
            onClick={props.onClick}
            aria-controls={menuId}
            icon={props.icon}
            hasSubitems
          >
            {props.children}
          </SidebarItem>
        </div>
      </StatefulPopover>
    );
  }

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
          postion: 'relative',
          zIndex: '2',
        })}
      >
        <Sidebar
          /* {...args} */ asOverlay
          expandAsOverlay
          className="  "
          widthExpanded={widthExpanded}
          defaultIsCollapsed={true}
        >
          <SidebarGroup aria-label="Primary" className={`border-top border-light`}>
            <SidebarItem icon="mode_edit" as="button" onClick={() => setSelected(1)} isActive={selected == 1}>
              Item 1
            </SidebarItem>
            <SidebarItem icon="mode_edit" as="button" onClick={() => setSelected(2)} isActive={selected == 2}>
              Item 2
            </SidebarItem>
            <SidebarMultiItem
              active={selected == 4 || selected == 3 || selected == 51 || selected == 52 || selected == 53}
            >
              <SidebarItem icon="mode_edit" as="button" onClick={() => setSelected(3)} isActive={selected == 3}>
                Item 3
              </SidebarItem>
              <SidebarItem icon="mode_edit" as="button" onClick={() => setSelected(4)} isActive={selected == 4}>
                Item 4
              </SidebarItem>
              <SidebarMenuItem
                icon="list"
                hasTooltip={true}
                id="sidebar-item-1-item-trigger"
                isActive={selected == 5 || selected == 51 || selected == 52 || selected == 53}
                onClick={() => setSelected(5)}
                subItems={({ groupProps }) => (
                  <div className={css({ width: '250px' })}>
                    <SidebarGroup {...groupProps} aria-label={'sub group'}>
                      <SidebarItem
                        hasTooltip={false}
                        isCollapsible={false}
                        as="button"
                        onClick={() => setSelected(51)}
                        isActive={selected == 51}
                      >
                        Item 5.1
                      </SidebarItem>
                      <SidebarItem
                        hasTooltip={false}
                        isCollapsible={false}
                        as="button"
                        onClick={() => setSelected(52)}
                        isActive={selected == 52}
                      >
                        Item 5.2
                      </SidebarItem>
                      <SidebarItem
                        hasTooltip={false}
                        isCollapsible={false}
                        as="button"
                        onClick={() => setSelected(53)}
                        isActive={selected == 53}
                      >
                        Item 5.3
                      </SidebarItem>
                    </SidebarGroup>
                  </div>
                )}
                isCollapsible={false}
              >
                <div className="d-flex justify-content-between">
                  <div>Item 5</div>
                </div>
              </SidebarMenuItem>
            </SidebarMultiItem>
            <SidebarItem icon="mode_edit" as="button" onClick={() => setSelected(6)} isActive={selected == 6}>
              Item 6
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
          <Button className="mb-s" theme="secondary" onClick={() => setSelected(1)}>
            Set 1
          </Button>
          <br />
          <Button className="mb-s" theme="secondary" onClick={() => setSelected(2)}>
            Set 2
          </Button>
          <br />
          <Button className="mb-s" theme="secondary" onClick={() => setSelected(3)}>
            Set 3
          </Button>
          <br />
          <Button className="mb-s" theme="secondary" onClick={() => setSelected(4)}>
            Set 4
          </Button>
          <br />
          <Button className="mb-s ml-m" theme="secondary" onClick={() => setSelected(51)}>
            Set 5.1
          </Button>
          <br />
          <Button className="mb-s ml-m" theme="secondary" onClick={() => setSelected(52)}>
            Set 5.2
          </Button>
          <br />
          <Button className="mb-s ml-m" theme="secondary" onClick={() => setSelected(53)}>
            Set 5.3
          </Button>
          <br />
          <Button className="mb-s" theme="secondary" onClick={() => setSelected(6)}>
            Set 6
          </Button>
          <br />
        </div>
      </div>
    </div>
  );
};

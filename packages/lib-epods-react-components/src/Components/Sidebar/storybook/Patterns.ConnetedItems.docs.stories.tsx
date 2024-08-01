import { Primary } from '@storybook/addon-docs';
import React, { useId } from 'react';
import { SideBarProps, Sidebar, SidebarGroup, SidebarGroupProps, SidebarItem, SidebarMultiItem } from '../';
import { ReactFocusLock, useStyletron } from '../../../Themes';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Button } from '../../Button';
import { StatefulPopover } from '../../Popover';
import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/Sidebar/Patterns/Connected Items',
  component: Sidebar,
  argTypes: {
    ...argTypes,
    widthExpanded: {
      table: {
        category: 'Theme and layout',
        type: {
          summary: 'string',
        },
      },
      control: { type: 'text' },
      defaultValue: '300px',
    },
    defaultIsCollapsed: {
      table: {
        category: 'Theme and layout',
        type: {
          summary: 'boolean',
        },
      },
      control: { type: 'boolean' },
      defaultValue: false,
    },
    collapseButtonPlacement: {
      table: {
        category: 'Theme and layout',
        type: {
          summary: ['top', 'bottom'],
        },
      },
      control: { type: 'select' },
      description: 'Defines the placement of the collapse/expand button on the sidebar',
      options: ['top', 'bottom'],
      defaultValue: 'top',
    },
    fit: { table: { disable: true } },
    items: { table: { disable: true } },
    bottomGroup: { table: { disable: true } },
    onIsCollapsedChange: { table: { disable: true } },
    hideCollapseButton: {
      table: {
        category: 'Theme and layout',
        type: {
          summary: 'boolean',
        },
      },
      control: { type: 'boolean' },
      description: 'Hides the collapse/expand button from the component',
      defaultValue: false,
    },
    asOverlay: {
      description: 'Shows the sidebar as an overlay',
      table: {
        category: 'Theme and layout',
        type: {
          summary: 'boolean',
        },
      },
      control: { type: 'boolean' },
      defaultValue: false,
    },
    fixable: {
      table: {
        category: 'Theme and layout',
        type: {
          summary: 'boolean',
        },
      },
      control: { type: 'boolean' },
      defaultValue: false,
    },
    resizable: {
      table: {
        category: 'Theme and layout',
        type: {
          summary: 'boolean',
        },
      },
      control: { type: 'boolean' },
      defaultValue: false,
    },
    size: {
      table: {
        category: 'Theme and layout',
        type: {
          summary: ['mini', 'compact', 'default', 'large'],
        },
      },
      control: {
        type: 'select',
        options: ['mini', 'compact', 'default', 'large'],
      },
      default: 'default',
    },
  },
  parameters: {
    docs: {
      /* source: {
				type: 'code',
				code: ``,
			}, */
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

  type SidebarMenuItemProps = {
    id: string;
    subItems(props: { groupProps: React.ComponentProps<'nav'> }): React.ReactElement<SidebarGroupProps>;
  } & React.ComponentProps<typeof SidebarItem>;

  // TODO: replace with common SidebarMenuItem component
  function SidebarMenuItem(props: SidebarMenuItemProps) {
    const menuId = useId();

    return (
      <StatefulPopover
        inverted
        ignoreBoundary
        autoFocus={false}
        focusLock
        renderAll
        content={() =>
          props.subItems({
            groupProps: {
              id: menuId,
            },
          })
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
            <ReactFocusLock>
              <SidebarItem
                icon="mode_edit"
                as="button"
                onClick={() => setSelected(1)}
                isactive={(selected == 1).toString()}
              >
                Item 1
              </SidebarItem>
              <SidebarItem
                icon="mode_edit"
                as="button"
                onClick={() => setSelected(2)}
                isactive={(selected == 2).toString()}
              >
                Item 2
              </SidebarItem>
              <SidebarMultiItem
                active={selected == 4 || selected == 3 || selected == 51 || selected == 52 || selected == 53}
              >
                <SidebarItem
                  icon="mode_edit"
                  as="button"
                  onClick={() => setSelected(3)}
                  isactive={(selected == 3).toString()}
                >
                  Item 3
                </SidebarItem>
                <SidebarItem
                  icon="mode_edit"
                  as="button"
                  onClick={() => setSelected(4)}
                  isactive={(selected == 4).toString()}
                >
                  Item 4
                </SidebarItem>
                <SidebarMenuItem
                  icon="list"
                  hasTooltip={false}
                  id="sidebar-item-1-item-trigger"
                  isactive={(selected == 5 || selected == 51 || selected == 52 || selected == 53).toString()}
                  onClick={() => setSelected(5)}
                  subItems={({ groupProps }) => (
                    <div className={css({ width: '250px' })}>
                      <SidebarGroup {...groupProps} aria-label={'sub group'}>
                        <ReactFocusLock returnFocus>
                          <SidebarItem
                            hasTooltip={false}
                            isCollapsible={false}
                            as="button"
                            onClick={() => setSelected(51)}
                            isactive={(selected == 51).toString()}
                          >
                            Item 5.1
                          </SidebarItem>
                          <SidebarItem
                            hasTooltip={false}
                            isCollapsible={false}
                            as="button"
                            onClick={() => setSelected(52)}
                            isactive={(selected == 52).toString()}
                          >
                            Item 5.2
                          </SidebarItem>
                          <SidebarItem
                            hasTooltip={false}
                            isCollapsible={false}
                            as="button"
                            onClick={() => setSelected(53)}
                            isactive={(selected == 53).toString()}
                          >
                            Item 5.3
                          </SidebarItem>
                        </ReactFocusLock>
                      </SidebarGroup>
                    </div>
                  )}
                >
                  <div className="d-flex justify-content-between">
                    <div>Item 5</div>
                  </div>
                </SidebarMenuItem>
              </SidebarMultiItem>
              <SidebarItem
                icon="mode_edit"
                as="button"
                onClick={() => setSelected(6)}
                isactive={(selected == 6).toString()}
              >
                Item 6
              </SidebarItem>
            </ReactFocusLock>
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

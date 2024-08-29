//import { DocAvatar as Avatar } from './AvatarDoc';
import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Sidebar, SidebarGroup, SidebarItem, SideBarProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { focusRing } from '../../../Themes/base/focusRing';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
export default {
  title: 'Navigation/Sidebar/Theme and layout/Sizing',
  component: Sidebar,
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
        code: `export const Sizing = () => {
	const [css] = useStyletron();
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
					height: '100%'
				})}
			>
				<Sidebar
					size="compact"
					widthExpanded="200px"
					bottomGroup={
						<SidebarGroup aria-label="Actions">
							<SidebarItem icon="account_balance" href="javascript:void(0)">
								Menu item
							</SidebarItem>
							<SidebarItem icon="account_balance" href="javascript:void(0)">
								Medium menu item
							</SidebarItem>
							<SidebarItem icon="account_balance" href="javascript:void(0)">
								This is a long menu item
							</SidebarItem>
						</SidebarGroup>
					}
				>
					<SidebarGroup aria-label="Primary">
						<SidebarItem icon="account_balance" href="javascript:void(0)">
							Menu item
						</SidebarItem>
						<SidebarItem icon="account_balance" href="javascript:void(0)" isactive="true">
							Menu item
						</SidebarItem>
					</SidebarGroup>
				</Sidebar>
			</div>
			<div className={'p-m d-flex flex-grow-1'}>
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
};`,
      },
    },
  },
};

export const Sizing = () => {
  const [css] = useStyletron();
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
        <Sidebar
          size="compact"
          widthExpanded="200px"
          bottomGroup={
            <SidebarGroup aria-label="Actions">
              <SidebarItem icon="account_balance" href="javascript:void(0)">
                Menu item
              </SidebarItem>
              <SidebarItem icon="account_balance" href="javascript:void(0)">
                Medium menu item
              </SidebarItem>
              <SidebarItem icon="account_balance" href="javascript:void(0)">
                This is a long menu item
              </SidebarItem>
            </SidebarGroup>
          }
        >
          <SidebarGroup aria-label="Primary">
            <SidebarItem icon="account_balance" href="javascript:void(0)">
              Menu item
            </SidebarItem>
            <SidebarItem icon="account_balance" href="javascript:void(0)" isactive="true">
              Menu item
            </SidebarItem>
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

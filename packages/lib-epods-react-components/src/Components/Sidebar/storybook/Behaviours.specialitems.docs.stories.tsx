//import { DocAvatar as Avatar } from './AvatarDoc';
import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Sidebar, SidebarGroup, SidebarItem, SideBarProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs';
import { focusRing } from '../../../Themes/base/focusRing';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
export default {
  title: 'Navigation/Sidebar/Behaviours/Special Options',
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
        code: `export const SpecialOptions = () => {
	const [css] = useStyletron();

	function FakeLink({ to, ...rest }: { to: string } & React.ComponentProps<'span'>) {
		return <span data-to={to} {...rest} />;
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
						<SidebarItem icon="mode_edit" as="button">
							Button item
						</SidebarItem>
						<SidebarItem icon="mode_edit" as={FakeLink} to="#">
							Router link item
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

export const SpecialOptions = () => {
  const [css] = useStyletron();

  function FakeLink({ to, ...rest }: { to: string } & React.ComponentProps<'span'>) {
    return <span data-to={to} tabIndex={0} {...rest} />;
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
            <SidebarItem icon="mode_edit" as="button">
              Button item
            </SidebarItem>
            <SidebarItem icon="mode_edit" as={FakeLink} to="#">
              Router link item
            </SidebarItem>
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

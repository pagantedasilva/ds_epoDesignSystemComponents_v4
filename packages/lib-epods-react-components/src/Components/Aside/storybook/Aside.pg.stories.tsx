import { StatefulPopover } from '../../Popover';
import React from 'react';
import { useUID } from 'react-uid';
import { Sidebar, SideBarProps } from '..';
import { Button } from '../../Button';
import { Header } from '../../Header-next';
import { Example } from '../../Data-table/storybook/DataTable.columns.resizedetector.drupal.stories'
import { useStyletron } from '../../../Themes';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Navigation/Aside',
	component: Sidebar,
	argTypes: {
		defaultIsCollapsed: { table: { category: 'Theme and layout' }, defaultValue: true },
		fit: { table: { disable: true } },
		items: { table: { disable: true } },
		bottomGroup: { table: { disable: true } },
		onIsCollapsedChange: { table: { disable: true } },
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
			/* source: {
				type: 'code',
				code: ``,
			}, */
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
				</div>
			),
		},
	},
};

export const PlaygroundLite = ({ defaultIsCollapsed = false, ...args }: SideBarProps) => {
	const [css] = useStyletron();
	const [isCollapsed, setIsCollapsed] = React.useState(defaultIsCollapsed);

	return (
		<>
			<Header
				leftLayout={<Button theme={"toggle"}
					isSelected={!isCollapsed}
					onClick={() => { setIsCollapsed(!isCollapsed) }}>
					Show TOC
				</Button>}>
			</Header>
			<div className={css({ backgroundColor: 'var(--epods--color-bg-canvas)', height: '600px', display: 'flex', overflow: 'hidden' })}>
				<div
					className={css({
						backgroundColor: 'var(--epods--color-bg)',
						height: '100%',
					})}
				>
					<Sidebar
						{...args}
						className="  "
						defaultIsCollapsed={isCollapsed}
						onChange={({ isCollapsed }: any) => setIsCollapsed(isCollapsed)}
					>
						<Example />
					</Sidebar>
				</div>
				<div className={css({ display: 'flex', flex: '1' }) + ' border border-light border-left-0 '}>
					<div className={`p-m m-m bg border border-light rounded`}>
						<p>
							Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
							et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
							aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
							cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
							culpa qui officia deserunt mollit anim id est laborum.
						</p>
					</div>
				</div>
			</div>
		</>
	);
};
export const Testin = ({ defaultIsCollapsed = false, ...args }: SideBarProps) => {
	const [css] = useStyletron();
	const [isCollapsed, setIsCollapsed] = React.useState(defaultIsCollapsed);

	return (
		<>
            <Header
                leftLayout={
                <Button theme={"toggle"}
                    isSelected={!isCollapsed}
                    onClick={() => { setIsCollapsed(!isCollapsed) }}>
                    Show TOC
                </Button>}>
            </Header>
            <div className={css({ backgroundColor: 'var(--epods--color-bg-canvas)', height: '600px', display: 'flex', overflow: 'hidden' })}>
                <div className={css({
                        backgroundColor: 'var(--epods--color-bg)',
                        height: '100%',
                    })}
                >
                    <Sidebar data-testId="aside-test"
                        //props
                        defaultIsCollapsed={isCollapsed}
                        onChange={({ isCollapsed }: any) => setIsCollapsed(isCollapsed)}
                    >
                        <Example />
                    </Sidebar>
                </div>
                <div className={css({ display: 'flex', flex: '1' }) + ' border border-light border-left-0 '}>
                    <div className={`p-m m-m bg border border-light rounded`}>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
                            et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                            aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
                            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                            culpa qui officia deserunt mollit anim id est laborum.
                        </p>
                    </div>
                </div>
            </div>
        </>
	);
};

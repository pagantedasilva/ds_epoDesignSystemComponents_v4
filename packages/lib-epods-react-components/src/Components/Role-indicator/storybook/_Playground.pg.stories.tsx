import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { RoleIndicator, RoleIndicatorProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { argTypes } from './config/argTypes'
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig'
import { Button } from '../../Button';
import { css } from '@storybook/theming';
import { useStyletron } from 'styletron-react';
import { Container } from '../../../Lib/Container';

export default {
	title: 'EPO/RoleIndicator',
	component: RoleIndicator,
	argTypes: argTypes,
	args: {
		story: "prod"
	},
	parameters: {
		docs: {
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

export const PlaygroundLite = ({ name, ...args }: any) => {
	const [signal, setSignal] = React.useState(false);
	const [onlyAvatar, setonlyAvatar] = React.useState(name);
	const [css] = useStyletron()
	return (
		<>
			<Container
				skipOnMount={true}
				refreshRate={args.refreshInterval}
				onChange={(data: any, width: any) => {
					if (width < 160) {
						setonlyAvatar(undefined)
						setonlyAvatar(true)
					} else if (width < 500) {
						setonlyAvatar(false)
						setSignal(width)
					} else {
						setonlyAvatar(false)
					}
					//setResizeSignal(data)
				}}
				className="m-s mb-l p-m d-flex align-items-center resizable-x border border-info border-dashed rounded overflow-hidden">
				<RoleIndicator {...args} name={name} onlyAvatar={onlyAvatar} truncateOnSignal={signal} className={css({ minWidth: onlyAvatar ? '38px' : '60px', maxWidth: '180px', height: '30px' }) + " pr-s2 "} ></RoleIndicator>
				<RoleIndicator {...args} name={name} onlyAvatar={onlyAvatar} truncateOnSignal={signal} className={css({ minWidth: onlyAvatar ? '38px' : '60px', maxWidth: '180px', height: '30px' }) + " pr-s2 "} ></RoleIndicator>
				<RoleIndicator {...args} name={name} onlyAvatar={onlyAvatar} truncateOnSignal={signal} className={css({ minWidth: onlyAvatar ? '38px' : '60px', maxWidth: '180px', height: '30px' }) + " pr-s2 "} ></RoleIndicator >
			</Container>
			<Button className="ml-s" theme="secondary" onClick={(e) => { setSignal(e) }} >Send signal</Button>
		</>
	);
};
export const TESTIN = ({ name, ...args }: any) => {
	return (
		<RoleIndicator
				id="epo-role"
				data-testId="role-default"
				name='Jane Doe'
				code="JD"
				onlyAvatar={false} >
			</RoleIndicator>
	);
};

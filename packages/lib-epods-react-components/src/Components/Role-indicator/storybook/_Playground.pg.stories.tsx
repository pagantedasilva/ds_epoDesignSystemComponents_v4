import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import React from 'react';
import { useStyletron } from 'styletron-react';
import { RoleIndicator, RoleIndicatorProps } from '..';
import { Container } from '../../../Lib/Container';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Button } from '../../Button';
import { argTypes } from './config/argTypes';

export default {
	title: 'EPO/RoleIndicator',
	component: RoleIndicator,
	argTypes: argTypes,
	args: {
		story: "prod"
	},
	parameters: {
		epo: 'drupal-playground',
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
				</div>
			),
			source: {
				type: 'code',
				code: `<>
				<Container
				  className="m-s mb-l p-m d-flex align-items-center resizable-x border border-info border-dashed rounded overflow-hidden"
				  onChange={() => {}}
				  refreshRate={2000}
				  skipOnMount
				>
				  <RoleIndicator
					clampHeight={40}
					clampLine={1}
					className="epo-gsb-di epo-gsb-dj epo-gsb-dk pr-s2 "
					code="Exa"
					minLength={3}
					name="Really long username"
					refreshInterval={2000}
					size="mini"
					story="prod"
					tooltipDelay={1000}
					tooltipText=""
					truncateOnSignal
				  />
				  <RoleIndicator
					clampHeight={40}
					clampLine={1}
					className="epo-gsb-di epo-gsb-dj epo-gsb-dk pr-s2 "
					code="Exa"
					minLength={3}
					name="Really long username"
					refreshInterval={2000}
					size="mini"
					story="prod"
					tooltipDelay={1000}
					tooltipText=""
				  />
				  <RoleIndicator
					clampHeight={40}
					clampLine={1}
					className="epo-gsb-di epo-gsb-dj epo-gsb-dk pr-s2 "
					code="Exa"
					minLength={3}
					name="Really long username"
					refreshInterval={2000}
					size="mini"
					story="prod"
					tooltipDelay={1000}
					tooltipText=""
				  />
				</Container>
				<Button
				  className="ml-s"
				  onClick={function noRefCheck() {}}
				  theme="secondary"
				>
				  Send signal
				</Button>
			  </>`,
			},
		},
	},
};

export const PlaygroundLite = ({ ...args }: RoleIndicatorProps) => {
	const [signal, setSignal] = React.useState(false);
	const [onlyAvatar, setonlyAvatar] = React.useState(args.name);
	const [css] = useStyletron()
	return (
		<>
			<Container
				skipOnMount={true}
				refreshRate={args.refreshInterval}
				className="m-s mb-l p-m d-flex align-items-center resizable-x border border-info border-dashed rounded overflow-hidden">

				<RoleIndicator {...args} className={css({ minWidth: onlyAvatar ? '38px' : '60px', maxWidth: '180px', height: '30px' }) + " pr-s2 "} ></RoleIndicator>
				<RoleIndicator {...args} truncateOnSignal={signal} className={css({ minWidth: onlyAvatar ? '38px' : '60px', maxWidth: '180px', height: '30px' }) + " pr-s2 "} ></RoleIndicator>
				<RoleIndicator {...args} truncateOnSignal={signal} className={css({ minWidth: onlyAvatar ? '38px' : '60px', maxWidth: '180px', height: '30px' }) + " pr-s2 "} ></RoleIndicator >
			</Container>
			<Button className="ml-s" theme="secondary" onClick={(e) => { setSignal(e) }} >Send signal</Button>
		</>
	);
};




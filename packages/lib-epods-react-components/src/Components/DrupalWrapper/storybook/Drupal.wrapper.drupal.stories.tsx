import Fuse from 'fuse.js';
import React, { useState } from 'react';
import Highlighter from 'react-highlight-words';

import { Primary } from '@storybook/addon-docs/blocks';
import { useStyletron } from '../../../Themes';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Badge } from '../../Badge';
import { Button } from '../../Button';
import { Checkbox } from '../../Checkbox';
import { Dialog, DialogFooter } from '../../Dialog';
import { Input } from '../../Input';
import { Link } from '../../Link';
import { Sidebar, SidebarGroup, SidebarItem } from '../../Sidebar';
import { css } from '@storybook/theming';
import { ButtonGroup } from '../../Button-group';
import { MIcon } from '../../Icon';
import { Breadcrumbs } from '../../Breadcrumbs';

export default {
	title: 'Seed/DrupalWrapper',
	component: Dialog,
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
			},
		},
	},
};

const DrupalHeader = () => {
	const [css] = useStyletron();

	return (<header className={"align-items-center d-flex " + css({
		borderBottom: '4px solid var(--epods--color-text-button-secondary-active)',
		height: '79px',
		backgroundColor: '#F6F7F8'
	})}>
		<img src="https://designsystem.internal.epo.org/themes/custom/epo_intranet/logo.svg" className={"ml-s2 " + css({ height: '56px' })} />
		<h1 className="h4 d-inline-block mr-l text-semibold ml-m2 my-0">DESIGN SYSTEM</h1>
		<ButtonGroup className="d-inline-block" theme="toggle" selected={1}>
			<Button className="text-regular">Corporate</Button>
			<Button className="text-regular">Neutral</Button>
		</ButtonGroup>
	</header>)
}

const DrupalNavButton = ({ icon, label, isSelected = false }) => {
	const [css] = useStyletron();

	return (
		<Button isSelected={isSelected} theme="minimal"
			className="w-100 d-block force-square-width-based text-center"
			overrides={{
				BaseButton: {
					style: {
						borderRadius: '0',
						background: isSelected ? 'var(--epods--color-text-button-secondary-active)' : 'var(--epods--color-bg)',
						color: isSelected ? 'var(--epods--color-text-inverted)' : 'var(--epods--color-text-button-secondary-active)',
						':hover': {
							background: 'var(--epods--color-text-button-secondary-active)',
							color: 'var(--epods--color-text-inverted)',
						}
					}
				}
			}}>
			<div>
				<MIcon icon={icon} size='medium' />
				<div className={css({ fontSize: '9px', lineHeight: '1.2em' })}>
					{label}
				</div>
			</div>
		</Button>)
}

const DrupalAside = () => {
	const [css] = useStyletron();

	return (<aside className={"bg h-100 " + css({
		width: '76px'
	})}>
		<div className={"c6 text-center text-inverted " + css({
			backgroundColor: 'var(--epods--color-text-button-secondary-active)',
			fontSize: '13px'
		})}>Neutral</div>
		<DrupalNavButton icon="home" label="Home" />
		<DrupalNavButton icon="components_patterns" label="Components & patterns" />
		<DrupalNavButton icon="foundations" label="Guidelines" />
		<DrupalNavButton icon="accessibility" label="Ergonomics" />
		<DrupalNavButton icon="resources_support" label="Resources & support" />
		<DrupalNavButton icon="info" label="About" isSelected />
	</aside>)
}


export const Example = () => {
	const [css] = useStyletron();

	return (
		<div id="drupal-wrapper" className="bg text-primary d-flex flex-column overflow-hidden vh-100">
			<style>
				{`body {
					padding: 0 !important
				}`}
			</style>
			<DrupalHeader />
			<div className="d-flex flex-grow-1">
				<DrupalAside />
				<main className={"flex-grow-1 px-l py-m " + css({
					backgroundColor: '#F6F7F8'
				})}>
					<Breadcrumbs items={[
						{ home: true, href: 'javascript:void(0)' },
						{ label: 'Current wrapped page' }]} />
					<h2 className="display1 mt-s">Current wrapped page</h2>
				</main>
			</div>
		</div>
	);
};

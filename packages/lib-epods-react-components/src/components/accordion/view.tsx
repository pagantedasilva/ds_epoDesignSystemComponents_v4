import React from 'react';
import { ThemeProvider } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme } from '../../themes/epo/index';
import { Icon } from '../icon/index';
import { Accordion as AccordionBW, Panel as PanelBW, StatefulPanel } from 'baseui/accordion';
import { IAccordion } from './typesAccordion';
import { withPermissionsProps } from '../../hoc';

type EpoAType = IAccordion & withPermissionsProps;

export const EpoAccordion = (props: EpoAType) => {
	// This is because of convertion to web components
	const childs: any[] = [];
	const subChildren = props.engine ? props.children.props.children : props.children;
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const { allowed, displayMode, denied, ...rest } = props;
	const toggleIconOverrides = {
		component: () => {
			return (
				<div style={{ position: 'absolute', left: '12px' }}>
					<Icon icon={props.expanded ? 'keyboard_arrow_right' : 'keyboard_arrow_down'} for="button" />
				</div>
			);
		},
	};
	subChildren.forEach((element: any, index: any) => {
		if (element.type === 'div') {
			let item;
			if (props.multiple) {
				item = (
					<StatefulPanel
						key={index}
						title={element.props.title}
						overrides={{
							PanelContainer: { style: { marginLeft: '0' } },
							Header: {
								style: {
									justifyContent: 'start',
									paddingLeft: '40px',
									position: 'relative',
									fontSize: 'var(--epods--font-size-h4)',
								},
							},
							ToggleIcon: toggleIconOverrides,
							Content: {
								style: {
									fontFamily: 'var(--epods--font-secondary)',
									fontSize: 'var(--epods--font-size-p)',
								},
							},
						}}
					>
						{element}
					</StatefulPanel>
				);
			} else {
				item = (
					<PanelBW
						key={index}
						title={element.props.title}
						overrides={{
							PanelContainer: { style: { marginLeft: '0' } },
							Header: {
								style: {
									justifyContent: 'start',
									paddingLeft: '40px',
									position: 'relative',
									fontSize: 'var(--epods--font-size-h4)',
								},
							},
							ToggleIcon: toggleIconOverrides,
							Content: {
								style: {
									fontFamily: 'var(--epods--font-secondary)',
									fontSize: 'var(--epods--font-size-p)',
								},
							},
						}}
					>
						{element}
					</PanelBW>
				);
			}
			childs.push(item);
		}
	});

	const AccordionComponent = () => {
		return (
			<ThemeProvider theme={Theme}>
				{props.multiple && <ul style={{ margin: '0', padding: '0' }}>{childs}</ul>}
				{!props.multiple && <AccordionBW>{childs}</AccordionBW>}
			</ThemeProvider>
		);
	};

	return (
		<>
			{props.engine ? (
				props.displayMode === 1 && allowed === false ? null : (
					<StyletronProvider value={props.engine}>
						<AccordionComponent />
					</StyletronProvider>
				)
			) : props.displayMode === 1 && allowed === false ? null : (
				<AccordionComponent />
			)}
		</>
	);
};

export const Accordion = EpoAccordion;

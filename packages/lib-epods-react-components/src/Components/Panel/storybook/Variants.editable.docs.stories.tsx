import React from 'react';
import { Input } from '../../Input';
import { Panel } from '..';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';

export default {
	title: 'Information/Panel/Variants/Editable Header',
	component: Panel,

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
				code: `export const EditableHeader = () => {
					const [status, setStatus] = React.useState(false);
					const [panelTitle, setPanelTitle] = React.useState("Header title");
					const handleClick = (e: Event & KeyboardEvent) => {
						var code = e.key !== undefined ? e.key : e.keyCode !== undefined ? e.keyCode : undefined;
						if (e.type === 'keydown') {
							if (code === ' ' || code == 'Enter') {
								setStatus(!status);
							}
						} else {
							setStatus(!status);
						}
					};
					return (
						<div
							className="p-m my-0"
							style={{ height: '300px', width: '500px' }}
						>
							<Panel
								expanded={status}
								onClick={(e: any) => setStatus(!status)}
								onKeyDown={(e: any) => handleClick(e)}
								title={
									<div
										className={
											'd-flex justify-content-between align-items-center w-100 '
										}
									>
										<div
											onClick={(e: any) => {
												e.stopPropagation();
											}}
											className="my-n-s"
										>
											<Input
												phantom
												value={panelTitle}
												className="text-bold h4"
												overrides={{
													Input: {
														style: ({ $theme }) => ({
															border: "0",
															fontSize: "var(--epods--font-size-h4)",
															lineHeight: "var(--epods--line-height-h4)",
															marginBottom: "0px",
															marginTop: "0px",
															paddingLeft: "0px",
															color: "var(--epods--color-text-ds-dark)",
															fontFamily: "var(--epods--font-secondary-semibold)",
														})
													}
												}}
												onChange={(e: any) => {
													setPanelTitle(e.target.value);
												}}
											/>
										</div>
									</div>
								}
							>
								<PlaceholderComponent className="mt-0 mb-0" />
							</Panel>
						</div >
					);
				}; `
			},
		},
	},
};

export const EditableHeader = () => {
	const [status, setStatus] = React.useState(false);
	const [panelTitle, setPanelTitle] = React.useState("Header title");
	const handleClick = (e: Event & KeyboardEvent) => {
		var code = e.key !== undefined ? e.key : e.keyCode !== undefined ? e.keyCode : undefined;
		if (e.type === 'keydown') {
			if (code === ' ' || code == 'Enter') {
				setStatus(!status);
			}
		} else {
			setStatus(!status);
		}
	};
	return (
		<div
			className="p-m my-0"
			style={{ height: '300px', width: '500px' }}
		>
			<Panel
				expanded={status}
				onClick={(e: any) => setStatus(!status)}
				onKeyDown={(e: any) => handleClick(e)}
				title={
					<div
						className={
							'd-flex justify-content-between align-items-center w-100 '
						}
					>
						<div
							onClick={(e: any) => {
								e.stopPropagation();
							}}
							className="my-n-s"
						>
							<Input
								phantom
								value={panelTitle}
								className="text-bold h4"
								overrides={{
									Input: {
										style: ({ $theme }) => ({
											border: "0",
											fontSize: "var(--epods--font-size-h4)",
											lineHeight: "var(--epods--line-height-h4)",
											marginBottom: "0px",
											marginTop: "0px",
											paddingLeft: "0px",
											color: "var(--epods--color-text-ds-dark)",
											fontFamily: "var(--epods--font-secondary-semibold)",
										})
									}
								}}
								onChange={(e: any) => {
									setPanelTitle(e.target.value);
								}}
							/>
						</div>
					</div>
				}
			>
				<PlaceholderComponent className="mt-0 mb-0" />
			</Panel>
		</div >
	);
}; 

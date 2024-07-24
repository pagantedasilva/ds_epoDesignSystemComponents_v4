import React, { useState } from 'react';
import { useStyletron } from '../../../../../lib-epods-react-components/lib/Themes/index';
import { Checkbox } from '../../Checkbox/index';
import { PanelHeadlines } from '../index';
import { PanelProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
	title: 'Information/Panel/Headlines',
	component: PanelHeadlines,
	argTypes: argTypes,
	args: {
		story: 'prod',
	},
};

const InfoBlock = ({ useCss, headline, description, showCheckbox, checked, setChecked }) => {
	const headlineStyle = useCss({
		fontFamily: 'var(--epods--font-primary)',
		fontWeight: '600',
		lineHeight: '24px',
		fontSize: '16px',
	});
	const descriptionStyle = useCss({
		fontFamily: 'var(--epods--font-primary)',
		fontWeight: '400',
		lineHeight: '20px',
		fontSize: '14px',
	});

	return (
		<div
			className={`d-flex ${
				showCheckbox ? 'justify-content-between align-items-center' : 'flex-column'
			} w-100 m-0`}
		>
			{showCheckbox && (
				<div className="d-flex m-0 mr-m align-self-start">
					<Checkbox checked={checked} onChange={() => setChecked(value => !value)} />
				</div>
			)}
			<div className="d-flex m-0 mr-l flex-column">
				<div className={`m-0 ${headlineStyle}`}>{headline}</div>
				<div className={`m-0 ${descriptionStyle}`}>{description}</div>
			</div>
		</div>
	);
};

const ContentBlock = ({ useCss }) => {
	const [checked1, setChecked1] = useState(false);
	const [checked2, setChecked2] = useState(false);

	const contentBlockStyle = useCss({
		display: 'flex',
		justifyContent: 'space-between',
		alignItems: 'center',
		width: '100%',
		margin: '0',
		marginBottom: '10px',
		'@media (max-width: 608px)': {
			flexDirection: 'column',
		},
	});

	return (
		<div className={contentBlockStyle}>
			<InfoBlock
				useCss={useCss}
				showCheckbox={true}
				checked={checked1}
				setChecked={setChecked1}
				headline="Headline 5"
				description="Short description text dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
			/>
			<InfoBlock
				useCss={useCss}
				showCheckbox={true}
				checked={checked2}
				setChecked={setChecked2}
				headline="Headline 5"
				description="Short description text dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
			/>
		</div>
	);
};

const LineSeparator = ({ useCss }) => {
	const lineContainerStyle = useCss({
		display: 'flex',
		alignItems: 'center',
		width: '100%',
		position: 'relative',
		marginBottom: '35px',
		marginTop: '15px',
	});

	const lineStyle = useCss({
		flexGrow: 1,
		border: 'none',
		borderTop: '1px solid var(--epods--color-corporate-cool-grey-78)',
		margin: 0,
	});

	const textContainerStyle = useCss({
		position: 'absolute',
		left: '50%',
		transform: 'translateX(-50%)',
		backgroundColor: '#fff',
		color: 'var(--epods--color-corporate-cool-grey-47)',
		border: '1px solid var(--epods--color-corporate-cool-grey-78)',
		borderRadius: '50px',
		padding: '0 10px',
	});

	const textStyle = useCss({
		whiteSpace: 'nowrap',
	});

	return (
		<div className={lineContainerStyle}>
			<hr className={lineStyle} />
			<div className={textContainerStyle}>
				<span className={textStyle}>Or only specific fields</span>
			</div>
		</div>
	);
};

export const Playground = ({ ...args }: PanelProps) => {
	const [useCss] = useStyletron();

	return (
		<div
			className="p-m"
			style={{
				maxWidth: '876px',
			}}
		>
			<PanelHeadlines
				{...args}
				hideSeparator
				header="Headline 3"
				subtitle="Short description text dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
			>
				<LineSeparator useCss={useCss} />
				<ContentBlock useCss={useCss} />
				<ContentBlock useCss={useCss} />
				<ContentBlock useCss={useCss} />
				<ContentBlock useCss={useCss} />
			</PanelHeadlines>
		</div>
	);
};

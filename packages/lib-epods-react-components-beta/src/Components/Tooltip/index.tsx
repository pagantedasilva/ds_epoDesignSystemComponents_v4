import React from 'react';
import { tooltipBaseStyle, tooltipArrow } from './styles';
import { BaseProvider } from 'baseui';
import { Theme } from '../../Themes/epo/index';
import { Provider as StyletronProvider } from 'styletron-react';
import { StatefulTooltip } from 'baseui/tooltip';
import { ITooltip } from './ITooltip';
import { Icon } from '../Icon';

//export { ITooltip } from './ITooltip';

export const TooltipBase: React.FC<ITooltip> = (props: ITooltip) => {
	const { content, ...rest } = props;

	const pos = props.position ? props.position : 'auto';

	return (
		<StatefulTooltip
			showArrow
			placement={pos}
			content={content}
			accessibilityType={'tooltip'}
			{...rest}
			overrides={{
				Inner: {
					style: tooltipBaseStyle,
				},
				Body: {},
				Arrow: {
					style: tooltipArrow,
				},
			}}
		>
			{props.children}
		</StatefulTooltip>
	);
};

export const EpoTooltip: React.FC<ITooltip> = (props: ITooltip) => {
	const { content, ...rest } = props;
	const pos = props.position ? props.position : 'auto';
	const newContent = () => {
		return (
			<>
				{props.iconBefore && <Icon icon={props.iconBefore} />}
				{props.content}
				{props.iconAfter && <Icon icon={props.iconAfter} />}
			</>
		);
	};

	const TooltipComponent = () => {
		return (
			<StatefulTooltip
				showArrow
				placement={pos}
				content={newContent}
				{...rest}
				overrides={{
					Inner: {
						style: tooltipBaseStyle,
					},
					Body: {},
					Arrow: {
						style: tooltipArrow,
					},
				}}
			>
				{props.children}
			</StatefulTooltip>
		);
	};

	return (
		<BaseProvider theme={Theme}>
			<TooltipComponent />
		</BaseProvider>
	);
};

export const Tooltip = EpoTooltip;

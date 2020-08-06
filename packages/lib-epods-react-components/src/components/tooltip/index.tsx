import React from 'react';
import { tooltipBaseStyle, tooltipArrow } from './styles';
import { ThemeProvider, BaseProvider } from 'baseui';
import { Theme } from '../../themes/epo/';
import { Provider as StyletronProvider } from 'styletron-react';
import { StatefulTooltip } from 'baseui/tooltip';
import { ITooltip } from './ITooltip';
import { withPermissions } from '../../hoc/withPermissions';
import { Icon } from 'components/icon';

export { ITooltip } from './ITooltip';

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
			<span>
				{props.iconBefore && <Icon icon={props.iconBefore} />}
				{props.content}
				{props.iconAfter && <Icon icon={props.iconAfter} />}
			</span>
		);
	};

	const TooltipComponent = () => {
		return (
			<ThemeProvider theme={Theme}>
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
				></StatefulTooltip>
			</ThemeProvider>
		);
	};

	return (
		<>
			{props.engine ? (
				<StyletronProvider value={props.engine}>
					<BaseProvider theme={Theme}>
						<TooltipComponent />
					</BaseProvider>
				</StyletronProvider>
			) : (
				<BaseProvider theme={Theme}>
					<TooltipComponent />
				</BaseProvider>
			)}
		</>
	);
};

export const Tooltip = withPermissions(EpoTooltip);

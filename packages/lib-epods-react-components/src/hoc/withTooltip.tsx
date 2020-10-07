import * as React from 'react';
import { StandardEngine, Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { EpoTooltip, ITooltip } from '../components/tooltip';
import { Icon } from '../components/icon';
import { tooltipBaseStyle, tooltipArrow } from '../components/tooltip/styles';
import { StatefulTooltip } from 'baseui/tooltip';
import { withPermissionsProps } from '.';
import { ThemeProvider } from 'baseui';
import { Theme } from '../themes/epo/';

interface IInjectedProps {}

export const addTooltip = (tooltipProps: ITooltip = {}) => <TOriginalProps extends {}>(
	Component:
		| React.ComponentClass<TOriginalProps & IInjectedProps>
		| React.StatelessComponent<TOriginalProps & IInjectedProps>,
) => {
	type ResultProps = TOriginalProps; // & ExternalProps;
	const result = class YourComponentName extends React.Component<ResultProps> {
		constructor(props: ResultProps) {
			super(props);
		}

		render(): JSX.Element {
			return tooltipProps.content ? (
				<EpoTooltip {...tooltipProps}>
					<Component {...this.props} {...this.state} />
				</EpoTooltip>
			) : (
				<Component {...this.props} {...this.state} />
			);
		}
	};

	return result;
};

// eslint-disable-next-line @typescript-eslint/class-name-casing, @typescript-eslint/interface-name-prefix
export interface withTooltipProps {
	tooltip?: ITooltip;
}

export const withTooltip = (WrapperComponent: any) => {
	return class WithAuth<P> extends React.Component<P & withTooltipProps & withPermissionsProps> {
		render() {
			const { tooltip, ...rest } = this.props;

			const pos = tooltip?.position ? tooltip.position : 'auto';

			const tooltipContent = () => {
				return (
					<span>
						{tooltip?.iconBefore && <Icon icon={tooltip.iconBefore} />}
						{tooltip?.content}
						{tooltip?.iconAfter && <Icon icon={tooltip.iconAfter} />}
					</span>
				);
			};

			if (tooltip?.content) {
				return (
					<StatefulTooltip
						showArrow
						placement={pos}
						content={tooltipContent}
						accessibilityType={'tooltip'}
						returnFocus
						overrides={{
							Inner: {
								style: tooltipBaseStyle,
							},
							Body: {
								style: {
									zIndex: 9,
								},
							},
							Arrow: {
								style: tooltipArrow,
							},
						}}
					>
						<span>
							<WrapperComponent {...rest} />
						</span>
					</StatefulTooltip>
				);
			}

			return <WrapperComponent {...rest} />;
		}
	};
};

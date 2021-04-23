import * as React from 'react';
import { withPermissionsProps } from '.';
import { StatefulTooltip, TooltipProps } from '../../Components/Tooltip';

interface IInjectedProps {}

export const addTooltip = (tooltipProps: TooltipProps = {}) => <TOriginalProps extends {}>(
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
				<StatefulTooltip {...tooltipProps}>
					<Component {...this.props} {...this.state} />
				</StatefulTooltip>
			) : (
				<Component {...this.props} {...this.state} />
			);
		}
	};

	return result;
};

// eslint-disable-next-line @typescript-eslint/class-name-casing, @typescript-eslint/interface-name-prefix
export interface withTooltipProps {
	tooltip?: TooltipProps;
	RootRef?: any;
}

export const withTooltip = (WrapperComponent: any) => {
	return class WithAuth<P> extends React.Component<P & withTooltipProps & withPermissionsProps> {
		render() {
			const { tooltip, ...rest } = this.props; // , anchorProps

			const pos = tooltip?.position ? tooltip.position : 'auto';

			if (tooltip?.content) {
				return (
					<StatefulTooltip
						showArrow
						placement={pos}
						content={tooltip?.content}
						accessibilityType={'tooltip'}
						returnFocus
						overrides={{
							Body: {
								style: {
									zIndex: 9,
								},
							},
						}}
					>
						{/* <span {...anchorProps}> */}
						<WrapperComponent {...rest} ref={rest.RootRef} />
						{/* </span> */}
					</StatefulTooltip>
				);
			}

			return <WrapperComponent {...rest} />;
		}
	};
};

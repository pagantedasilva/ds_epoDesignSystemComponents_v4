import * as React from 'react';
import { StandardEngine, Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { withTooltipProps } from './withTooltip';
import { withPermissionsProps } from './withPermissions';

// State of the HOC you need to compute the InjectedProps
/* interface State {
    extState: any
} */

// Props you want the resulting component to take (besides the props of the wrapped component)
/* interface ExternalProps {
    extProp: any
} */

// Props the HOC adds to the wrapped component
export interface IInjectedProps {}

// Options for the HOC factory that are not dependent on props values
interface IOptions {
	engine?: StandardEngine;
}

export const addStyletron = ({ engine = new Styletron({ prefix: 'epo_' }) }: IOptions = {}) => <
	TOriginalProps extends {}
>(
	Component:
		| React.ComponentClass<TOriginalProps & IInjectedProps>
		| React.StatelessComponent<TOriginalProps & IInjectedProps>,
) => {
	// Do something with the options here or some side effects

	type ResultProps = TOriginalProps; // & ExternalProps;
	const result = class YourComponentName extends React.Component<ResultProps> {
		// , State> {
		// Define how your HOC is shown in ReactDevTools
		// static displayName = `YourComponentName(${Component.displayName || Component.name})`;

		constructor(props: ResultProps) {
			super(props);
			/* this.state = {
                    // Init the state here
                }; */
		}

		// Implement other methods here

		render(): JSX.Element {
			// Render all your added markup
			return engine ? (
				<StyletronProvider value={engine}>
					{/* render the wrapped component like this, passing the props and state */}
					<Component {...this.props} {...this.state} />
				</StyletronProvider>
			) : (
				<Component {...this.props} {...this.state} />
			);
		}
	};

	return result;
};

export interface IWithStyletronProps {
	engine: Styletron;
}

export const withStyletron = (WrapperComponent: any) => {
	return class WithStryletron<P> extends React.Component<
		P & IWithStyletronProps & withTooltipProps & withPermissionsProps
	> {
		render() {
			const { engine, ...rest } = this.props;
			return (
				<StyletronProvider value={engine}>
					<WrapperComponent {...rest} />
				</StyletronProvider>
			);
		}
	};
};

import React from 'react';
import { ProgressSteps as ProgressStepsBW } from 'baseui/progress-steps';
import { Step } from '../step';
import { NumberedStep } from '../numbered-steps';
import { ThemeProvider } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { IDummyProps } from './types';
import { stepBaseStyle } from './styles';
import { PreviousButton, NextButton, FinishButton } from './paginator';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

type EpoType = IDummyProps & withPermissionsProps;

const View: React.FC<EpoType> = (props: EpoType) => {
	const [current, setCurrent] = React.useState(0);
	props.current;
	const items: any[] = [];

	const ProgressStepsArrayComponentWC = () => {
		if (props.items) {
			props.items.forEach((value: any, index: number) => {
				const subItems: Array<any> = [];
				value.subItems.forEach((valueSubItem: any, indexSubItem: number) => {
					subItems.push(
						<span key={indexSubItem}>
							{valueSubItem.component === 'text' && <p>{valueSubItem.text}</p>}
							{valueSubItem.component === 'previousButton' && (
								<PreviousButton
									key={indexSubItem + 9}
									text={valueSubItem.text}
									index={index}
									onClick={() => setCurrent(valueSubItem.previousStep)}
								/>
							)}
							{valueSubItem.component === 'nextButton' && (
								<NextButton
									key={indexSubItem + 10}
									text={valueSubItem.text}
									index={index}
									onClick={() => setCurrent(valueSubItem.nextStep)}
								/>
							)}
							{valueSubItem.component === 'finishButton' && (
								<FinishButton
									key={indexSubItem + 11}
									text={valueSubItem.text}
									index={index}
									onClick={() => {
										valueSubItem.onFinishButton();
										setCurrent(valueSubItem.nextStep);
									}}
								/>
							)}
						</span>,
					);
				});

				if (props.numbered) {
					items.push(
						<NumberedStep key={index} title={value.title}>
							{subItems}
						</NumberedStep>,
					);
				} else {
					items.push(
						<Step key={index} title={value.title}>
							{subItems}
						</Step>,
					);
				}
			});
		}
		return items;
	};
	const ProgressStepsComponentWC = () => {
		const elements = props.children.props.children.slice(0, props.children.props.children.length - 1);

		elements.forEach((value: any, index: number) => {
			if (value.type === 'epo-step') {
				if (props.numbered) {
					items.push(
						<NumberedStep key={index} title={value.props.title}>
							{value}
							{props.previousButton && index > 0 && (
								<PreviousButton index={index} onClick={() => setCurrent(current - 1)} />
							)}
							{props.nextButton && index < elements.length - 1 && (
								<NextButton index={index} onClick={() => setCurrent(current + 1)} />
							)}
							{props.onFinishButton && index == elements.length - 1 && (
								<FinishButton
									index={index}
									onClick={() => {
										props.onFinishButton && props.onFinishButton();
										setCurrent(0);
									}}
								/>
							)}
						</NumberedStep>,
					);
				} else {
					items.push(
						<Step
							key={index}
							title={value.props.title}
							index={index}
							numberElem={elements.length}
							{...props}
						>
							{value}
							{props.previousButton && index > 0 && (
								<PreviousButton index={index} onClick={() => setCurrent(current - 1)} />
							)}
							{props.nextButton && index < elements.length - 1 && (
								<NextButton index={index} onClick={() => setCurrent(current + 1)} />
							)}
							{props.onFinishButton && index == elements.length - 1 && (
								<FinishButton
									index={index}
									onClick={() => {
										props.onFinishButton && props.onFinishButton();
										setCurrent(0);
									}}
								/>
							)}
						</Step>,
					);
				}
			}
		});
		return items;
	};
	return (
		<>
			{props.engine ? (
				props.displayMode === 1 && props.allowed === false ? null : (
					<StyletronProvider value={props.engine}>
						<ThemeProvider theme={Theme}>
							<ProgressStepsBW
								current={current}
								overrides={{
									Root: {
										style: stepBaseStyle,
									},
								}}
							>
								{props.items ? ProgressStepsArrayComponentWC() : ProgressStepsComponentWC()}
							</ProgressStepsBW>
						</ThemeProvider>
					</StyletronProvider>
				)
			) : props.displayMode === 1 && props.allowed === false ? null : (
				<ProgressStepsBW
					{...props}
					overrides={{
						Root: {
							style: stepBaseStyle,
						},
					}}
				>
					{props.children}
				</ProgressStepsBW>
			)}
		</>
	);
};

export default View;

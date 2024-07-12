import React, { useEffect, useState } from 'react';
import { Avatar } from '../../Components/Avatar';
import {
	_variables,
	_variablesDropdown,
	_variablesState,
	ColorSelector,
	ControlsIteration,
} from './theme.designer.utils';
import { Button } from '../../Components/Button';
import { Badge } from '../../Components/Badge';
import { Input } from '../../Components/Input';
import { Notification } from '../../Components/Notification';
import { Toggle } from '../../Components/Toggle';
import { Checkbox } from '../../Components/Checkbox';
import { StatefulButtonGroup } from '../../Components/Button-group';
import { Example as CardExample } from '../../Components/Card/storybook/Card.cardfooter.drupal.stories';
import { Example as PanelExample } from '../../Components/Panel/storybook/Panel.panelfooter.drupal.stories';
import { PlagroundLite as TableExample } from '../../Components/Data-table/storybook/Datatable.pg.stories';
import { PlaygroundLite as InputExample } from '../../Components/Input/storybook/_Playground.docs.stories';
import { PlaygroundLite as RadioExample } from '../../Components/Radio-group/storybook/Radio.pg.stories';
import { PlaygroundLite as StepperExample } from '../../Components/Stepper/storybook/Stepper.pg.stories';
import { PlaygroundLite as SliderExample } from '../../Components/Slider/storybook/Slider.pg.stories';
import { PlaygroundLite as SkeletonExample } from '../../Components/Skeleton/storybook/Skeleton.pg.stories';
import { PlaygroundLite as TabsExample } from '../../Components/Tabs/storybook/_Playground.docs.stories';
import { Themes as TagExample } from '../../Components/Tag/storybook/Tag.stories';
import { Playground as IconExample } from '../../Components/Icon/storybook/_Playground.docs.stories';
import { PlaygroundLite as ProgressBarExample } from '../../Components/Progress-bar/storybook/ProgressBar.pg.stories';/*  */

import Fuse from 'fuse.js';
import { Panel } from '../../Components/Panel';
import { Accordion } from '../../Components/Accordion';

export default {
	title: 'ThemeDesigner',
	component: Avatar,
	parameters: {},
	decorators: [
		Story => (
			<div>
				<Story />
			</div>
		),
	],
};

export const Example = () => {
	const [variables, setVariables] = useState<any>({});
	const [variablesText, setVariablesText] = useState<any>({});
	const [variablesBorder, setVariablesBorder] = useState<any>({});
	const [variablesBackground, setVariablesBackground] = useState<any>({});
	const [variablesBackgroundHover, setVariablesBackgroundHover] = useState<any>({});
	const [variablesBackgroundActive, setVariablesBackgroundActive] = useState<any>({});
	const [variablesBackgroundDisabled, setVariablesBackgroundDisabled] = useState<any>({});
	const [variablesElevation, setVariablesElevation] = useState<any>({});
	const [variablesSignal, setVariablesSignal] = useState<any>({});
	const [variablesButton, setVariablesButton] = useState<any>({});
	const [variablesBadge, setVariablesBadge] = useState<any>({});
	const [variablesSkeleton, setVariablesSkeleton] = useState<any>({});
	const [variablesLink, setVariablesLink] = useState<any>({});
	const [variablesTab, setVariablesTab] = useState<any>({});
	const [variablesTag, setVariablesTag] = useState<any>({});
	const [variablesSpinner, setVariablesSpinner] = useState<any>({});
	const [variablesToggle, setVariablesToggle] = useState<any>({});
	const [variablesOther, setVariablesOther] = useState<any>({});
	const [colorOptions, setColorOptions] = useState<any>({});

	useEffect(() => {
		setVariables({
			..._variables.text,
			..._variables.border,
			..._variables.background,
			..._variables.backgroundhover,
			..._variables.backgroundactive,
			..._variables.backgrounddisabled,
			..._variables.elevation,
			..._variables.signal,
			..._variables.button,
			..._variables.badge,
			..._variables.skeleton,
			..._variables.link,
			..._variables.tab,
			..._variables.tag,
			..._variables.spinner,
			..._variables.toggle,
			..._variables.other,
		});
		setVariablesText(_variables.text);
		setVariablesBorder(_variables.border);
		setVariablesBackground(_variables.background);
		setVariablesBackgroundHover(_variables.backgroundhover);
		setVariablesBackgroundActive(_variables.backgroundactive);
		setVariablesBackgroundDisabled(_variables.backgrounddisabled);
		setVariablesElevation(_variables.elevation);
		setVariablesSignal(_variables.signal);
		setVariablesButton(_variables.button);
		setVariablesBadge(_variables.badge);
		setVariablesSkeleton(_variables.skeleton);
		setVariablesLink(_variables.link);
		setVariablesTab(_variables.tab);
		setVariablesTag(_variables.tag);
		setVariablesSpinner(_variables.spinner);
		setVariablesToggle(_variables.toggle);
		setVariablesOther(_variables.other);
		setColorOptions(_variablesDropdown);
	}, []);

	const buildStyles = () => {
		let _returnString = '';
		Object.keys(colorOptions).forEach((_val, _key) => {
			_returnString += `
    ${_val}: ${colorOptions[_val][0].id};`;
		});
		return _returnString;
	};

	const handleVariables = (newValue, key) => {
		console.log(key, newValue)
		let _new = {};
		_new[key] = newValue;
		setColorOptions({ ...colorOptions, ..._new });
	};

	const [query, setQuery] = useState('');
	const options = {
		includeScore: true,
		keys: ['key'],
	};
	const fuse = new Fuse(
		Object.keys(variables).map(item => item),
		options,
	);
	const results = fuse.search(query);
	const variablesResults = query ? results.map(result => result.item) : Object.keys(variables).map(item => item);

	function handleOnSearch({ currentTarget = {} }: any) {
		const { value } = currentTarget;
		setQuery(value);
	}

	const _internalData = {
		notification: {
			text: 'User communication coming from the system or from another user, i.e., inbox message',
			externalLink: { text: 'Take action', action: () => alert('click') },
			link: { text: 'Open page', url: 'javascript:void(0)' },
		},
	};

	return (
		<div className='container custom-theme border' style={_variablesState(colorOptions)}>
			<div className='row h-100'>
				<div className='col border-right bg-light  h-100 scrollable-y'>
					<div className='bg my-m p-m border border-light'>
						<Button className='ml-s' theme='primary'>
							Button
						</Button>
						<Button className='ml-s' theme='secondary'>
							Button
						</Button>
						<Button className='ml-s' theme='tertiary'>
							Button
						</Button>
						<Button className='ml-s' theme='toggle'>
							Button
						</Button>
						<Button className='ml-s' theme='tertiary-phantom'>
							Button
						</Button>
						<Button className='ml-s' theme='toggle-phantom'>
							Button
						</Button>
					</div>
					<div className='bg my-m p-m border border-light'>
						<StatefulButtonGroup mode="radio" initialState={{ selected: 0 }} className='mb-m'>
							<Button>Button</Button>
							<Button>Button</Button>
							<Button>Button</Button>
							<Button>Button</Button>
							<Button>Button</Button>
						</StatefulButtonGroup>
						<StatefulButtonGroup mode="radio" initialState={{ selected: 0 }} theme='secondary' className='mb-m'>
							<Button>Button</Button>
							<Button>Button</Button>
							<Button>Button</Button>
							<Button>Button</Button>
							<Button>Button</Button>
						</StatefulButtonGroup>
						<StatefulButtonGroup mode="radio" initialState={{ selected: 0 }} theme='tertiary'>
							<Button>Button</Button>
							<Button>Button</Button>
							<Button>Button</Button>
							<Button>Button</Button>
							<Button>Button</Button>
						</StatefulButtonGroup>
					</div>
					<div className='row mb-m'>
						<div className='col'>
							<div className='bg p-m border border-light'>
								<Button>Button</Button>
							</div>
						</div>
						<div className='col'>
							<div className='bg p-m border border-light'>
								<Button>Button</Button>
							</div>
						</div>
					</div>
					<div className='row mb-m'>
						<div className='col'>
							<div className='bg p-m border border-light'>{<CardExample />}</div>
						</div>
						<div className='col'>
							<div className='bg p-m border border-light'>{<PanelExample />}</div>
						</div>
					</div>
					<div className='bg my-m p-m border border-light'>
						<TableExample rowsPerPage={3} paginator />
					</div>
					<div className='row mb-m'>
						<div className='col'>
							<div className='bg p-m border border-light'>
								<Notification
									text={_internalData.notification.text}
									externalLink={_internalData.notification.externalLink}
									link={_internalData.notification.link}
								/>
							</div>
						</div>
						<div className='col'>
							<div className='bg p-m border border-light'>
								<Notification
									theme='info'
									text={_internalData.notification.text}
									externalLink={_internalData.notification.externalLink}
									link={_internalData.notification.link}
								/>
							</div>
						</div>
					</div>
					<div className='row mb-m'>
						<div className='col'>
							<div className='bg p-m border border-light'>
								<Notification
									theme='positive'
									text={_internalData.notification.text}
									externalLink={_internalData.notification.externalLink}
									link={_internalData.notification.link}
								/>
							</div>
						</div>
						<div className='col'>
							<div className='bg p-m border border-light'>
								<Notification
									theme='negative'
									text={_internalData.notification.text}
									externalLink={_internalData.notification.externalLink}
									link={_internalData.notification.link}
								/>
							</div>
						</div>
					</div>
					<div className='row mb-m'>
						<div className='col'>
							<div className='bg p-m border border-light'>
								<Notification
									theme='warning'
									text={_internalData.notification.text}
									externalLink={_internalData.notification.externalLink}
									link={_internalData.notification.link}
								/>
							</div>
						</div>
						<div className='col'>
							<div className='bg p-m border border-light'>
								<div className='mb-m'>
									<Toggle />
									<Toggle checked />
									<Toggle checked error />
									<Toggle disabled />
								</div>
								<div className='mb-m'>
									<Toggle innerLabels={['On', 'Off']} />
									<Toggle checked innerLabels={['On', 'Off']} />
									<Toggle checked error innerLabels={['On', 'Off']} />
									<Toggle disabled innerLabels={['On', 'Off']} />
								</div>
								<div>
									<Toggle>Toggle label</Toggle>
								</div>
							</div>
						</div>
					</div>
					<div className='row mb-m'>
						<div className='col'>
							<div className='bg p-m border border-light'>
								<Checkbox className='mb-m' description='Optional text'>
									Checkbox label
								</Checkbox>
								<Checkbox className='mb-m' checked>
									Checkbox label
								</Checkbox>
								<Checkbox className='mb-m' checked error>
									Checkbox label
								</Checkbox>
								<Checkbox className='mb-m' disabled>
									Checkbox label
								</Checkbox>
							</div>
						</div>
						<div className='col'>
							<div className='bg p-m border border-light'>{<RadioExample />}</div>
						</div>
					</div>
					<div className='row mb-m'>
						<div className='col'>
							<div className='bg p-m border border-light'>
								<StepperExample
									readOnly={false}
									model={[
										{ label: 'Personal' },
										{ label: 'Seat' },
										{ label: 'Payment' },
										{ label: 'Confirmation' },
									]}
								/>
							</div>
						</div>
						<div className='col'>
							<div className='bg p-m mb-m border border-light'>
								<SliderExample range={false} value={[5]} />
							</div>
							<div className='bg p-m border border-light'><ProgressBarExample showLabel /> </div>
						</div>
					</div>
					<div className='bg my-m p-m border border-light'> <InputExample /> </div>
					<div className='row mb-m'>
						<div className='col'>
							<div className='bg p-m border border-light'>
								<Avatar name='Manuel Calvo' />
								<span className=' pl-s text-semibold'>Manuel Calvo</span>
							</div>
						</div>
						<div className='col'>
							<div className='bg p-m mb-m border border-light'>
								<Badge>50</Badge>
								<Badge theme='green' className='ml-m'>
									1
								</Badge>
								<Badge theme='red' className='ml-m'>
									6000
								</Badge>
							</div>
						</div>
						<div className='col'>
							<div className='bg p-m mb-m border border-light'> <IconExample /> </div>
						</div>
					</div>
					<div className='row mb-m'>
						<div className='col'>
							<div className='bg p-m border border-light'> <TagExample /></div>
						</div>
						<div className='col'>
							<div className='bg p-m mb-m border border-light'>
								<div className="mb-m"><TabsExample /></div>
							</div>
						</div>
						<div className='col'>
							<div className='bg p-m mb-m border border-light'>
								<SkeletonExample height={'80px'} width={'150px'} animation />
							</div>
						</div>
					</div>

					<div className='bg my-m p-m border border-light'>
						<pre style={{ height: '300px' }} className='border bg-light scrollable-y'>
							{`.custom-theme {`}
							{buildStyles()}
							{`}`}
						</pre>
					</div>
				</div>
				<div className='col-xs-6 col-md-4 col-xl2-6  col-xxxl-8 col-xxxl2-4 h-100'>
					<div className='bg my-m p-m  h-100 d-flex flex-column '>
						<div style={{}} className='border-bottom border-light'>
							<Input
								placeholder='Search'
								aria-label='Search input'
								onChange={handleOnSearch}
								iconBefore='search'
								clearable
								value={query}
								className='mb-m'
							/>
						</div>
						<div className='flex-grow-1 scrollable-y p-xs mt-m' style={{}}>
							{query.length > 4
								?
								variablesResults.map((_val, _key) => {
									return (
										<div className='d-flex justify-content-start'>
											<ColorSelector
												key={_key}
												label={_val}
												defaultValue={colorOptions[_val]}
												selectCallback={(value) => {
													handleVariables(value, _val);
												}}
											/>
										</div>
									);
								})
								:
								<>
								<Accordion
									size="compact"
									rounded="rounded-lg"
									accordion
									chevronPlacement="right"
								>
									<Panel title="Text">
										{variablesText && Object.keys(variablesText).map((_val, _key) => {
											return (
												<div className='d-flex justify-content-start'>
													<ColorSelector
														key={_key}
														label={_val}
														defaultValue={colorOptions[_val]}
														selectCallback={(value) => {
															handleVariables(value, _val);
														}}
													/>
												</div>
											);
										})}
									</Panel>
									<Panel title="Border">
										{variablesBorder && Object.keys(variablesBorder).map((_val, _key) => {
											return (
												<div className='d-flex justify-content-start'>
													<ColorSelector
														key={_key}
														label={_val}
														defaultValue={colorOptions[_val]}
														selectCallback={(value) => {
															handleVariables(value, _val);
														}}
													/>
												</div>
											);
										})}
									</Panel>
									<Panel title="Background">
										{variablesBackground && Object.keys(variablesBackground).map((_val, _key) => {
											return (
												<div className='d-flex justify-content-start'>
													<ColorSelector
														key={_key}
														label={_val}
														defaultValue={colorOptions[_val]}
														selectCallback={(value) => {
															handleVariables(value, _val);
														}}
													/>
												</div>
											);
										})}
									</Panel>
									<Panel title="Background Hover">
										{variablesBackgroundHover && Object.keys(variablesBackgroundHover).map((_val, _key) => {
											return (
												<div className='d-flex justify-content-start'>
													<ColorSelector
														key={_key}
														label={_val}
														defaultValue={colorOptions[_val]}
														selectCallback={(value) => {
															handleVariables(value, _val);
														}}
													/>
												</div>
											);
										})}
									</Panel>
									<Panel title="Background Active">
										{variablesBackgroundActive && Object.keys(variablesBackgroundActive).map((_val, _key) => {
											return (
												<div className='d-flex justify-content-start'>
													<ColorSelector
														key={_key}
														label={_val}
														defaultValue={colorOptions[_val]}
														selectCallback={(value) => {
															handleVariables(value, _val);
														}}
													/>
												</div>
											);
										})}
									</Panel>
									<Panel title="Background Disabled">
										{variablesBackgroundDisabled && Object.keys(variablesBackgroundDisabled).map((_val, _key) => {
											return (
												<div className='d-flex justify-content-start'>
													<ColorSelector
														key={_key}
														label={_val}
														defaultValue={colorOptions[_val]}
														selectCallback={(value) => {
															handleVariables(value, _val);
														}}
													/>
												</div>
											);
										})}
									</Panel>
									<Panel title="Elevation">
										{variablesElevation && Object.keys(variablesElevation).map((_val, _key) => {
											return (
												<div className='d-flex justify-content-start'>
													<ColorSelector
														key={_key}
														label={_val}
														defaultValue={colorOptions[_val]}
														selectCallback={(value) => {
															handleVariables(value, _val);
														}}
													/>
												</div>
											);
										})}
									</Panel>
									<Panel title="Signal">
										{variablesSignal && Object.keys(variablesSignal).map((_val, _key) => {
											return (
												<div className='d-flex justify-content-start'>
													<ColorSelector
														key={_key}
														label={_val}
														defaultValue={colorOptions[_val]}
														selectCallback={(value) => {
															handleVariables(value, _val);
														}}
													/>
												</div>
											);
										})}
									</Panel>
									<Panel title="Button">
										{variablesButton && Object.keys(variablesButton).map((_val, _key) => {
											return (
												<div className='d-flex justify-content-start'>
													<ColorSelector
														key={_key}
														label={_val}
														defaultValue={colorOptions[_val]}
														selectCallback={(value) => {
															handleVariables(value, _val);
														}}
													/>
												</div>
											);
										})}
									</Panel>
									<Panel title="Badge">
										{variablesBadge && Object.keys(variablesBadge).map((_val, _key) => {
											return (
												<div className='d-flex justify-content-start'>
													<ColorSelector
														key={_key}
														label={_val}
														defaultValue={colorOptions[_val]}
														selectCallback={(value) => {
															handleVariables(value, _val);
														}}
													/>
												</div>
											);
										})}
									</Panel>
									<Panel title="Skeleton">
										{variablesSkeleton && Object.keys(variablesSkeleton).map((_val, _key) => {
											return (
												<div className='d-flex justify-content-start'>
													<ColorSelector
														key={_key}
														label={_val}
														defaultValue={colorOptions[_val]}
														selectCallback={(value) => {
															handleVariables(value, _val);
														}}
													/>
												</div>
											);
										})}
									</Panel>
									<Panel title="Link">
										{variablesLink && Object.keys(variablesLink).map((_val, _key) => {
											return (
												<div className='d-flex justify-content-start'>
													<ColorSelector
														key={_key}
														label={_val}
														defaultValue={colorOptions[_val]}
														selectCallback={(value) => {
															handleVariables(value, _val);
														}}
													/>
												</div>
											);
										})}
									</Panel>
									<Panel title="Tab">
										{variablesTab && Object.keys(variablesTab).map((_val, _key) => {
											return (
												<div className='d-flex justify-content-start'>
													<ColorSelector
														key={_key}
														label={_val}
														defaultValue={colorOptions[_val]}
														selectCallback={(value) => {
															handleVariables(value, _val);
														}}
													/>
												</div>
											);
										})}
									</Panel>
									<Panel title="Tag">
										{variablesTag && Object.keys(variablesTag).map((_val, _key) => {
											return (
												<div className='d-flex justify-content-start'>
													<ColorSelector
														key={_key}
														label={_val}
														defaultValue={colorOptions[_val]}
														selectCallback={(value) => {
															handleVariables(value, _val);
														}}
													/>
												</div>
											);
										})}
									</Panel>
									<Panel title="Spinner">
										{variablesSpinner && Object.keys(variablesSpinner).map((_val, _key) => {
											return (
												<div className='d-flex justify-content-start'>
													<ColorSelector
														key={_key}
														label={_val}
														defaultValue={colorOptions[_val]}
														selectCallback={(value) => {
															handleVariables(value, _val);
														}}
													/>
												</div>
											);
										})}
									</Panel>
									<Panel title="Toggle">
										{variablesToggle && Object.keys(variablesToggle).map((_val, _key) => {
											return (
												<div className='d-flex justify-content-start'>
													<ColorSelector
														key={_key}
														label={_val}
														defaultValue={colorOptions[_val]}
														selectCallback={(value) => {
															handleVariables(value, _val);
														}}
													/>
												</div>
											);
										})}
									</Panel>
									<Panel title="Other">
										{/* {variablesOther && Object.keys(variablesOther).map((_val, _key) => {
											return (
												<div className='d-flex justify-content-start'>
													<ColorSelector
														key={_key}
														label={_val}
														defaultValue={colorOptions[_val]}
														selectCallback={(value) => {
															handleVariables(value, _val);
														}}
													/>
												</div>
											);
										})} */}
										<ControlsIteration variables={variablesOther} colorOptions={colorOptions} handleVariablesCallback={handleVariables}/>
									</Panel>
									</Accordion>
								</>
							}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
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
import { Showcase } from './theme.designer.showcase';
import { Card } from '../../Components/Card';
import { Tabs } from '../../Components/Tabs';
import { Tab } from '../../Components/Tab';
import { _buttonVariablesState, AssetsSelectors } from './theme.designer.utils.button';
import { Label } from '../../Components/Typography';
import { Dropdown } from '../../Components/Dropdown';
import { _sizeVariablesState, SizesSelectors } from './theme.designer.utils.sizing';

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
	const [fontFamily, setFontFamily] = useState<any>([{ label: 'Default', id: 'var(--epods--font-base)' }]);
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
	const [sizeOptions, setSizeOptions] = useState<any>({});
	const [buttonOptions, setButtonOptions] = useState<any>({});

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
		// THEME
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
		// FOUNDATIONS
		setSizeOptions(_sizeVariablesState)
		// ASSETS
		setButtonOptions(_buttonVariablesState)
	}, []);

	const handleVariables = (newValue, key) => {
		console.log(key, newValue)
		let _new = {};
		_new[key] = newValue;
		setColorOptions({ ...colorOptions, ..._new });
	};

	const handleButtonVariables = (newValue, key) => {
		console.log(key, newValue)
		let _new = {};
		_new[key] = newValue;
		setButtonOptions({ ...buttonOptions, ..._new });
	};

	const handleSizeVariables = (newValue, key) => {
		console.log(key, newValue)
		let _new = {};
		_new[key] = newValue;
		setSizeOptions({ ...sizeOptions, ..._new });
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

	const themePanels = {
		"Text": variablesText,
		"Border": variablesBorder,
		"Background": variablesBackground,
		"Background Hover": variablesBackgroundHover,
		"Background Active": variablesBackgroundActive,
		"Background Disabled": variablesBackgroundDisabled,
		"Elevation": variablesElevation,
		"Signal": variablesSignal,
		"Button": variablesButton,
		"Badge": variablesBadge,
		"Skeleton": variablesSkeleton,
		"Link": variablesLink,
		"Tab": variablesTab,
		"Tag": variablesTag,
		"Spinner": variablesSpinner,
		"Toggle": variablesToggle,
		"Other": variablesOther,
	}

	const assetsPanels = {
		"Basics": {
			"Button": null,
			"Icon": null,
		},
		"Forms": {
			"Input": null,
			"Checkbox": null,
			"Editor": null,
			"Toggle": null,
			"Dropdown": null,
			"Calendar": null,
			"Datepicker": null,
			"Textarea": null,
			"Slider": null,
			"Form control": null,
		},
		"Information": {
			"Avatar": null,
			"Tag": null,
			"Badge": null,
			"Card": null,
			"Panel": null,
			"Progress bar": null,
			"Skeleton": null,
		},
		"Navigation": {
			"Link": null,
			"Breadcrumbs": null,
			"List": null,
			"Tabs": null,
			"Sidebar": null,
		},
		"Overlays": {
			"Feedback": null,
			"Notification": null,
			"Drawer": null,
			"Dialog": null,
			"Tooltip": null,
			"Popover": null,
		},
		"EPO": {
			"App switcher": null,
			"File number input": null,
			"Dossier input": null,
			"Role indicator": null,
			"Header": null,
		}
	}


	const buildButtonStyles = () => {
		let _returnString = '';
		Object.keys(buttonOptions).forEach((_val) => {
			_returnString += `
    ${_val}: ${buttonOptions[_val]};`;
		});
		return _returnString;
	}

	const handleSelectFontFamily = (param) => {
		setFontFamily(param.value)
	}

	const buildFontFamilyStyles = () => {
		let _returnString = '';
		_returnString += '--epods--font-base: ' + fontFamily[0].id;
		_returnString += '--epods--font-base-semibold: ' + fontFamily[0].id;
		_returnString += '--epods--font-base-bold: ' + fontFamily[0].id;
		_returnString += '--epods--font-primary: ' + fontFamily[0].id;
		_returnString += '--epods--font-primary-semibold: ' + fontFamily[0].id;
		_returnString += '--epods--font-primary-bold: ' + fontFamily[0].id;
		_returnString += '--epods--font-secondary: ' + fontFamily[0].id;
		_returnString += '--epods--font-secondary-semibold: ' + fontFamily[0].id;
		_returnString += '--epods--font-secondary-bold: ' + fontFamily[0].id;
		return {
			string: _returnString,
			data: {
				'--epods--font-base': fontFamily[0].id,
				'--epods--font-base-semibold': fontFamily[0].id,
				'--epods--font-base-bold': fontFamily[0].id,
				'--epods--font-primary': fontFamily[0].id,
				'--epods--font-primary-semibold': fontFamily[0].id,
				'--epods--font-primary-bold': fontFamily[0].id,
				'--epods--font-secondary': fontFamily[0].id,
				'--epods--font-secondary-semibold': fontFamily[0].id,
				'--epods--font-secondary-bold': fontFamily[0].id,
			}
		}
	}

	return (
		<div className='container custom-theme mx-0' style={{
			..._variablesState(colorOptions),
			...buildFontFamilyStyles().data,
			...sizeOptions
		}}>
			<style>
				{/* BUTTON */}
				{`.custom-theme [data-epo='epo-button-30x'],
.custom-theme .epo-upload-30x,
.custom-theme ::part(epo-button-30x),
.custom-theme ::part(epo-upload-30x) {`}
				{buildButtonStyles()}
				{`}`}
				{`@media screen and (min-width: 1600px) {`}
				{`.custom-theme [data-epo='epo-button-30x'],
.custom-theme .epo-upload-30x,
.custom-theme ::part(epo-button-30x),
.custom-theme ::part(epo-upload-30x) {`}
				{buildButtonStyles()}
				{`}`}
				{`}`}
			</style>
			<div className='row h-100'>
				<button onClick={() => {console.log(buttonOptions)}}>buttonOptions</button>
				<Showcase colorOptions={colorOptions} buttonOptions={buttonOptions} sizeOptions={sizeOptions} />
				<div className='col-xs-6 col-md-4 col-xl2-6  col-xxxl-8 col-xxxl2-4 h-100 scrollable-y'>
					<div className='bg my-m  h-100 d-flex flex-column '>
						<Tabs>
							<Tab title="Foundations">
								<Label>Font family</Label>
								<Dropdown
									value={fontFamily}
									onChange={params => {
										handleSelectFontFamily(params);
									}}
									options={[
										{ label: 'Default', id: 'var(--epods--font-base)' },
										{ label: 'sourcesanspro-regular', id: 'sourcesanspro-regular' },
										{ label: 'opensans-regular', id: 'opensans-regular' },
										{ label: 'system-ui', id: 'system-ui' },
										{ label: 'Lato', id: 'Lato' },
										{ label: 'Lucida Grande', id: 'Lucida Grande' },
										{ label: 'Tahoma', id: 'Tahoma' },
										{ label: 'sans-serif', id: 'sans-serif' },
									]}
									escapeClearsValue
									onBlurResetsInput
									backspaceRemoves
									onSelectResetsInput
									creatable
									searchable
									clearable={false}
								></Dropdown>

								<Label className="mt-m">Sizes</Label>
								<SizesSelectors selectCallback={handleSizeVariables} sizeOptions={sizeOptions} />
							</Tab>
							<Tab title="Theme variables"><div style={{}} className='border-bottom border-light'>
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
												{Object.keys(themePanels).map((_val, _key) => {
													return (<Panel title={_val} key={_key}>
														<ControlsIteration
															variables={themePanels[_val]}
															colorOptions={colorOptions}
															handleVariablesCallback={handleVariables} />
													</Panel>)
												})}
											</Accordion>
										</>
									}
								</div>
							</Tab>
							<Tab title="Components variables">
								<Accordion
									size="compact"
									rounded="rounded-lg"
									accordion
									chevronPlacement="right"
								>
									{Object.keys(assetsPanels).map((_val, _key) => {
										return (<Panel title={_val} key={_key}>
											<Accordion
												size="mini"
												rounded="rounded-lg"
												accordion
												chevronPlacement="right"
											>
												{Object.keys(assetsPanels[_val]).map((_val2, _key2) => {
													return (<Panel title={_val2} key={_key + "" + _key2}>
														<AssetsSelectors selectCallback={handleButtonVariables} buttonOptions={buttonOptions} sizeOptions={sizeOptions}  />
													</Panel>)
												})}
											</Accordion>
										</Panel>)
									})}
								</Accordion>
							</Tab>
						</Tabs>

					</div>
				</div>
			</div>
		</div>
	);
};
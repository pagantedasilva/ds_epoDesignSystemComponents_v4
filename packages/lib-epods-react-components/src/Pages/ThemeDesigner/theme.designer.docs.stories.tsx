import React, { useEffect, useState } from 'react';
import { Avatar } from '../../Components/Avatar';
import { Input } from '../../Components/Input';
import { Drawer } from '../../Components/Drawer';
import {
  _variables,
  _variablesDropdown,
  _variablesState,
  beforeOptions,
  ColorSelector,
  ControlsIteration,
} from './theme.designer.utils';

import Fuse from 'fuse.js';
import { Accordion } from '../../Components/Accordion';
import { Dropdown } from '../../Components/Dropdown';
import { Panel } from '../../Components/Panel';
import { Tab } from '../../Components/Tab';
import { Tabs } from '../../Components/Tabs';
import { Label } from '../../Components/Typography';
import { Showcase } from './theme.designer.showcase';
import { _buttonCorporateVariablesState, _buttonVariablesState, ButtonSelectors } from './theme.designer.utils.button';
import { _sizeVariablesState, SizesSelectors } from './theme.designer.utils.sizing';
import { _notificationVariablesState, NotificationSelectors } from './theme.designer.utils.notification';
import { EPOLogoBase64, Header } from '../../Components/Header';
import { Button } from '../../Components/Button';
import { DropdownButton } from '../../Components/Dropdown-button';
import { Item } from '../../Components/ItemList/components/Item';
import { useSimpleFocusManager } from '../../Lib/SimpleFocusManager';
import { useSelectHandler } from '../../Components/ItemList/components/Utils';
import { _neutralDarkVariablesDropdown } from './theme.designer.utils.neutral-dark';
import { _corporateVariablesDropdown } from './theme.designer.utils.corporate';
import { NoIcon } from '../../Components/Icon';
import { CSVLink } from 'react-csv';
import { Textarea } from '../../Components/Textarea';
import { _feedbackVariablesState, FeedbackSelectors } from './theme.designer.utils.feedback';

export default {
  title: 'ThemeDesigner',
  component: Avatar,
  parameters: {},
  decorators: [
    (Story) => (
      <div>
        <Story />
      </div>
    ),
  ],
};

export const Example = () => {
  const [activeCodeView, setActiveCodeView] = React.useState(false);
  const { handleKeyDown, setupParent } = useSimpleFocusManager({ xaxisarrows: false });

  const [activeImports, setActiveImports] = React.useState(false);

  const [customPalette, setCustomPalette] = useState<any>(null);
  const [customPaletteTextarea, setCustomPaletteTextarea] = useState<string>('');

  const [customTheme, setCustomTheme] = useState<any>(null);
  const [customThemeTextarea, setCustomThemeTextarea] = useState<string>('');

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
  const [notificationOptions, setNotificationOptions] = useState<any>({});
  const [feedbackOptions, setFeedbackOptions] = useState<any>({});

  const {
    selectedOption: selectedOptionB,
    setSelectedOption: setSelectedOptionB,
    onClickHandler: onClickHandlerB,
  } = useSelectHandler();

  const ITEMS_LENGTH = 3;

  useEffect(() => {
    onClickHandlerB('00');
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
    setSizeOptions(_sizeVariablesState);
    // ASSETS
    setButtonOptions(_buttonVariablesState);
    setNotificationOptions(_notificationVariablesState);
    setFeedbackOptions(_feedbackVariablesState);
  }, []);

  const handleVariables = (newValue, key) => {
    console.log(key, newValue);
    let _new = {};
    _new[key] = newValue;
    setColorOptions({ ...colorOptions, ..._new });
  };

  const handleButtonVariables = (newValue, key) => {
    console.log(key, newValue);
    let _new = {};
    _new[key] = newValue;
    setButtonOptions({ ...buttonOptions, ..._new });
  };

  const handleNotificationVariables = (newValue, key) => {
    console.log(key, newValue);
    let _new = {};
    _new[key] = newValue;
    setNotificationOptions({ ...notificationOptions, ..._new });
  };

  const handleFeedbackVariables = (newValue, key) => {
    console.log(key, newValue);
    let _new = {};
    _new[key] = newValue;
    setFeedbackOptions({ ...feedbackOptions, ..._new });
  };

  const handleSizeVariables = (newValue, key) => {
    console.log(key, newValue);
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
    Object.keys(variables).map((item) => item),
    options
  );
  const results = fuse.search(query);
  const variablesResults = query ? results.map((result) => result.item) : Object.keys(variables).map((item) => item);

  function handleOnSearch({ currentTarget = {} }: any) {
    const { value } = currentTarget;
    setQuery(value);
  }

  const themePanels = {
    Text: variablesText,
    Border: variablesBorder,
    Background: variablesBackground,
    'Background Hover': variablesBackgroundHover,
    'Background Active': variablesBackgroundActive,
    'Background Disabled': variablesBackgroundDisabled,
    Elevation: variablesElevation,
    Signal: variablesSignal,
    Button: variablesButton,
    Badge: variablesBadge,
    Skeleton: variablesSkeleton,
    Link: variablesLink,
    Tab: variablesTab,
    Tag: variablesTag,
    Spinner: variablesSpinner,
    Toggle: variablesToggle,
    Other: variablesOther,
  };

  const assetsPanels = {
    Basics: {
      Button: { selectors: ButtonSelectors, data: buttonOptions, handler: handleButtonVariables },
      //"Icon": null,
    },
    /* "Forms": {
			//"Input": null,
			//"Checkbox": null,
			//"Editor": null,
			//"Toggle": null,
			//"Dropdown": null,
			//"Calendar": null,
			//"Datepicker": null,
			//"Textarea": null,
			//"Slider": null,
			//"Form control": null,
		}, */
    /* "Information": {
			//"Avatar": null,
			//"Tag": null,
			//"Badge": null,
			//"Card": null,
			//"Panel": null,
			//"Progress bar": null,
			//"Skeleton": null,
		}, */
    /* "Navigation": {
			//"Link": null,
			//"Breadcrumbs": null,
			//"List": null,
			//"Tabs": null,
			//"Sidebar": null,
		}, */
    Overlays: {
      Feedback: { selectors: FeedbackSelectors, data: feedbackOptions, handler: handleFeedbackVariables },
      Notification: {
        selectors: NotificationSelectors,
        data: notificationOptions,
        handler: handleNotificationVariables,
      },
      //"Drawer": null,
      //"Dialog": null,
      //"Tooltip": null,
      //"Popover": null,
    },
    /* "EPO": {
			//"App switcher": null,
			//"File number input": null,
			//"Dossier input": null,
			//"Role indicator": null,
			//"Header": null,
		} */
  };

  const buildButtonStyles = () => {
    let _returnString = '';
    Object.keys(buttonOptions).forEach((_val) => {
      _returnString += `
    ${_val}: ${buttonOptions[_val]};`;
    });
    _returnString;
    return `
.custom-theme [data-epo='epo-button-30x'],
.custom-theme .epo-upload-30x,
.custom-theme ::part(epo-button-30x),
.custom-theme ::part(epo-upload-30x) { ${_returnString}
}
@media screen and (min-width: 1600px) {
	.custom-theme [data-epo='epo-button-30x'],
	.custom-theme .epo-upload-30x,
	.custom-theme ::part(epo-button-30x),
	.custom-theme ::part(epo-upload-30x) { ${_returnString}
	}
}`;
  };

  const buildNotificationStyles = () => {
    let _returnString = '';
    Object.keys(notificationOptions).forEach((_val) => {
      _returnString += `
    ${_val}: ${notificationOptions[_val]};`;
    });
    _returnString;
    return `
.custom-theme [data-epo='epo-notification-30x'],
.custom-theme ::part(epo-notification-30x) { ${_returnString}
}
@media screen and (min-width: 1600px) {
	.custom-theme [data-epo='epo-notification-30x'],
	.custom-theme ::part(epo-notification-30x) { ${_returnString}
	}
}`;
  };

  const buildFeedbackStyles = () => {
    let _returnString = '';
    Object.keys(feedbackOptions).forEach((_val) => {
      _returnString += `
    ${_val}: ${feedbackOptions[_val]};`;
    });
    _returnString;
    return `
.custom-theme [data-epo='epo-feedback-30x'],
.custom-theme ::part(epo-feedback-30x) { ${_returnString}
}
@media screen and (min-width: 1600px) {
	.custom-theme [data-epo='epo-feedback-30x'],
	.custom-theme ::part(epo-feedback-30x) { ${_returnString}
	}
}`;
  };

  const handleSelectFontFamily = (param) => {
    setFontFamily(param.value);
  };

  const buildFontFamilyStyles = () => {
    let _returnString = '';
    _returnString += '--epods--font-base: ' + fontFamily[0].id + ';';
    _returnString += '--epods--font-base-semibold: ' + fontFamily[0].id + ';';
    _returnString += '--epods--font-base-bold: ' + fontFamily[0].id + ';';
    _returnString += '--epods--font-primary: ' + fontFamily[0].id + ';';
    _returnString += '--epods--font-primary-semibold: ' + fontFamily[0].id + ';';
    _returnString += '--epods--font-primary-bold: ' + fontFamily[0].id + ';';
    _returnString += '--epods--font-secondary: ' + fontFamily[0].id + ';';
    _returnString += '--epods--font-secondary-semibold: ' + fontFamily[0].id + ';';
    _returnString += '--epods--font-secondary-bold: ' + fontFamily[0].id + ';';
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
      },
    };
  };

  const DownloadButton = ({ textOutput }: { textOutput: string }) => {
    const file = new Blob([textOutput], { type: 'text/plain' });

    return (
      <Button theme="secondary" iconBefore="export">
        <a
          download="sample.txt"
          target="_blank"
          rel="noreferrer"
          href={URL.createObjectURL(file)}
          style={{
            textDecoration: 'inherit',
            color: 'inherit',
          }}
        >
          Export
        </a>
      </Button>
    );
  };

  const ImportPaletteButton = ({ textOutput }: { textOutput: string }) => {
    const file = new Blob([textOutput], { type: 'text/plain' });

    return (
      <Button theme="secondary">
        <a
          download="sample.txt"
          target="_blank"
          rel="noreferrer"
          href={URL.createObjectURL(file)}
          style={{
            textDecoration: 'inherit',
            color: 'inherit',
          }}
        >
          Export
        </a>
      </Button>
    );
  };

  const generateBaseStyles = (data) => {
    let _returnString = '.custom-theme {';
    Object.keys(data).map((_val) => {
      _returnString += `
	${_val}: ${data[_val]};`;
    });
    _returnString += '}';
    return _returnString;
  };

  const addCustomPalette = () => {
    let _returnString = '.custom-theme {';
    if (customPalette && customPaletteTextarea != '') {
      const newPalette = JSON.parse(customPaletteTextarea);
      Object.keys(newPalette).map((_val) => {
        _returnString += `
		${_val}: ${newPalette[_val]};`;
      });
    }
    _returnString += '}';
    return _returnString;
  };

  const generateAllStyles = () => {
    return `
${generateBaseStyles({
  ..._variablesState(colorOptions),
  ...buildFontFamilyStyles().data,
  ...sizeOptions,
})}
${addCustomPalette()}
${buildButtonStyles()}
${buildNotificationStyles()}
${buildFeedbackStyles()}`;
  };

  return (
    <div className="mx-0 overflow-hidden">
      <style>
        {`body {
				padding: 0 !important;}`}
        {generateAllStyles()}
      </style>
      <div className="d-flex flex-column vh-100">
        <Header
          logo={EPOLogoBase64}
          appName={'Theme designer'}
          rightSide={
            <div style={{ display: 'flex', alignItems: 'center', height: '100%', gap: '8px' }}>
              {/* <CSVLink
								data={[]}
								asyncOnClick={true}
								onClick={(event, done) => { done(false) }}
							>
								Export
							</CSVLink> */}

              <DownloadButton textOutput={generateAllStyles()} />

              <Button
                theme="toggle"
                iconBefore="import"
                onClick={() => {
                  setActiveImports(!activeImports);
                }}
              >
                Import
              </Button>

              {/* <DropdownButton
								icon="import"
								theme="toggle"
								callToClose={selectedOptionB}
								nestedComponent={
									<div className="p-m w-100" {...setupParent()} style={{ minWidth: '300px' }} >
										<Textarea resizable
											value={customPaletteTextarea}
											onChange={(e: any) => setCustomPaletteTextarea(e.target.value)}
										>
										</Textarea>
										<Button className="mt-m ml-auto"
											onClick={() => {
												setCustomPalette(JSON.parse(customPaletteTextarea))
											}}>Upload palette</Button>
									</div>}
							>
								Import Palette
							</DropdownButton>

							<DropdownButton
								icon="import"
								theme="toggle"
								callToClose={selectedOptionB}
								nestedComponent={
									<div className="p-m w-100" {...setupParent()} style={{ minWidth: '300px' }} >
										<Textarea resizable
											value={customThemeTextarea}
											onChange={(e: any) => setCustomThemeTextarea(e.target.value)}>
										</Textarea>
										<Button className="mt-m ml-auto"
											onClick={() => {
												const newVariables = JSON.parse(customThemeTextarea)

												let newTheme = { ..._variablesDropdown }
												console.log("newTheme", newTheme)
												Object.keys(newTheme).forEach(key => {
													console.log(key)
													if (newVariables[key]) {
														let newValue = newVariables[key]
														newTheme[key] = [{ id: newValue, label: newValue, before: <span style={beforeOptions(newValue)}></span> }]
													}
												})
												console.log(newTheme)

												setColorOptions(newTheme);
											}}>Upload theme</Button>
									</div>}
							>
								Import Theme
							</DropdownButton> */}

              <div className="border border-left border-light h-75 mx-s" style={{ width: '1px' }}></div>

              <DropdownButton
                icon="style"
                theme="toggle"
                callToClose={selectedOptionB}
                nestedComponent={
                  <div className="pt-xs w-100" {...setupParent()} style={{ minWidth: '200px' }}>
                    <Item
                      key={'00'}
                      id={'00'}
                      label={'Neutral theme'}
                      iconSize="16px"
                      icon={selectedOptionB.find((s) => s == '00') ? 'check' : <NoIcon />}
                      mainButtonProps={{
                        onClick: () => {
                          onClickHandlerB('00');
                          setColorOptions(_variablesDropdown);
                          setButtonOptions(_buttonVariablesState);
                        },
                        onKeyDown: (e) => {
                          handleKeyDown(e, 0, ITEMS_LENGTH);
                        },
                        'data-kb-key': 0,
                      }}
                    />
                    <Item
                      key={'01'}
                      id={'01'}
                      label={'Neutral Dark theme'}
                      iconSize="16px"
                      icon={selectedOptionB.find((s) => s == '01') ? 'check' : <NoIcon />}
                      mainButtonProps={{
                        onClick: () => {
                          onClickHandlerB('01');
                          setColorOptions(_neutralDarkVariablesDropdown);
                          setButtonOptions(_buttonVariablesState);
                        },
                        onKeyDown: (e) => {
                          handleKeyDown(e, 1, ITEMS_LENGTH);
                        },
                        'data-kb-key': 1,
                      }}
                    />
                    <Item
                      key={'02'}
                      id={'02'}
                      label={'Corporate theme'}
                      iconSize="16px"
                      icon={selectedOptionB.find((s) => s == '02') ? 'check' : <NoIcon />}
                      mainButtonProps={{
                        onClick: () => {
                          onClickHandlerB('02');
                          setColorOptions(_corporateVariablesDropdown);
                          setButtonOptions(_buttonCorporateVariablesState);
                        },
                        onKeyDown: (e) => {
                          handleKeyDown(e, 2, ITEMS_LENGTH);
                        },
                        'data-kb-key': 2,
                      }}
                    />
                  </div>
                }
              >
                {selectedOptionB[0] == '00' && 'Neutral theme'}
                {selectedOptionB[0] == '01' && 'Neutral Dark theme'}
                {selectedOptionB[0] == '02' && 'Corporate theme'}
              </DropdownButton>
              <Button
                theme="toggle"
                iconBefore="code"
                className="h-100 px-l border-0 rounded-0 force-square-height-based"
                isSelected={activeCodeView}
                onClick={() => setActiveCodeView(!activeCodeView)}
                focusInset
              />
            </div>
          }
        ></Header>
        <div className="flex-grow-1 d-flex h-100 overflow-hidden position-relative">
          <div
            className="custom-theme  h-100 flex-grow-1 overflow-hidden" /* style={{
						..._variablesState(colorOptions),
						...buildFontFamilyStyles().data,
						...sizeOptions
					}} */
          >
            <Showcase
              colorOptions={colorOptions}
              sizeOptions={sizeOptions}
              buttonOptions={buttonOptions}
              notificationOptions={notificationOptions}
              activeCodeView={activeCodeView}
            />
          </div>
          <div className="h-100 scrollable-y" style={{ minWidth: '550px' }}>
            <Controls
              fontFamily={fontFamily}
              handleSelectFontFamily={handleSelectFontFamily}
              sizeOptions={sizeOptions}
              handleSizeVariables={handleSizeVariables}
              query={query}
              handleOnSearch={handleOnSearch}
              colorOptions={colorOptions}
              variablesResults={variablesResults}
              handleVariables={handleVariables}
              themePanels={themePanels}
              assetsPanels={assetsPanels}
              theme={selectedOptionB[0]}
              customPalette={customPalette}
            />
          </div>
        </div>
      </div>
      <Drawer
        title="Imports"
        isOpen={activeImports}
        onClose={() => {
          setActiveImports(false);
        }}
        onBackdropClick={() => {
          setActiveImports(false);
        }}
        animate={false}
      >
        <h2>Import custom palette</h2>

        <Textarea
          resizable
          value={customPaletteTextarea}
          onChange={(e: any) => setCustomPaletteTextarea(e.target.value)}
          placeholder={`{
    "--itads--color-black": "#000000",
    "--itads--color-white": "#ffffff"
}`}
        ></Textarea>
        <Button
          className="mt-m ml-auto"
          onClick={() => {
            setCustomPalette(JSON.parse(customPaletteTextarea));
          }}
        >
          Upload palette
        </Button>
        <h2>Import custom theme</h2>

        <Textarea
          resizable
          value={customThemeTextarea}
          onChange={(e: any) => setCustomThemeTextarea(e.target.value)}
          placeholder={`{
    "--itads--color-black": "#000000",
    "--itads--color-white": "#ffffff"
}`}
        ></Textarea>
        <Button
          className="mt-m ml-auto"
          onClick={() => {
            const newVariables = JSON.parse(customThemeTextarea);

            let newTheme = { ..._variablesDropdown };
            console.log('newTheme', newTheme);
            Object.keys(newTheme).forEach((key) => {
              console.log(key);
              if (newVariables[key]) {
                let newValue = newVariables[key];
                newTheme[key] = [
                  { id: newValue, label: newValue, before: <span style={beforeOptions(newValue)}></span> },
                ];
              }
            });
            console.log(newTheme);

            setColorOptions(newTheme);
          }}
        >
          Upload theme
        </Button>
      </Drawer>
    </div>
  );
};

const Controls = ({
  fontFamily,
  handleSelectFontFamily,
  sizeOptions,
  handleSizeVariables,
  query,
  handleOnSearch,
  colorOptions,
  variablesResults,
  handleVariables,
  themePanels,
  assetsPanels,
  theme,
  customPalette,
}) => {
  return (
    <div className="bg my-m d-flex flex-column ">
      <Tabs>
        <Tab title="Foundations">
          <Label>Font family</Label>
          <Dropdown
            value={fontFamily}
            onChange={(params) => {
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
        <Tab title="Theme variables">
          <div style={{}} className="border-bottom border-light">
            <Input
              placeholder="Search"
              aria-label="Search input"
              onChange={handleOnSearch}
              iconBefore="search"
              clearable
              value={query}
              className="mb-m"
            />
          </div>
          <div className="flex-grow-1 scrollable-y p-xs mt-m" style={{}}>
            {query.length > 4 ? (
              variablesResults.map((_val, _key) => {
                console.log('defaultValue', _val, colorOptions[_val]);
                return (
                  <div className="d-flex justify-content-start">
                    {colorOptions[_val] ? (
                      <ColorSelector
                        key={_key}
                        label={_val}
                        defaultValue={colorOptions[_val]}
                        selectCallback={(value) => {
                          handleVariables(value, _val);
                        }}
                        theme={theme}
                        customPalette={customPalette}
                      />
                    ) : (
                      <p className="m-0 text-danger">Missing configuration for: {_val} in "_variablesDropdown"</p>
                    )}
                  </div>
                );
              })
            ) : (
              <>
                <Accordion size="compact" rounded="rounded-sm" accordion chevronPlacement="right">
                  {Object.keys(themePanels).map((_val, _key) => {
                    return (
                      <Panel title={_val} key={_key} hideShadow>
                        <ControlsIteration
                          variables={themePanels[_val]}
                          colorOptions={colorOptions}
                          handleVariablesCallback={handleVariables}
                          theme={theme}
                          customPalette={customPalette}
                        />
                      </Panel>
                    );
                  })}
                </Accordion>
              </>
            )}
          </div>
        </Tab>
        <Tab title="Components variables">
          <Accordion size="compact" rounded="rounded-sm" accordion chevronPlacement="right">
            {Object.keys(assetsPanels).map((_val, _key) => {
              return (
                <Panel title={_val} key={_key} hideShadow>
                  <Accordion size="mini" rounded="rounded-sm" accordion chevronPlacement="right">
                    {Object.keys(assetsPanels[_val]).map((_val2, _key2) => {
                      const Selectors = assetsPanels[_val][_val2].selectors;
                      return (
                        <Panel title={_val2} key={_key + '' + _key2} hideShadow>
                          <Selectors
                            selectCallback={assetsPanels[_val][_val2].handler}
                            buttonOptions={assetsPanels[_val][_val2].data}
                            sizeOptions={sizeOptions}
                            theme={theme}
                          />
                        </Panel>
                      );
                    })}
                  </Accordion>
                </Panel>
              );
            })}
          </Accordion>
        </Tab>
      </Tabs>
    </div>
  );
};

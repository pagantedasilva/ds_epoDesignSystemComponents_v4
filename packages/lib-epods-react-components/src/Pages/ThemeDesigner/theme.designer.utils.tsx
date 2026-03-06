import React, { useEffect, useState } from 'react';
import { Button } from '../../Components/Button';
import { Select } from '../../Components/Select';
import { MIcon } from '../../Components/Icon';
import { Input } from '../../Components/Input';
import { RadioGroup } from '../../Components/Radio-group';
import { Label } from '../../Components/Typography';
import { colorPalette } from './css-variables/color-palette';
import { spacing, fonts, iconography, borders, lineHeights } from './css-variables/primitives';
import { corporateColorPalette } from './css-variables/corporate/color-palette';
import { type ColorItem, type ColorItemWithBefore, type NestedVars, type InputVars } from './types';
import { addBeforeOptions } from './utils';
import { neutralVariables } from './css-variables/neutral-theme';
import { neutralDarkVariables } from './css-variables/dark-theme';
import { corporateVariables } from './css-variables/corporate/theme';

export const assetsNeutralVariablesTypes = {
  spacing: {
    id: 'spacing',
    label: 'Spacing',
    vars: spacing,
  },
  sizing: { id: 'sizing', label: 'Sizing', vars: [] },
  typography: {
    id: 'typography',
    label: 'Typography',
    vars: [...fonts, ...lineHeights],
  },
  iconography: {
    id: 'iconography',
    label: 'Iconography',
    vars: iconography,
  },
  borders: {
    id: 'borders',
    label: 'Borders',
    vars: borders,
  },
  label: {
    id: 'Label',
    label: 'Others',
    vars: [...fonts, ...lineHeights],
  },
  caption: {
    id: 'Caption',
    label: 'Others',
    vars: [...fonts, ...lineHeights],
  },
  checkbox: { id: 'Checkbox', label: 'Others', vars: [] },
  radio: { id: 'Radio', label: 'Others', vars: [] },
  toggle: { id: 'Toggle', label: 'Others', vars: [] },
  others: { id: 'others', label: 'Others', vars: [] },
};

// map colors palete and add before icon
const generateColorPalette = (colors: Record<string, ColorItem[]>): Record<string, ColorItemWithBefore[]> => {
  return Object.fromEntries(
    Object.entries(colors).map(([key, values]) => [
      key,
      values.map((color) => ({
        ...color,
        before: <span style={addBeforeOptions(color.id)}></span>,
      })),
    ])
  );
};

const colorOptionsBySchema = generateColorPalette(colorPalette);
const colorOptionsByCorporateSchema = generateColorPalette(corporateColorPalette);

//TODO: those hex values are just to display the a span with background for color group
//can be kept as hardcoded value or removed completely
const _colorSchemaOptions = [
  { label: 'Red', id: 'red', before: <span style={addBeforeOptions('#d50000')}></span> },
  { label: 'Pink', id: 'pink', before: <span style={addBeforeOptions('#c51162')}></span> },
  { label: 'Purple', id: 'purple', before: <span style={addBeforeOptions('#aa00ff')}></span> },
  { label: 'DeepPurple', id: 'deeppurple', before: <span style={addBeforeOptions('#6200ea')}></span> },
  { label: 'Indigo', id: 'indigo', before: <span style={addBeforeOptions('#304ffe')}></span> },
  { label: 'Blue', id: 'blue', before: <span style={addBeforeOptions('#066ae3')}></span> },
  { label: 'Light Blue', id: 'lightblue', before: <span style={addBeforeOptions('#0091ea')}></span> },
  { label: 'Cyan', id: 'cyan', before: <span style={addBeforeOptions('#00b8d4')}></span> },
  { label: 'Teal', id: 'teal', before: <span style={addBeforeOptions('#00bfa5')}></span> },
  { label: 'Green', id: 'green', before: <span style={addBeforeOptions('#00c853')}></span> },
  { label: 'Light Green', id: 'lightgreen', before: <span style={addBeforeOptions('#64dd17')}></span> },
  { label: 'Lime', id: 'lime', before: <span style={addBeforeOptions('#aeea00')}></span> },
  { label: 'Yellow', id: 'yellow', before: <span style={addBeforeOptions('#ffd600')}></span> },
  { label: 'Amber', id: 'amber', before: <span style={addBeforeOptions('#ffab00')}></span> },
  { label: 'Orange', id: 'orange', before: <span style={addBeforeOptions('#ff6d00')}></span> },
  { label: 'Deep Orange', id: 'deeporange', before: <span style={addBeforeOptions('#dd2c00')}></span> },
  { label: 'Brown', id: 'brown', before: <span style={addBeforeOptions('#3e2723')}></span> },
  { label: 'Grey', id: 'grey', before: <span style={addBeforeOptions('#000000')}></span> },
  { label: 'Blue Grey', id: 'bluegrey', before: <span style={addBeforeOptions('#263238')}></span> },
];

const _colorCorporateSchemaOptions = [
  { label: 'Cool grey', id: 'cool-grey', before: <span style={addBeforeOptions('#F6F7F8')}></span> },
  { label: 'Warm grey', id: 'warm-grey', before: <span style={addBeforeOptions('#E0DDDC')}></span> },
  { label: 'Red', id: 'red', before: <span style={addBeforeOptions('#c1371b')}></span> },
  { label: 'Primary blue', id: 'primary-blue', before: <span style={addBeforeOptions('#E5EFFA')}></span> },
  { label: 'Green', id: 'green', before: <span style={addBeforeOptions('#317404')}></span> },
  { label: 'Yellow', id: 'yellow', before: <span style={addBeforeOptions('#bd8c05')}></span> },
  {
    label: 'Brand',
    id: 'brand',
    before: <span style={addBeforeOptions('var(--epods--color-corporate-red)')}></span>,
  },
  { label: 'Neutral', id: 'neutral', before: <span style={addBeforeOptions('#000000')}></span> },
  {
    label: 'Neutral transparents',
    id: 'neutral-transparents',
    before: <span style={addBeforeOptions('rgba(255, 255, 255, 0.45)')}></span>,
  },
  { label: 'Error', id: 'error', before: <span style={addBeforeOptions('#C1371B')}></span> },
  { label: 'Success', id: 'success', before: <span style={addBeforeOptions('#317404')}></span> },
  { label: 'Warning', id: 'warning', before: <span style={addBeforeOptions('#BD8C05')}></span> },
  { label: 'Info', id: 'info', before: <span style={addBeforeOptions('#4473AC')}></span> },
  { label: 'Focus', id: 'focus', before: <span style={addBeforeOptions('rgba(0, 211, 255, 0.4)')}></span> },
];

const extractLabel = (value: string): string => {
  //extract color name (e.g., 'grey-100')
  const varMatch = value.match(/^var\(--epods--color-(.+)\)$/);
  if (varMatch) return varMatch[1];

  // CSS function → return function name (e.g., 'linear-gradient')
  const fnMatch = value.match(/^([\w-]+)\(/);
  return fnMatch ? fnMatch[1] : value;
};

const isNestedFormat = (vars: InputVars): vars is NestedVars => {
  const firstValue = Object.values(vars)[0];
  return typeof firstValue === 'object' && firstValue !== null;
};

const transformCssToVariables = (vars: InputVars): Record<string, Array<ColorItemWithBefore>> => {
  // Normalize to flat entries array
  const entries: [string, string][] = isNestedFormat(vars)
    ? Object.entries(vars).flatMap(([_category, tokens]) => Object.entries(tokens))
    : Object.entries(vars);

  return entries.reduce<Record<string, Array<ColorItemWithBefore>>>((acc, [key, value]) => {
    acc[key] = [
      {
        label: extractLabel(value),
        id: value,
        before: <span style={addBeforeOptions(value)}></span>,
      },
    ];
    return acc;
  }, {});
};
export const variablesDropdown = transformCssToVariables(neutralVariables);
export const neutralDarkVariablesDropdown = transformCssToVariables(neutralDarkVariables);
export const corporateVariablesDropdown = transformCssToVariables(corporateVariables);

const customValueLabel = ({ option }: any) => {
  return (
    <React.Fragment>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <span style={addBeforeOptions(option.id)}></span> <span style={{ flex: '1 1 auto' }}>{option.label}</span>
      </div>
    </React.Fragment>
  );
};

export const capitalizeFirstLetter = (string) => {
  return string.charAt(0).toUpperCase() + string.slice(1);
};

export const ColorSelector = ({ label, defaultValue, selectCallback, theme, customPalette }: any) => {
  const [colorSchema, setColorSchema] = useState<any>([_colorSchemaOptions[0]]);
  const [colorSchemaCorporate, setColorSchemaCorporate] = useState<any>([_colorCorporateSchemaOptions[0]]);
  const [radioValue, setRadioValue] = useState('0');
  const [colorOptions, setColorOptions] = useState<any>(defaultValue);
  const [inputValue, setInputValue] = useState<any>();

  const findMatchingColorLabel = (colorList: ColorItemWithBefore[], colorItem: ColorItemWithBefore) =>
    colorList
      .filter((c) => colorItem.label.toLowerCase().includes(c.id))
      .reduce<
        ColorItemWithBefore | undefined
      >((best, curr) => (curr.id.length > (best?.id.length ?? 0) ? curr : best), undefined);

  useEffect(() => {
    if (colorOptions) {
      console.log('theme :::', theme);

      if (theme == '02') {
        setRadioValue('1');
        console.log('swith coporate', colorOptions, colorOptions[0].id.includes('neutral'));

        const selectedColorOption = findMatchingColorLabel(_colorCorporateSchemaOptions, colorOptions[0]);

        if (selectedColorOption) setColorSchemaCorporate([selectedColorOption]);
      } else {
        console.log('swith neutral', colorOptions);
        setRadioValue('0');

        const selectedColorOption = findMatchingColorLabel(_colorSchemaOptions, colorOptions[0]);

        if (selectedColorOption) setColorSchema([selectedColorOption]);
      }
    }
  }, [theme]);

  const handleColorSchema = (newValue) => {
    setColorSchema(newValue);
  };

  const handleColorSchemaCorporate = (newValue) => {
    setColorSchemaCorporate(newValue);
  };

  const handleRadio = (e: any) => {
    setRadioValue(e.target.value);
  };

  const handleSelectColor = (params) => {
    setColorOptions(params.value);
    selectCallback && selectCallback(params.value);
  };

  return (
    <div className="d-flex flex-column gap-s w-100">
      <Label>{capitalizeFirstLetter(label.replace('--epods--', '').split('-').join(' '))}</Label>
      <RadioGroup
        name="option"
        align={'horizontal'}
        items={
          customPalette
            ? [
                {
                  label: 'Neutral palete',
                  value: '0',
                },
                {
                  label: 'Corporate palete',
                  value: '1',
                },
                {
                  label: 'Custom color',
                  value: '2',
                },
                {
                  label: 'Custom palette',
                  value: '3',
                },
              ]
            : [
                {
                  label: 'Neutral palete',
                  value: '0',
                },
                {
                  label: 'Corporate palete',
                  value: '1',
                },
                {
                  label: 'Custom color',
                  value: '2',
                },
              ]
        }
        value={radioValue}
        onChange={handleRadio}
      ></RadioGroup>
      <div className="d-flex gap-s w-100">
        {radioValue == '0' && (
          <>
            <div style={{ width: '140px' }}>
              <Select
                value={colorSchema}
                onChange={(params) => {
                  handleColorSchema(params.value);
                  console.log(params.value);
                }}
                options={_colorSchemaOptions}
                escapeClearsValue
                onBlurResetsInput
                backspaceRemoves
                onSelectResetsInput
                creatable
                searchable
                clearable={false}
              ></Select>
            </div>

            <div className="flex-grow-1">
              {colorOptions ? (
                <Select
                  options={[colorOptions, ...colorOptionsBySchema[colorSchema[0].id]]}
                  searchable
                  clearable={false}
                  getValueLabel={customValueLabel}
                  maxDropdownHeight="400px"
                  creatable
                  value={colorOptions}
                  onChange={(params) => {
                    handleSelectColor(params);
                  }}
                  labelKey="id"
                  valueKey="label"
                />
              ) : (
                <p className="m-0 text-danger">Error on: {label}</p>
              )}
            </div>
          </>
        )}
        {radioValue == '1' && (
          <>
            <div style={{ width: '140px' }}>
              <Select
                value={colorSchemaCorporate}
                onChange={(params) => {
                  handleColorSchemaCorporate(params.value);
                  console.log(params.value);
                }}
                options={_colorCorporateSchemaOptions}
                escapeClearsValue
                onBlurResetsInput
                backspaceRemoves
                onSelectResetsInput
                creatable
                searchable
                clearable={false}
              ></Select>
            </div>

            <div className="flex-grow-1">
              {colorOptions ? (
                <Select
                  options={[colorOptions, ...colorOptionsByCorporateSchema[colorSchemaCorporate[0].id]]}
                  searchable
                  clearable={false}
                  getValueLabel={customValueLabel}
                  maxDropdownHeight="400px"
                  creatable
                  value={colorOptions}
                  onChange={(params) => {
                    handleSelectColor(params);
                  }}
                  labelKey="id"
                  valueKey="label"
                />
              ) : (
                <p className="m-0 text-danger">Error on: {label}</p>
              )}
            </div>
          </>
        )}
        {radioValue == '3' && (
          <div className="flex-grow-1">
            <Select
              options={[
                colorOptions,
                ...Object.keys(customPalette).map((key) => {
                  return { label: key, id: customPalette[key] };
                }),
              ]}
              searchable
              clearable={false}
              getValueLabel={customValueLabel}
              creatable
              value={colorOptions}
              onChange={(params) => {
                handleSelectColor(params);
              }}
              labelKey="id"
              valueKey="label"
              maxDropdownHeight="500px"
            />
          </div>
        )}
        {radioValue == '2' && (
          <div className="flex-grow-1">
            <Input
              type="color"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                selectCallback([{ id: e.target.value, label: e.target.value }]);
              }}
            />
          </div>
        )}
        <Button
          theme="secondary"
          className=""
          startEnhancer={<MIcon icon="undo" size="small" />}
          onClick={() => {
            setColorOptions(variablesDropdown[label]);
            selectCallback(variablesDropdown[label]);
          }}
          title="Undo"
        />
      </div>
      <hr />
    </div>
  );
};

export const ControlsIteration = ({ variables, colorOptions, handleVariablesCallback, theme, customPalette }) => {
  return (
    variables &&
    Object.keys(variables).map((_val, _key) => {
      return (
        <div className="d-flex justify-content-start">
          <ColorSelector
            key={_key}
            label={_val}
            defaultValue={colorOptions[_val]}
            selectCallback={(value) => {
              handleVariablesCallback(value, _val);
            }}
            theme={theme}
            customPalette={customPalette}
          />
        </div>
      );
    })
  );
};

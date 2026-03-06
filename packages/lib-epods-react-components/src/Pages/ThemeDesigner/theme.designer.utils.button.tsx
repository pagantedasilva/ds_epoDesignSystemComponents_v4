import React from 'react';
import { Accordion } from '../../Components/Accordion';
import { Panel } from '../../Components/Panel';
import { capitalizeFirstLetter } from './theme.designer.utils';
import { AssetOption } from './theme.designer.utils.assets';
import { buttonVariables } from './css-variables/components/button';
import { buildVariableDropdownOptions } from './utils';
import { type CategoryMap } from './types';

const CATEGORY_MAP: CategoryMap = {
  // Single string → partial match (key includes this word)
  borders: 'border',
  iconography: 'icon-size',

  spacing: [
    '--epods--button-large-vertical-padding',
    '--epods--button-default-vertical-padding',
    '--epods--button-compact-vertical-padding',
    '--epods--button-mini-vertical-padding',

    '--epods--button-large-horizontal-padding',
    '--epods--button-default-horizontal-padding',
    '--epods--button-compact-horizontal-padding',
    '--epods--button-mini-horizontal-padding',

    '--epods--button-large-icon-margin',
    '--epods--button-default-icon-margin',
    '--epods--button-compact-icon-margin',
    '--epods--button-mini-icon-margin',
  ],

  sizing: [
    '--epods--button-large-height',
    '--epods--button-default-height',
    '--epods--button-compact-height',
    '--epods--button-mini-height',

    '--epods--button-onlyicon-large-width',
    '--epods--button-onlyicon-default-width',
    '--epods--button-onlyicon-compact-width',
    '--epods--button-onlyicon-mini-width',
  ],

  typography: ['font', 'line-height'],
};

export const buttonDefaultVariables = buildVariableDropdownOptions(buttonVariables, CATEGORY_MAP, false);

export const ButtonSelectors = ({ selectCallback, buttonOptions, sizeOptions, theme }) => {
  return (
    <>
      <Accordion size="mini" rounded="rounded-lg" accordion chevronPlacement="right">
        {Object.keys(buttonDefaultVariables).map((_val, _key) => {
          return (
            <Panel title={capitalizeFirstLetter(_val)} key={_key}>
              {Object.keys(buttonDefaultVariables[_val]).map((_val2, _key2) => {
                return (
                  <AssetOption
                    assetGroupVars={_val}
                    assetVar={_val2}
                    selectCallback={selectCallback}
                    assetOptions={buttonOptions}
                    assetDefaultVariables={buttonDefaultVariables}
                    sizeOptions={sizeOptions}
                    theme={theme}
                  />
                );
              })}
            </Panel>
          );
        })}
      </Accordion>
    </>
  );
};

export const buildButtonStyles = (buttonOptions) => {
  let _returnString = '';
  Object.keys(buttonOptions).forEach((_val) => {
    _returnString += `
${_val}: ${buttonOptions[_val]};`;
  });
  _returnString;
  return `
.custom-theme [data-epo='epo-button-40x'],
.custom-theme .epo-upload-40x,
.custom-theme ::part(epo-button-40x),
.custom-theme ::part(epo-upload-40x) { ${_returnString}
}
@media screen and (min-width: 1600px) {
.custom-theme [data-epo='epo-button-40x'],
.custom-theme .epo-upload-40x,
.custom-theme ::part(epo-button-40x),
.custom-theme ::part(epo-upload-40x) { ${_returnString}
}
}`;
};

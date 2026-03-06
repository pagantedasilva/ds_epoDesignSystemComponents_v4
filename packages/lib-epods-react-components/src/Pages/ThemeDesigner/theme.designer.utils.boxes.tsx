import React from 'react';
import { Accordion } from '../../Components/Accordion';
import { Panel } from '../../Components/Panel';
import { capitalizeFirstLetter } from './theme.designer.utils';
import { AssetOption } from './theme.designer.utils.assets';
import { boxesVariables } from './css-variables/components/boxes';
import { buildVariableDropdownOptions } from './utils';
import { type CategoryMap } from './types';

const CATEGORY_MAP: CategoryMap = {
  // Single string → partial match (key includes this word)
  label: 'label',
  caption: 'caption',
  sizing: 'size',
  checkbox: 'checkbox-tick',
  radio: 'radioGroup-tick',
  toggle: 'toggle',
  others: ['--epods--color-text-error'],
};

export const boxesDefaultVariables = buildVariableDropdownOptions(boxesVariables, CATEGORY_MAP, false);

export const BoxesSelectors = ({ selectCallback, buttonOptions, sizeOptions, theme }) => {
  return (
    <>
      <Accordion size="mini" rounded="rounded-lg" accordion chevronPlacement="right">
        {Object.keys(boxesDefaultVariables).map((_val, _key) => {
          return (
            <Panel title={capitalizeFirstLetter(_val)} key={_key}>
              {Object.keys(boxesDefaultVariables[_val]).map((_val2, _key2) => {
                return (
                  <AssetOption
                    assetGroupVars={_val}
                    assetVar={_val2}
                    selectCallback={selectCallback}
                    assetOptions={buttonOptions}
                    assetDefaultVariables={boxesDefaultVariables}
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

export const buildBoxesStyles = (boxesOptions) => {
  let _returnString = '';
  Object.keys(boxesOptions).forEach((_val) => {
    _returnString += `
${_val}: ${boxesOptions[_val]};`;
  });
  _returnString;
  return `
.custom-theme [data-epo='epo-checkbox-40x'],
.custom-theme [data-epo='epo-radio-40x'],
.custom-theme [data-epo='epo-toggle-40x'],
.custom-theme [data-epo='epo-data-tree-40x'],
.custom-theme [data-epo='epo-data-table-40x'],
.custom-theme .p-datatable-40x,
.custom-theme .p-treetable-40x,
.custom-theme ::part(epo-checkbox-40x),
.custom-theme ::part(epo-radio-40x),
.custom-theme ::part(epo-toggle-40x),
.custom-theme ::part(epo-table-40x),
.custom-theme ::part(p-datatable-40x),
.custom-theme ::part(p-treetable-40x) { ${_returnString}
}
@media screen and (min-width: 1600px) {
.custom-theme [data-epo='epo-checkbox-40x'],
.custom-theme [data-epo='epo-radio-40x'],
.custom-theme [data-epo='epo-toggle-40x'],
.custom-theme [data-epo='epo-data-tree-40x'],
.custom-theme [data-epo='epo-data-table-40x'],
.custom-theme .p-datatable-40x,
.custom-theme .p-treetable-40x,
.custom-theme ::part(epo-checkbox-40x),
.custom-theme ::part(epo-radio-40x),
.custom-theme ::part(epo-toggle-40x),
.custom-theme ::part(epo-table-40x),
.custom-theme ::part(p-datatable-40x),
.custom-theme ::part(p-treetable-40x) { ${_returnString}
}
}`;
};

import React from 'react';
import { Accordion } from '../../Components/Accordion';
import { Panel } from '../../Components/Panel';
import { capitalizeFirstLetter } from './theme.designer.utils';
import { AssetOption } from './theme.designer.utils.assets';
import { feedbackVariables } from './css-variables/components/feedback';
import { buildVariableDropdownOptions } from './utils';
import { type CategoryMap } from './types';

const CATEGORY_MAP: CategoryMap = {
  // Single string → partial match (key includes this word)
  typography: 'text',
  borders: 'border',
  iconography: 'icon',

  // Array: exact prefix match (key starts with one of these)
  spacing: [
    '--epods--feedback-body-padding-topBottom',
    '--epods--feedback-body-padding-rightLeft',
    '--epods--feedback-title-margin',
    '--epods--feedback-link-padding',
  ],
  sizing: ['--epods--feedback-height'],
  others: ['--epods--feedback-align-items', '--epods--feedback-title-diaplay-mode'],
};

export const feedbackDefaultVariables = buildVariableDropdownOptions(feedbackVariables, CATEGORY_MAP, false);

export const FeedbackSelectors = ({ selectCallback, buttonOptions, sizeOptions }) => {
  return (
    <>
      <Accordion size="mini" rounded="rounded-lg" accordion chevronPlacement="right">
        {Object.keys(feedbackDefaultVariables).map((_val, _key) => {
          return (
            <Panel title={capitalizeFirstLetter(_val)} key={_key}>
              {Object.keys(feedbackDefaultVariables[_val]).map((_val2, _key2) => {
                return (
                  <AssetOption
                    assetGroupVars={_val}
                    assetVar={_val2}
                    selectCallback={selectCallback}
                    assetOptions={buttonOptions}
                    assetDefaultVariables={feedbackDefaultVariables}
                    sizeOptions={sizeOptions}
                    theme={'01'}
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

export const buildFeedbackStyles = (feedbackOptions) => {
  let _returnString = '';
  Object.keys(feedbackOptions).forEach((_val) => {
    _returnString += `
${_val}: ${feedbackOptions[_val]};`;
  });
  _returnString;
  return `
.custom-theme [data-epo='epo-feedback-40x'],
.custom-theme ::part(epo-feedback-40x) { ${_returnString}
}
@media screen and (min-width: 1600px) {
.custom-theme [data-epo='epo-feedback-40x'],
.custom-theme ::part(epo-feedback-40x) { ${_returnString}
}
}`;
};

import React, { useEffect, useState } from 'react';
import { Label } from '../../Components/Typography';
import { Input } from '../../Components/Input';
import { MIcon } from '../../Components/Icon';
import { Button } from '../../Components/Button';
import { Accordion } from '../../Components/Accordion';
import { Panel } from '../../Components/Panel';
import { sizeVariables } from './css-variables/primitives';
import { buildVariableDropdownOptions } from './utils';

const CATEGORY_MAP: Record<string, string> = {
  'font-size': 'font-size',
  'line-height': 'line-height',
  'space-inset': 'space-inset',
  'border-radius': 'border-radius',
  icons: 'icon',
};

export const sizesNeutralDefaultVariables = buildVariableDropdownOptions(sizeVariables, CATEGORY_MAP);

const capitalizeFirstLetter = (string) => {
  return string.charAt(0).toUpperCase() + string.slice(1);
};

const SizeOption = ({ assetGroupVars, assetVar, selectCallback, sizeOptions }) => {
  const [inputValue, setInputValue] = useState<any>();

  useEffect(() => {
    //setInputValue(sizesNeutralDefaultVariables[assetGroupVars][assetVar].id)
    setInputValue(sizeOptions[assetVar]);
  }, []);

  const handleInputValue = (e) => {
    setInputValue(e.target.value);
    selectCallback && selectCallback(e.target.value, assetVar);
  };
  const handleReset = (e) => {
    setInputValue(sizesNeutralDefaultVariables[assetGroupVars][assetVar].id);
    selectCallback && selectCallback(sizesNeutralDefaultVariables[assetGroupVars][assetVar], assetVar);
  };

  return (
    <div className="d-flex flex-column gap-s w-100 pb-s2">
      <Label>{capitalizeFirstLetter(assetVar.replace('--epods--', '').split('-').join(' '))}</Label>
      <div className="d-flex gap-s w-100">
        <div className="flex-grow-1">
          <Input value={inputValue} onChange={handleInputValue} />
        </div>
        <Button
          theme="secondary"
          className=""
          startEnhancer={<MIcon icon="undo" size="small" />}
          onClick={handleReset}
          title="undo"
        />
      </div>
      {}
    </div>
  );
};

export const SizesSelectors = ({ selectCallback, sizeOptions }) => {
  return (
    <>
      <Accordion size="compact" rounded="rounded-sm" accordion chevronPlacement="right">
        {Object.keys(sizesNeutralDefaultVariables).map((_val, _key) => {
          return (
            <Panel title={capitalizeFirstLetter(_val)} key={_key} hideShadow>
              {Object.keys(sizesNeutralDefaultVariables[_val]).map((_val2, _key2) => {
                return (
                  <SizeOption
                    assetGroupVars={_val}
                    assetVar={_val2}
                    selectCallback={selectCallback}
                    sizeOptions={sizeOptions}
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

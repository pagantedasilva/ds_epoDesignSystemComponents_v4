import React, { useState } from 'react';

import { Radio } from '../../Radio';
import { RadioGroup } from '../../Radio-group';
import { Checkbox } from '../../Checkbox';

export default {
  title: 'Forms/RadioGroup/Nested Checkboxes Group',
  id: 'forms-radiogroup-nested-checkboxes-group',
};

export const NestedCheckBoxes = () => {
  const [radioValue, setRadioValue] = useState<'standard' | 'non-standard' | 'no-search'>('standard');
  const [nonUnity, setNonUnity] = useState(false);
  const [incomplete, setIncomplete] = useState(false);
  const [nonUnityType, setNonUnityType] = useState<'' | 'initial' | 'direct-final'>('');
  const [r62, setR62] = useState(false);

  const isNonStandard = radioValue === 'non-standard';
  const nonUnityRadiosEnabled = isNonStandard && nonUnity;
  const r62Enabled = nonUnityRadiosEnabled && nonUnityType === 'initial';

  return (
    <div>
      {/* Root group */}
      <RadioGroup
        name="searchType"
        value={radioValue}
        onChange={(e) => setRadioValue(e.target.value as typeof radioValue)}
      >
        <Radio value="standard">Standard</Radio>
        <Radio value="non-standard">Non-Standard</Radio>
      </RadioGroup>

      {/* Non-Standard subtree */}
      <div style={{ marginLeft: 40 }}>
        <Checkbox
          value="non-unity"
          checked={nonUnity}
          onChange={(e) => {
            e.stopPropagation();
            const checked = e.target.checked;
            setNonUnity(checked);
            if (!checked) {
              setNonUnityType('');
              setR62(false);
            }
          }}
          disabled={!isNonStandard}
        >
          Non-Unity
        </Checkbox>

        {/* Inside Radio Level - Non-Unity */}
        <div style={{ marginLeft: 40 }}>
          <RadioGroup
            name="nonUnityType"
            value={nonUnityType}
            onChange={(e) => {
              e.stopPropagation();
              setNonUnityType(e.target.value as typeof nonUnityType);
            }}
          >
            <Radio value="initial" disabled={!nonUnityRadiosEnabled}>
              Initial, i.e. the Applicant is Asked to Pay Additional Fees
            </Radio>

            <div style={{ marginLeft: 40 }}>
              <Checkbox
                value="r62"
                checked={r62}
                onChange={(e) => {
                  e.stopPropagation();
                  setR62(e.target.checked);
                }}
                disabled={!r62Enabled}
              >
                R62a/63 invitation with reasoning was included...
              </Checkbox>
            </div>

            <Radio value="direct-final" disabled={!nonUnityRadiosEnabled}>
              Direct Final, i.e. the Applicant is not Asked to Pay Additional Fees
            </Radio>
          </RadioGroup>
        </div>

        <Checkbox
          value="incomplete"
          checked={incomplete}
          onChange={(e) => {
            e.stopPropagation();
            setIncomplete(e.target.checked);
          }}
          disabled={!isNonStandard}
        >
          Incomplete (Rule 62a/Rule)
        </Checkbox>
      </div>

      <RadioGroup
        name="searchType"
        value={radioValue}
        onChange={(e) => setRadioValue(e.target.value as typeof radioValue)}
      >
        <Radio value="no-search">No Search</Radio>
      </RadioGroup>
    </div>
  );
};

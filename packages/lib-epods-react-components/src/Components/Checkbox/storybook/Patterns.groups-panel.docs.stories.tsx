import React, { useState } from 'react';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';
import { Checkbox } from '..';
import { StatefulPanel } from '../../Panel';

export default {
  title: 'Forms/Checkbox/Patterns/Nested Groups With Panels',
  component: Checkbox,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

export const NestedGroupsWithPanels = () => {
  const [checkboxes, setCheckboxes] = useState({
    checkA1: false,
    checkB1: true,
    checkA2: false,
    checkB2: true,
  });

  const handleCheckboxChange = (name: keyof typeof checkboxes) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setCheckboxes((prev) => ({
      ...prev,
      [name]: e.target.checked,
    }));
  };

  const handleParentCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setCheckboxes({
      checkA1: checked,
      checkB1: checked,
      checkA2: checked,
      checkB2: checked,
    });
  };

  const handleSubParentCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setCheckboxes({
      ...checkboxes,
      checkA2: checked,
      checkB2: checked,
    });
  };

  const allChecked = checkboxes.checkA1 && checkboxes.checkB1 && checkboxes.checkA2 && checkboxes.checkB2;
  const isIndeterminate = checkboxes.checkA1 || checkboxes.checkB1 || checkboxes.checkA2 || checkboxes.checkB2;

  return (
    <div style={{ width: '400px' }}>
      <StatefulPanel
        hideSeparator
        hideShadow
        hideBorder
        size="mini"
        initialState={{ expanded: true }}
        title={
          <div className="w-100" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
            <Checkbox
              onFocus={(e) => e.stopPropagation()}
              className="w-100"
              aria-label="Checkbox label"
              onChange={handleParentCheckboxChange}
              isIndeterminate={isIndeterminate && !allChecked}
              checked={allChecked}
            >
              Parent Checkbox label
            </Checkbox>
          </div>
        }
      >
        <div className="pl-s ml-l">
          <Checkbox
            className="mb-xs"
            aria-label="Checkbox label"
            checked={checkboxes.checkA1}
            onChange={handleCheckboxChange('checkA1')}
          >
            First option
          </Checkbox>
          <Checkbox aria-label="Checkbox label" checked={checkboxes.checkB1} onChange={handleCheckboxChange('checkB1')}>
            Second option
          </Checkbox>
        </div>
        <div className="ml-l">
          <StatefulPanel
            hideSeparator
            hideShadow
            hideBorder
            size="mini"
            initialState={{ expanded: true }}
            title={
              <div className="w-100" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
                <Checkbox
                  onFocus={(e) => e.stopPropagation()}
                  className="w-100"
                  aria-label="Checkbox label"
                  onChange={handleSubParentCheckboxChange}
                  isIndeterminate={checkboxes.checkA2 || checkboxes.checkB2}
                  checked={checkboxes.checkA2 && checkboxes.checkB2}
                >
                  Second parent checkbox label
                </Checkbox>
              </div>
            }
          >
            <div className="pl-s ml-l">
              <Checkbox
                className="mb-xs"
                aria-label="Checkbox label"
                checked={checkboxes.checkA2}
                onChange={handleCheckboxChange('checkA2')}
              >
                Third option
              </Checkbox>
              <Checkbox
                aria-label="Checkbox label"
                checked={checkboxes.checkB2}
                onChange={handleCheckboxChange('checkB2')}
              >
                Fourth option
              </Checkbox>
            </div>
          </StatefulPanel>
        </div>
      </StatefulPanel>
    </div>
  );
};

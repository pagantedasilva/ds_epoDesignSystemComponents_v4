import React from 'react';
import { useStyletron } from '../../../Themes';
import { Checkbox } from '../index';
import { FormControl, FormControlLabel, FormControlTooltip } from '../../FormControl';

export default {
  title: 'Forms/Checkbox',
  component: Checkbox,
};

export const CheckboxGroup = () => {
  const [css] = useStyletron();
  const [checkboxes, setCheckboxes] = React.useState({
    first: false,
    second: false,
    third: false,
    fourth: false,
    fifth: false,
  });

  const handleCheckboxChange = (name: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setCheckboxes({ ...checkboxes, [name]: event.target.checked });
  };

  return (
    <div
      className={css({
        display: 'grid',
        gridTemplateColumns: 'repeat(2, min-content)',
        gap: '16px',
      })}
    >
      <h6 className="display-h6 m-0">Vertical</h6>
      <FormControl label="Label" caption="Helper message">
        <div>
          <Checkbox checked={checkboxes.first} onChange={handleCheckboxChange('first')}>
            Checkbox Item
          </Checkbox>
          <Checkbox checked={checkboxes.second} onChange={handleCheckboxChange('second')}>
            Checkbox Item
          </Checkbox>
          <Checkbox checked={checkboxes.third} onChange={handleCheckboxChange('third')}>
            Checkbox Item
          </Checkbox>
          <Checkbox checked={checkboxes.fourth} onChange={handleCheckboxChange('fourth')}>
            Checkbox Item
          </Checkbox>
          <Checkbox checked={checkboxes.fifth} onChange={handleCheckboxChange('fifth')}>
            Checkbox Item
          </Checkbox>
        </div>
      </FormControl>
      <h6 className="display-h6 m-0">Horizontal</h6>
      <FormControl label="Label" caption="Helper message">
        <div
          className={css({
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 'var(--epods--space-inset-m2)',
          })}
        >
          <Checkbox checked={checkboxes.first} onChange={handleCheckboxChange('first')}>
            Checkbox Item
          </Checkbox>
          <Checkbox checked={checkboxes.second} onChange={handleCheckboxChange('second')}>
            Checkbox Item
          </Checkbox>
          <Checkbox checked={checkboxes.third} onChange={handleCheckboxChange('third')}>
            Checkbox Item
          </Checkbox>
          <Checkbox checked={checkboxes.fourth} onChange={handleCheckboxChange('fourth')}>
            Checkbox Item
          </Checkbox>
          <Checkbox checked={checkboxes.fifth} onChange={handleCheckboxChange('fifth')}>
            Checkbox Item
          </Checkbox>
        </div>
      </FormControl>
    </div>
  );
};

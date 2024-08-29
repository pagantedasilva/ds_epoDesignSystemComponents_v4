import React from 'react';
import { MIcon } from '../../../../../lib-epods-react-components/src/Components/Icon/index';
import { Checkbox } from '../index';
import { CheckboxProps } from '../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Forms/Checkbox',
  component: Checkbox,
  argTypes: argTypes,
};

export const PlaygroundLite = ({ ...args }: CheckboxProps) => {
  const [value, setValue] = React.useState(false);
  const checkboxErrorDescription = () => (
    <div className="d-flex align-items-center">
      <MIcon icon="error" size="12px" />
      <div className="ml-xs">Warning</div>
    </div>
  );

  return (
    <div
      className="p-m my-0"
      style={{
        width: 'fit-content',
      }}
    >
      <Checkbox
        {...args}
        {...((args.error || args.isError) && {
          description: checkboxErrorDescription(),
        })}
        checked={value}
        onChange={(e: any) => {
          setValue(e.target.checked);
        }}
      >
        {args.text}
      </Checkbox>
    </div>
  );
};

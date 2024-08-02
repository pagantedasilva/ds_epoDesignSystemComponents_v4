import React from 'react';
import { MIcon } from '../../../../../lib-epods-react-components/src/Components/Icon/index';
import { useStyletron } from '../../../Themes/index';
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
  const [useCss] = useStyletron();

  const checkboxErrorDescription = () => (
    <div
      className={useCss({
        marginTop: '4px',
        display: 'flex',
        flexDirection: 'row',
        color: 'var(--epods--color-signal-error-border)',
      })}
    >
      <MIcon
        className={useCss({
          alignSelf: 'center',
          fontSize: '12px',
          display: 'flex',
          textAlign: 'center',
          flexDirection: 'row',
          alignItems: 'center',
          alignContent: 'center',
        })}
        icon="error"
        size="x-small"
      />
      <div className={useCss({ paddingLeft: '6px', alignSelf: 'center', fontSize: '12px' })}>Warning</div>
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

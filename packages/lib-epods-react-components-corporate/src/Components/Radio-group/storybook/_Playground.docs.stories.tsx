import React from 'react';
import { Radio } from '../../Radio';
import { RadioGroup } from '../index';
import { RadioGroupProps } from '../types';
import { argTypes } from './config/argTypes';
import { useStyletron } from '@epo/epods-react-components';
import { MIcon } from '@epo/epods-react-components/src/Components/Icon';

export default {
  title: 'Forms/RadioGroup',
  component: RadioGroup,
  argTypes: argTypes,
};

export const Playground = ({ size, ...args }: RadioGroupProps) => {
  const [value, setValue] = React.useState('1');
  const [useCss] = useStyletron();
  const radioHandler = (e: any) => {
    setValue(e.target.value);
  };

  const radioButtonErrorDescription = () => (
    <div
      className={useCss({
        marginLeft: '2px',
        marginTop: '8px',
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
    <div className="p-m">
      <RadioGroup {...args} name="option" value={args.value || value} size={size} onChange={radioHandler}>
        <Radio
          value="1"
          description={args.error ? radioButtonErrorDescription() : 'Correct description 1'}
          overrides={
            args.error
              ? {}
              : {
                  Description: {
                    style: {
                      marginLeft: '2px',
                      marginTop: '8px',
                    },
                  },
                }
          }
        >
          {'Medium label. Medium label.'}
        </Radio>
        <Radio
          value="2"
          description={args.error ? radioButtonErrorDescription() : 'Correct description 2'}
          overrides={
            args.error
              ? {}
              : {
                  Description: {
                    style: {
                      marginLeft: '2px',
                      marginTop: '8px',
                    },
                  },
                }
          }
        >
          {'Medium label'}
        </Radio>
      </RadioGroup>
    </div>
  );
};

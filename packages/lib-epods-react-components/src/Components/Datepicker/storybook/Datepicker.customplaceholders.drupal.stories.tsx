import React from 'react';
import { FormControl } from '../../Form-control';
import { Datepicker } from '../..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';

export default {
  title: 'Drupal/Forms/Datepicker/CustomPlaceholders',
  component: Datepicker,
  parameters: {
    epo: 'drupal-playground',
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

export const Example = () => {
  const [value, setValue] = React.useState([]);
  const ref = React.useRef();

  React.useEffect(() => {
    setValue([new Date()]);
  }, []);

  const myOnChange = ({ date }: any) => {
    setValue(Array.isArray(date) ? date : [date]);
  };
  return (
    <div
      className="p-xs my-0"
      style={{
        width: '400px',
        height: '450px',
      }}
    >
      <FormControl label={'label'} caption={() => 'caption'}>
        <Datepicker
          range
          monthsShown={2}
          onChange={myOnChange}
          value={value}
          mountNode={ref.current}
          overrides={{
            Input: {
              props: {
                placeholder: 'dd.mm.yyyy',
              },
            },
          }}
        />
      </FormControl>
      <span ref={ref}></span>
    </div>
  );
};

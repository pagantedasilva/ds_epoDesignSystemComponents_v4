import React from 'react';
import { FormControl } from '../../Form-control';
import { Datepicker } from '../..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';

export default {
  title: 'Drupal/Forms/Datepicker/MinMaxDates',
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
      source: {
        type: 'code',
        code: `export const MinMaxDates = () => {
	const [value, setValue] = React.useState([]);
	const minDate = new Date(new Date().getFullYear(), new Date().getMonth(), 3);
	const maxDate = new Date(new Date().getFullYear(), new Date().getMonth(), 28);
	return (
		<div data-epo="epo-datepicker">
			<FormControl label={'label'} caption={() => 'caption'}>
				<Datepicker
					{...args}
					minDate={minDate}
					maxDate={maxDate}
					//@ts-ignore
					value={value}
					//@ts-ignore
					onChange={({ date }) => setValue(Array.isArray(date) ? date : [date])}
				/>
			</FormControl>
		</div>
	);
};`,
      },
    },
  },
};

export const Example = () => {
  const [value, setValue] = React.useState([]);
  const minDate = new Date(new Date().getFullYear(), new Date().getMonth(), 3);
  const maxDate = new Date(new Date().getFullYear(), new Date().getMonth(), 28);

  const ref = React.useRef();

  React.useEffect(() => {
    setValue([new Date()]);
  }, []);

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
          minDate={minDate}
          maxDate={maxDate}
          //@ts-ignore
          value={value}
          //@ts-ignore
          onChange={({ date }) => setValue(Array.isArray(date) ? date : [date])}
          mountNode={ref.current}
        />
      </FormControl>
      <span ref={ref}></span>
    </div>
  );
};

import React from 'react';
import { FormControl } from '../../Form-control';
import { Datepicker } from '../..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';

export default {
  title: 'Forms/Datepicker/Behaviours/Exclude Dates',
  component: Datepicker,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        type: 'code',
        code: `export const ExcludeDates = () => {
	const [value, setValue] = React.useState([]);
	const excludeDates = [getNDaysFromNow(1), getNDaysFromNow(2), getNDaysFromNow(-1), getNDaysFromNow(-2)];

	const getNDaysFromNow = (n: number = 1): Date => {
		var nDaysFromNow = new Date(new Date().valueOf());
		nDaysFromNow.setDate(nDaysFromNow.getDate() + n);
		return nDaysFromNow;
	};

	return (
		<div data-epo="epo-datepicker">
			<FormControl label={'Exclude dates'}>
				<Datepicker
					excludeDates={excludeDates}
					value={value}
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

export const ExcludeDates = () => {
  const [value, setValue] = React.useState([]);
  const ref = React.useRef();

  const getNDaysFromNow = (n: number = 1): Date => {
    var nDaysFromNow = new Date(new Date().valueOf());
    nDaysFromNow.setDate(nDaysFromNow.getDate() + n);
    return nDaysFromNow;
  };
  const excludeDates = [getNDaysFromNow(1), getNDaysFromNow(2), getNDaysFromNow(-1), getNDaysFromNow(-2)];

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
      <FormControl label={'Exclude dates'}>
        <Datepicker
          excludeDates={excludeDates}
          value={value}
          onChange={({ date }) => setValue(Array.isArray(date) ? date : [date])}
          mountNode={ref.current}
        />
      </FormControl>
      <span ref={ref}></span>
    </div>
  );
};

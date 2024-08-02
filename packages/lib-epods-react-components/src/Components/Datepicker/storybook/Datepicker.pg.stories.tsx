import React from 'react';
import { FormControl } from '../../Form-control';
import { Datepicker } from '../..';
import { IPropTypes } from './DatepickerDoc';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';

export default {
  title: 'Drupal/Forms/Datepicker',
  component: Datepicker,
  argTypes: {
    'aria-label': { table: { disable: true } },
    'aria-describedby': { table: { disable: true } },
    'aria-labelledby': { table: { disable: true } },
    displayValueAtRangeIndex: { table: { disable: true } },
    formatDisplayValue: { table: { disable: true } },
    disabled: { table: { category: 'Theme and layout' } },
    readonly: { table: { category: 'Theme and layout' } },
    positive: { table: { category: 'Theme and layout' } },
    error: { table: { category: 'Theme and layout' } },
    size: {
      table: { category: 'Theme and layout' },
      control: { type: 'radio', options: ['mini', 'compact', 'default', 'large'] },
      defaultValue: 'default',
    },
    range: { table: { category: 'Theme and layout' }, control: { type: 'boolean' } },
    clearable: { table: { category: 'Theme and layout' } },
    excludeDates: { table: { disable: true } },
    filterDate: { table: { disable: true } },
    formatString: { table: { category: 'Theme and layout' } },
    highlightDate: { table: { disable: true } },
    includesDates: { table: { disable: true } },
    locale: { table: { disable: true } },
    mask: { table: { disable: true } },
    maxDate: { table: { disable: true } },
    minDate: { table: { disable: true } },
    mountNode: { table: { disable: true } },
    monthsShown: { table: { category: 'Theme and layout' }, control: { type: 'number' } },
    onChange: { table: { disable: true } },
    onDayClick: { table: { disable: true } },
    onDayMouseLeave: { table: { disable: true } },
    onDayMouseOver: { table: { disable: true } },
    onMonthChange: { table: { disable: true } },
    onYearChange: { table: { disable: true } },
    onClose: { table: { disable: true } },
    orientation: { table: { disable: true } },
    peekNextMonth: { table: { disable: true } },
    quickSelect: { table: { disable: true } },
    quickSelectOptions: { table: { disable: true } },
    timeSelectEnd: { table: { disable: true } },
    timeSelectStart: { table: { disable: true } },
    trapTabbing: { table: { disable: true } },
    value: { table: { disable: true } },
    placeholder: { table: { disable: true } },
    required: { table: { disable: true } },
    // -----------------------------------
    id: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    name: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    'input-props': { table: { disable: true } },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};

export const PlaygroundLite = ({ size, formatString, ...args }: IPropTypes) => {
  const [value, setValue] = React.useState([]);
  const ref = React.useRef();

  React.useEffect(() => {
    setValue([new Date()]);
  }, []);

  const maxDate = new Date(new Date().getFullYear(), +new Date().getMonth() + 1, new Date().getDay());
  return (
    <div
      className="p-xs my-0"
      style={{
        width: '400px',
        height: '450px',
      }}
    >
      <FormControl
        label={
          <>
            Datepicker: <span className="regular">(optional)</span>
          </>
        }
        caption={() => 'caption'}
        size={size}
      >
        <Datepicker
          id="dtp-001"
          {...args}
          size={size}
          //autoFocusCalendar
          trapTabbing
          //minDate={minDate}
          maxDate={maxDate}
          value={value}
          formatString={formatString}
          //@ts-ignore
          onChange={({ date }) => {
            //@ts-ignore
            setValue(Array.isArray(date) ? date : [date]);
            console.log('changed');
          }}
          mountNode={ref.current}
          readOnly
        />
      </FormControl>
      <span ref={ref}></span>
    </div>
  );
};

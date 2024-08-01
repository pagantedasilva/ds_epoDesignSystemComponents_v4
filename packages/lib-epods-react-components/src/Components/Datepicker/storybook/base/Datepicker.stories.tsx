import * as React from 'react';
import { FormControl } from '../../../Form-control';
//import { Datepicker } from '../..';
import { Datepicker, IPropTypes } from './DatepickerDoc';
import nl from 'date-fns/locale/nl';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../../Utilities/types/SharedProps';
import { Textarea } from '../../../Textarea';
import { Button } from '../../../Button';
import { Datepicker as _Datepicker } from '../..';
import { useStyletron } from '../../../../Themes';
import { Datepicker as BaseDatepicker } from '../../base';

export default {
  title: 'Form/Datepicker',
  component: Datepicker,
  argTypes: {
    'aria-label': { table: { disable: true } },
    'aria-describedby': { table: { disable: true } },
    'aria-labelledby': { table: { disable: true } },
    displayValueAtRangeIndex: { table: { disable: true } },
    formatDisplayValue: { table: { disable: true } },
    disabled: { table: { category: 'Theme and layout' } },
    positive: { table: { category: 'Theme and layout' } },
    error: { table: { category: 'Theme and layout' } },
    size: { table: { category: 'Theme and layout' } },
    range: { table: { category: 'Theme and layout' } },
    clearable: { table: { category: 'Theme and layout' } },
    excludeDates: { table: { category: 'Control' } },
    filterDate: { table: { category: 'Control' } },
    formatString: { table: { category: 'Theme and layout' } },
    highlightDate: { table: { category: 'Theme and layout' } },
    includesDates: { table: { category: 'Control' } },
    locale: { table: { category: 'Theme and layout' } },
    mask: { table: { category: 'Theme and layout' } },
    maxDate: { table: { category: 'Control' } },
    minDate: { table: { category: 'Control' } },
    mountNode: { table: { category: 'Control' } },
    monthsShown: { table: { category: 'Theme and layout' } },
    onChange: { table: { category: 'Events' } },
    onDayClick: { table: { category: 'Events' } },
    onDayMouseLeave: { table: { category: 'Events' } },
    onDayMouseOver: { table: { category: 'Events' } },
    onMonthChange: { table: { category: 'Events' } },
    onYearChange: { table: { category: 'Events' } },
    onClose: { table: { category: 'Events' } },
    orientation: { table: { disable: true } },
    peekNextMonth: { table: { disable: true } },
    quickSelect: { table: { disable: true } },
    quickSelectOptions: { table: { disable: true } },
    timeSelectEnd: { table: { disable: true } },
    timeSelectStart: { table: { disable: true } },
    trapTabbing: { table: { disable: true } },
    value: { table: { category: 'Control' } },
    placeholder: { table: { category: 'Theme and layout' } },
    required: { table: { category: 'Theme and layout' } },
    ...getStorybookBaseTableConfig,
    id: { table: { category: 'Input item properties' } },
    name: { table: { category: 'Input item properties' } },
    ...getStorybookFormTableConfig,
  },
  parameters: {
    actions: {
      //argTypesRegex: '^on.*',
      //handles: ['mouseover', 'click .btn'],
    },
    docs: {
      source: {
        // type: 'code' // It shows all code of story not only the button definition
      },
      description: {
        component: '',
      },
    },
  },
};

export const Info = (args: IPropTypes) => {
  const [value, setValue] = React.useState([]);
  const ref = React.useRef();

  React.useEffect(() => {
    setValue([new Date()]);
  }, []);

  return (
    <div style={{ width: '400px' }}>
      <FormControl
        label={
          <>
            Datepicker: <span className="regular">(optional)</span>
          </>
        }
        caption={() => 'caption'}
      >
        <Datepicker
          {...args}
          clearable
          trapTabbing
          value={value}
          //@ts-ignore
          onChange={({ date }) => {
            //@ts-ignore
            setValue(Array.isArray(date) ? date : [date]);
          }}
          mountNode={ref.current}
        />
      </FormControl>
      <span ref={ref}></span>
    </div>
  );
};

export const Disabled = (args: IPropTypes) => {
  const [value, setValue] = React.useState([new Date()]);

  return (
    <div>
      <FormControl disabled label={'label'} caption={() => 'caption'}>
        <Datepicker {...args} value={value} onChange={({ date }) => setValue(Array.isArray(date) ? date : [date])} />
      </FormControl>
    </div>
  );
};

export const RangePlaceholder = (args: IPropTypes) => {
  const [value, setValue] = React.useState([new Date()]);

  return (
    <div>
      <FormControl label={'label'} caption={() => 'caption'}>
        <_Datepicker
          {...args}
          range
          overrides={{
            Input: {
              props: {
                placeholder: 'dd.mm.yyyy',
              },
            },
          }}
          value={value}
          onChange={({ date }) => setValue(Array.isArray(date) ? date : [date])}
        />
      </FormControl>
    </div>
  );
};

export const Error = (args: IPropTypes) => {
  const [value, setValue] = React.useState([new Date()]);
  const ref = React.useRef();

  return (
    <div>
      <FormControl error label={'label'} caption={() => 'caption'}>
        <Datepicker
          {...args}
          value={value}
          onChange={({ date }) => setValue(Array.isArray(date) ? date : [date])}
          mountNode={ref.current}
        />
      </FormControl>
      <span ref={ref}></span>
    </div>
  );
};

export const Positive = (args: IPropTypes) => {
  const [value, setValue] = React.useState([new Date()]);
  const ref = React.useRef();

  return (
    <div>
      <FormControl positive label={'label'} caption={() => 'caption'}>
        <Datepicker
          {...args}
          value={value}
          onChange={({ date }) => setValue(Array.isArray(date) ? date : [date])}
          mountNode={ref.current}
        />
      </FormControl>
      <span ref={ref}></span>
    </div>
  );
};

export const Clearable = (args: IPropTypes) => {
  const [value, setValue] = React.useState([new Date()]);
  const ref = React.useRef();

  return (
    <div>
      <FormControl label={'label'} caption={() => 'caption'}>
        <Datepicker
          {...args}
          value={value}
          clearable
          onChange={({ date }) => setValue(Array.isArray(date) ? date : [date])}
          mountNode={ref.current}
        />
      </FormControl>
      <span ref={ref}></span>
    </div>
  );
};

export const MinMaxDates = (args: IPropTypes) => {
  const [value, setValue] = React.useState([]);
  const minDate = new Date(new Date().getFullYear(), new Date().getMonth(), 3);
  const maxDate = new Date(new Date().getFullYear(), new Date().getMonth(), 28);

  const ref = React.useRef();

  return (
    <div>
      <FormControl label={'label'} caption={() => 'caption'}>
        <Datepicker
          {...args}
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

const getNDaysFromNow = (n: number = 1): Date => {
  var nDaysFromNow = new Date(new Date().valueOf());
  nDaysFromNow.setDate(nDaysFromNow.getDate() + n);
  return nDaysFromNow;
};

export const WithExcludeDates = (args: IPropTypes) => {
  const [value, setValue] = React.useState([]);
  const excludeDates = [getNDaysFromNow(1), getNDaysFromNow(2), getNDaysFromNow(-1), getNDaysFromNow(-2)];

  const ref = React.useRef();

  return (
    <div data-epo="epo-datepicker">
      <FormControl label={'label'} caption={() => 'caption'}>
        <Datepicker
          {...args}
          excludeDates={excludeDates}
          value={value}
          // @ts-ignore
          onChange={({ date }) => setValue(Array.isArray(date) ? date : [date])}
          mountNode={ref.current}
        />
      </FormControl>
      <span ref={ref}></span>
    </div>
  );
};

export const Range = (args: IPropTypes) => {
  const [value, setValue] = React.useState([]);

  const ref = React.useRef();
  const myOnChange = ({ date }: any) => {
    console.log('date', date);
    setValue(Array.isArray(date) ? date : [date]);
  };

  return (
    <div data-test="datePicker">
      <FormControl label={'label'} caption={() => 'caption'}>
        <Datepicker
          formatString="EEEE, MMMM dd yyyy"
          range
          monthsShown={2}
          onChange={myOnChange}
          value={value}
          mountNode={ref.current}
        />
      </FormControl>
      <span ref={ref}></span>
    </div>
  );
};

export const RefOverrides = (args: IPropTypes) => {
  const myRef = React.createRef();
  const [value, setValue] = React.useState('');
  const [dvalue, setDValue] = React.useState([new Date()]);

  const myOnChange = ({ date }: any) => {
    setDValue(Array.isArray(date) ? date : [date]);
  };
  const [css, theme] = useStyletron();

  const f = function (k: any, v: any) {
    return k && v && typeof v !== 'number' ? '' + v : v;
  };

  return (
    <div>
      <div
        style={{
          width: '600px',
          padding: '16px',
        }}
      >
        <Datepicker
          {...args}
          // ref={myRef}
          overrides={{
            Input: {
              props: {
                overrides: {
                  Root: {
                    style: {
                      height: '64px',
                    },
                  },
                },
              },
            },
          }}
          onChange={myOnChange}
          value={dvalue}
        />
      </div>
      <div className="m-xl p-l border rounded">
        <Button
          className="mb-l"
          onClick={() => {
            setValue('Check console log \n -------------------------\n\n ' + JSON.stringify(myRef, f, 4));
            console.log('myRef :: ', myRef);
          }}
        >
          Press to get the REF
        </Button>
        <FormControl label="Ref result">
          <Textarea id="ref" readOnly value={value} className={`mb-l ${css({ minHeight: '200px' })}`}></Textarea>
        </FormControl>

        <FormControl label="Override">
          <Textarea
            id="override"
            readOnly
            className={css({ minHeight: '300px' })}
            value={JSON.stringify(
              {
                Input: {
                  props: {
                    overrides: {
                      Root: {
                        style: {
                          height: '64px',
                        },
                      },
                    },
                  },
                },
              },
              null,
              4
            )}
          ></Textarea>
        </FormControl>
      </div>
    </div>
  );
};

export const BaseComponent = (args: IPropTypes) => {
  const [value, setValue] = React.useState([new Date()]);

  return (
    <FormControl label={'Baseweb datepicker with DS styling on it (no custom logic)'} caption={() => 'Select a date'}>
      <BaseDatepicker
        {...args}
        size="compact"
        value={value}
        onChange={({ date }) => setValue(Array.isArray(date) ? date : [date])}
        clearable
      />
    </FormControl>
  );
};

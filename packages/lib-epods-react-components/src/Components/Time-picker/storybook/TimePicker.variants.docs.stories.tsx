import { TimePicker } from '..';
import { TimePickerProps } from '../types';
import React, { useState, Key } from 'react';
import { Select } from '../../Select';
import { Label } from '../../Typography';
import { Value } from '../../Select/types';
import { Input } from '../../Input';
import { Tooltip } from '../../Tooltip';
import { Button } from '../../Button';

export default {
  title: 'Forms/TimePicker/Variants',
  component: TimePicker,
};

const TimePickerTemplate = ({
  labelText,
  key,
  style = { maxHeight: '100px' },
  wrapperProps,
  ...rest
}: TimePickerProps & {
  labelText: string;
  key?: Key;
  style?: React.CSSProperties;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
}) => (
  <div style={style} className="w-100 pb-s" key={key} {...wrapperProps}>
    <Label className="mb-s">{labelText}</Label>
    <TimePicker {...rest} />
  </div>
);

export const TimeZone = () => {
  const timeZoneList = ['CET', 'CEST', 'CKT', 'EST', 'CDT', 'BST'];

  const [selectValue, setSelectValue] = useState<Value>();
  const [timezone, setTimezone] = useState<string>(timeZoneList[0]);

  return (
    <div className="d-flex flex-column p-l" style={{ maxWidth: '400px' }}>
      <TimePickerTemplate labelText={`Current time zone: ${timezone}`} timeZoneLabel={timezone} />
      <Select
        options={timeZoneList.map((timeZone) => ({ id: timeZone, label: timeZone }))}
        onChange={({ value }) => {
          const { label: timeZone } = value[0];

          setSelectValue(value);
          setTimezone(timeZone as string);
        }}
        value={selectValue}
        placeholder="Select time zone"
        clearable={false}
        searchable
      />
    </div>
  );
};

export const TimeStep = () => {
  const [step, setStep] = useState<{ inputValue?: number; timePickerValue?: number }>({});

  const currentStep = step?.timePickerValue ?? 900;

  const minStep = 100;

  return (
    <div className="d-flex flex-column p-l" style={{ maxWidth: '400px' }}>
      <TimePickerTemplate
        labelText={`Current step value: ${currentStep} seconds (${(currentStep / 60).toFixed(2)} minutes)`}
        step={step?.timePickerValue}
      />
      <div className="d-flex gap-xs">
        <Input
          type="number"
          value={step?.inputValue}
          onChange={(e) => {
            const stepNumber = Number(e.target.value);
            if (stepNumber >= minStep) {
              setStep({ inputValue: stepNumber, timePickerValue: stepNumber });
            } else {
              setStep({ ...step, inputValue: stepNumber });
            }
          }}
          placeholder="Set step value"
        />
        <Tooltip content="Enter the number of seconds between time options to define the intervals. Defaults to 900 (15 minutes).">
          <Button hideLabel iconBefore="info" shape="round" theme="minimal" />
        </Tooltip>
      </div>
    </div>
  );
};

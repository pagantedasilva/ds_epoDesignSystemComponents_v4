import React, { useState, useEffect } from 'react';
import { argTypes } from './config/argTypes';
import { IPropTypes, ProgressBar } from './ProgressBarDoc';
import { useStyletron } from '../../../Themes/index';

export default {
  title: 'Information/ProgressBar/CustomLabel',
  component: ProgressBar,
  argTypes,
  args: {
    story: 'prod',
  },
};

export const CustomLabel = ({ successValue = 100, size = 'small', showLabel = true, ...args }: IPropTypes) => {
  const [value, setValue] = useState<number>(0);
  const [css] = useStyletron();

  useEffect(() => {
    const timer = setInterval(() => {
      setValue((prevValue) => (prevValue >= successValue ? 0 : prevValue + 5));
    }, 1000);

    return () => clearInterval(timer);
  }, [successValue]);

  const getProgressLabel = (currentValue: number, successValue: number) => (
    <div className={css({ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' })}>
      <span className={css({ fontWeight: '600' })}>
        {currentValue}MB of {successValue}MB downloaded
      </span>
      <span className={css({ fontWeight: '600' })}>
        {parseFloat(((currentValue / successValue) * 100).toFixed(2)).toString()}%
      </span>
    </div>
  );

  return (
    <div className="p-m my-0" style={{ width: '500px' }}>
      <ProgressBar
        {...args}
        ariaLabel="Progressbar for Storybook"
        size={size}
        showLabel={showLabel}
        successValue={successValue}
        value={value}
        getProgressLabel={getProgressLabel}
      />
    </div>
  );
};

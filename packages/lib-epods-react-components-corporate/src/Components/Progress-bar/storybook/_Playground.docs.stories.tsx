import React, { useEffect, useState } from 'react';
import { useStyletron } from '../../../Themes/index';
import { argTypes } from './config/argTypes';
import { IPropTypes, ProgressBar } from './ProgressBarDoc';

export default {
  title: 'Information/ProgressBar',
  component: ProgressBar,
  argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({ successValue = 100, size = 'small', showLabel = true, ...args }: IPropTypes) => {
  const [value, setValue] = useState<number>(0);
  const [css] = useStyletron();

  useEffect(() => {
    const timer = setInterval(() => {
      setValue((prevValue) => (prevValue >= successValue ? 0 : prevValue + 5));
    }, 1000);

    return () => clearInterval(timer);
  }, [successValue]);

  const getProgressLabel = (currentValue: number, successValue: number) => (
    <span className={css({ fontWeight: '600' })}>
      {parseFloat(((currentValue / successValue) * 100).toFixed(2)).toString()}% completed
    </span>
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

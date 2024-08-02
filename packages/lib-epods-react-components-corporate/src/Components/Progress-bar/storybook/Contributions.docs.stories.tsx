import React, { useState, useEffect } from 'react';
import { argTypes } from './config/argTypes';
import { IPropTypes, ProgressBar } from './ProgressBarDoc';
import { useStyletron } from '../../../Themes/index';

export default {
  title: 'Information/ProgressBar/Contributions',
  component: ProgressBar,
  argTypes,
  args: {
    story: 'prod',
  },
};

export const Contributions = ({ successValue = 100, size = 'large', showLabel = true, ...args }: IPropTypes) => {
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
        {currentValue.toLocaleString('es-ES').replace(/,/g, '.')}€ donated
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
        barcolor="linear-gradient(180deg, #005BBB 50%, #FFD500 50%)"
        getProgressLabel={getProgressLabel}
      />
    </div>
  );
};

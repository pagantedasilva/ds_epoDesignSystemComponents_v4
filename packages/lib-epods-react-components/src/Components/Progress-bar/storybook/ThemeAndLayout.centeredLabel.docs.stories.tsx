import React, { useEffect, useRef } from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { ProgressBar, IPropTypes } from './ProgressBarDoc';
import { relative } from 'path';

export default {
  title: 'Information/ProgressBar/Theme and layout/Custom Label',
  component: ProgressBar,
  argTypes: {
    value: { table: { category: 'Progress control' } },
    successValue: { table: { category: 'Progress control' } },
    steps: { table: { category: 'Progress control' } },
    infinite: { table: { category: 'Theming and layout' } },
    size: { table: { category: 'Theming and layout' } },
    barcolor: { table: { category: 'Theming and layout' } },
    showLabel: { table: { category: 'Content' } },
    getProgressLabel: { table: { category: 'Content' } },
    ...getStorybookBaseTableConfig,
  },
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const CenteredLabel = ({ successValue = 100, size = 'large', showLabel = true, ...args }: IPropTypes) => {
  const [value, setValue] = React.useState<number>(0);
  const timeoutId = useRef<NodeJS.Timeout>();

  useEffect(() => {
    setValue(0);
  }, [successValue]);

  useEffect(() => {
    timeoutId.current = setTimeout(() => {
      setValue(value >= successValue ? 0 : value + 5);
    }, 1000);

    return () => timeoutId && clearTimeout(timeoutId.current);
  }, [value]);

  return (
    <div
      className="p-m my-0"
      style={{
        width: '500px',
      }}
    >
      <ProgressBar
        {...args}
        aria-label="Progressbar for Storybook"
        size={size}
        showLabel={false}
        successValue={successValue}
        value={value}
        overrides={{
          Bar: {
            style: () => {
              return {
                position: 'relative',
                ':before': {
                  content: '"' + value + '%"',
                  display: 'block',
                  position: 'absolute',
                  zIndex: '2',
                  marginLeft: '50%',
                  transform: 'translateX(-50%)',
                  fontFamily: 'var(--epods--font-base)',
                  color: value <= 50 ? 'var(--epods--color-text-primary)' : 'var(--epods--color-text-inverted)',
                  lineHeight: 'var(--epods--progressbar-size-large-height)',
                },
              };
            },
          },
        }}
      />
    </div>
  );
};

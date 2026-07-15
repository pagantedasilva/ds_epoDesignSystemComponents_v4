import React from 'react';
import { Truncated, Paragraph } from '..';
import { paragraphArgTypes, MARGIN_BOTTOM_DEPRECATION_NOTE } from './config/argTypes';

export default {
  title: 'Typography/Paragraph',
  component: Paragraph,
  argTypes: paragraphArgTypes,
  parameters: {
    docs: {
      description: {
        component: MARGIN_BOTTOM_DEPRECATION_NOTE,
      },
    },
  },
};

const sampleText =
  "Source Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces.";

export const Example = ({ truncate = 0, ...args }: any) => {
  return (
    <div className="m-l p-l">
      <Paragraph {...args}>
        {sampleText} Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better
        differentiates between the lowercase &quot;l&quot; and the capital &quot;I&quot; which can be an issue with
        other typeface family, including Open Sans.
      </Paragraph>
    </div>
  );
};

export const SizeVariants = () => {
  const sizes = ['default', 'mini', 'compact'] as const;
  return (
    <div className="m-l p-l" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
      {sizes.map((size) => (
        <div key={size}>
          <Truncated styles="H5">
            {size} {size === 'default' ? '' : '(custom)'}
          </Truncated>
          <Paragraph size={size}>{sampleText}</Paragraph>
        </div>
      ))}
    </div>
  );
};

export const WithColumns = ({ columnCount = 3, ...args }: any) => {
  return (
    <div className="m-l p-l">
      <Paragraph columnCount={columnCount} {...args}>
        {sampleText} {sampleText}
      </Paragraph>
    </div>
  );
};

import React from 'react';
import { ButtonGroup } from '../';
import { Button, ButtonProps } from '../../Button';
import { Meta } from '@storybook/react';
import { Tooltip } from '../../Tooltip';

const TOOLTIP_CONTENT = 'Explanatory message';
const BUTTON_TEXT = 'Request acceleration';

export default {
  title: 'Basics/ButtonGroup/Patterns',
  component: ButtonGroup,
} as Meta;

const ContextualHelpButton = ({ tooltipContent, ...rest }: ButtonProps & { tooltipContent?: string }) => (
  <Tooltip content={tooltipContent} placement="right">
    <Button hideLabel iconAfter="info" {...rest} />
  </Tooltip>
);

export const ContextualHelp = () => (
  <div className="d-flex flex-column gap-l p-l" style={{ width: '400px' }}>
    <ButtonGroup theme="secondary">
      <Button disabled>{BUTTON_TEXT}</Button>
      <ContextualHelpButton tooltipContent={TOOLTIP_CONTENT} />
    </ButtonGroup>
  </div>
);

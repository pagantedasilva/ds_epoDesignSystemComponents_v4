import React from 'react';

import { ButtonGroup } from '..';
import { Button } from '../../Button';
import { FormControl } from '../../Form-control';

export default {
  title: 'Basics/ButtonGroup/Variants/Keyboard',
  component: ButtonGroup,
  args: {
    story: 'prod', // STORYBOOK :: SEARCH AND REPLACE
  },
  argTypes: {},
  parameters: {
    docs: {
      source: {
        type: 'code',
        code: `export const Keyboard = () => {
	return (
		<FormControl 
			className="p-s" 
			label="Disable keyboard support:" 
			caption="Use tab instead of arrow key to change the focus.">
			<ButtonGroup disableKeyboardSupport>
				<Button iconBefore="mode_edit">Primary</Button>
				<Button iconAfter="mode_edit">Primary</Button>
				<Button aria-hidden="true" iconBefore="mode_edit"></Button>
			</ButtonGroup>
		</FormControl>
	);
};`,
      },
    },
  },
};

export const Keyboard = () => {
  return (
    <FormControl
      className="p-s"
      label="Disable keyboard support:"
      caption="Use tab instead of arrow key to change the focus."
    >
      <ButtonGroup disableKeyboardSupport>
        <Button iconBefore="mode_edit">Primary</Button>
        <Button iconAfter="mode_edit">Primary</Button>
        <Button aria-hidden="true" iconBefore="mode_edit"></Button>
      </ButtonGroup>
    </FormControl>
  );
};

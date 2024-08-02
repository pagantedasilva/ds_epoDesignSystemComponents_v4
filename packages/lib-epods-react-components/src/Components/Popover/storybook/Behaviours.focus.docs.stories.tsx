import React from 'react';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';
import { Input } from '../../Input';
import { Button } from '../../Button';
import { FormControl } from '../../Form-control';
import { StatefulPopover, PopoverProps, Popover } from '..';
export default {
  title: 'Overlays/Popover/Behaviours/Focus Sequence',
  component: StatefulPopover,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        type: 'code',
        code: `export const MountNode = (args: PopoverProps) => {
	const [isOpen, setIsOpen] = React.useState<boolean>(false);
	const spanRef = React.useRef(null);
	return (
		<div style={{ width: '40rem' }}>
			<Popover
				isOpen={isOpen}
				placement="right"
				onClickOutside={() => setIsOpen(false)}
				onClick={() => setIsOpen(true)}
				onEsc={() => setIsOpen(false)}
				mountNode={spanRef.current}
				content={
					<div className="m-s">
						<p>
							Press <kbd>tab</kbd> key
						</p>
						<Input aria-label="first input"></Input>
						<br />
						<Button theme="tertiary" onClick={() => setIsOpen(false)}>
							Close
						</Button>
					</div>
				}
			>
				<Button onKeyPress={() => setIsOpen(true)}>
					Popover example
				</Button>
			</Popover>
			<br />
			<small ref={spanRef} className="">
				(Mount node for the popover)
			</small>
			<div className="mt-m">
				<FormControl label="This field is the last to focus ">
					<Input
						aria-label="last input"
						placeholder="This input should focus after the popover's input"
					></Input>
				</FormControl>
			</div>
		</div>
	);
};`,
      },
    },
  },
};

export const FocusSequence = (args: PopoverProps) => {
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const spanRef = React.useRef(null);
  return (
    <div style={{ width: '40rem' }}>
      <Popover
        isOpen={isOpen}
        placement="right"
        onClickOutside={() => setIsOpen(false)}
        onClick={() => setIsOpen(true)}
        onEsc={() => setIsOpen(false)}
        mountNode={spanRef.current || undefined}
        ignoreBoundary
        content={
          <div className="m-s">
            <p>
              Press <kbd>tab</kbd> key
            </p>
            <Input aria-label="first input"></Input>
            <br />
            <Button theme="tertiary" onClick={() => setIsOpen(false)}>
              Close
            </Button>
          </div>
        }
      >
        <Button onKeyPress={() => setIsOpen(true)}>Popover example</Button>
      </Popover>
      <br />
      <small ref={spanRef} className="">
        (Mount node for the popover)
      </small>
      <div className="mt-m">
        <FormControl label="This field is the last to focus ">
          <Input aria-label="last input" placeholder="This input should focus after the popover's input"></Input>
        </FormControl>
      </div>
    </div>
  );
};

import React from 'react';

import { Button, ButtonProps } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { TButton } from '..';
import { Link } from '../../Link';

export default {
  title: 'Basics/Button/Patterns/Hierarchy',
  component: Button,
  args: {
    story: 'dev', // STORYBOOK :: SEARCH AND REPLACE
  },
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
        code: `export const Example = () => {
	return (
		<div className="d-flex justify-content-between" style={{ maxWidth: '600px' }}>
			<div>
				<Button className="mr-s mb-s" theme="tertiary">
					Download
				</Button>
				<Button className="mr-s mb-s" theme="toggle" isSelected>
					Full screen
				</Button>
				<Link href="#" className="mr-s">
					Read more
				</Link>
			</div>
			<div>
				<Button className="mr-s mb-s" theme="secondary">
					Cancel
				</Button>
				<Button className="mr-s mb-s">Send</Button>
			</div>
		</div>
	);
};`,
      },
    },
  },
};

export const Hierarchy = () => {
  return (
    <div className="d-flex justify-content-between">
      <div>
        <Button className="mr-s mb-s" theme="tertiary">
          Download
        </Button>
        <Button className="mr-s mb-s" theme="toggle" isSelected>
          Full screen
        </Button>
        <Link href="#" className="mr-s">
          Read more
        </Link>
      </div>
      <div>
        <Button className="mr-s mb-s" theme="secondary">
          Cancel
        </Button>
        <Button className="mr-s mb-s">Send</Button>
      </div>
    </div>
  );
};

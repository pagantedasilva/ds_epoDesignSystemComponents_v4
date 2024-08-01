import React from 'react';

import { Badge, BadgeStyles } from '..';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';

export default {
  title: 'Information/Badge/Patterns/Indicator',
  component: Badge,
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
		<>
			<Badge className="mr-l" theme="red">
				5
			</Badge>
			<Badge className="mr-l" theme="green">
				20
			</Badge>
			<Badge className="mr-l" theme="grey">
				400
			</Badge>
		</>
	);
};`,
      },
    },
  },
};

export const Indicator = () => {
  const [css] = useStyletron();
  return (
    <div className="p-m">
      <div className={`position-relative`}>
        <Button
          iconBefore="search"
          endEnhancer={
            <Badge className={`position-absolute mt-n-m2 mr-n-l`} size="mini" theme="red">
              10
            </Badge>
          }
        ></Button>
      </div>
    </div>
  );
};

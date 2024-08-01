import { Primary } from '@storybook/addon-docs/blocks';
import React from 'react';
import { Badge } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
  title: 'Information/Badge/ThemeAndLayout/Themes',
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

export const Themes = () => {
  return (
    <div className="p-s">
      <Badge className="mr-l" theme="red">
        5
      </Badge>
      <Badge className="mr-l" theme="green">
        20
      </Badge>
      <Badge className="mr-l" theme="grey">
        400
      </Badge>
    </div>
  );
};

export const NotificationBadge = () => {
  return (
    <>
      <div className="d-flex align-items-center p-s" style={{ backgroundColor: 'var(--epods--color-bluegrey-100)' }}>
        Large
        <Badge isNotification size="large" className="ml-s">
          Tooltip example text
        </Badge>
      </div>
      <div className="d-flex align-items-center p-s" style={{ backgroundColor: 'var(--epods--color-bluegrey-100)' }}>
        Default
        <Badge isNotification className="ml-s">
          Tooltip example text
        </Badge>
      </div>
      <div className="d-flex align-items-center p-s" style={{ backgroundColor: 'var(--epods--color-bluegrey-100)' }}>
        Compact
        <Badge isNotification size="compact" className="ml-s">
          Tooltip example text
        </Badge>
      </div>
      <div className="d-flex align-items-center p-s" style={{ backgroundColor: 'var(--epods--color-bluegrey-100)' }}>
        Mini
        <Badge isNotification size="mini" className="ml-s">
          Tooltip example text
        </Badge>
      </div>
    </>
  );
};

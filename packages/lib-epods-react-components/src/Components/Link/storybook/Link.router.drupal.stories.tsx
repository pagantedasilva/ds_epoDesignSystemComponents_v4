//import { DocAvatar as Avatar } from './AvatarDoc';
import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Link, LinkProps } from '../';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { focusRing } from '../../../Themes/base/focusRing';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
export default {
  title: 'Drupal/Navigation/Link/RouterConf',
  component: Link,
  parameters: {
    epo: 'drupal-playground',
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
	const FakeLink = ({ to, ...rest }: { to: string } & React.ComponentProps<'span'>) => {
		// This component simulates the React Router's <Link />
		return <span data-to={to} {...rest} />;
	}

	return (
		<Link iconBefore="account_balance" as={FakeLink}  {...{to:"/foo"}}>
			Menu Item
		</Link>
	);
};`,
      },
    },
  },
};

export const Example = () => {
  const FakeLink = ({ to, ...rest }: { to: string } & React.ComponentProps<'span'>) => {
    // This component simulates the React Router's <Link />
    return <span data-to={to} {...rest} />;
  };

  return (
    <Link iconBefore="account_balance" as={FakeLink} {...{ to: '/foo' }}>
      Menu Item
    </Link>
  );
};

import React from 'react';
import { Link } from '../';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';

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

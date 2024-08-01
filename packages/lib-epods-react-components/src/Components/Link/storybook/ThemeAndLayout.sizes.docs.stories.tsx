import React from 'react';
import { Link, LinkProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs';

export default {
  title: 'Navigation/Link/Theme and layout/Sizes',
  component: Link,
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

export const Sizes = (args: LinkProps) => {
  const myRef = React.createRef<any>();

  return (
    <div style={{ display: 'flex', alignItems: 'center', flexDirection: 'column' }}>
      <div>
        <Link
          {...args}
          onMouseOver={() => console.log('Info story ref', myRef)}
          root-ref={myRef}
          data-attr="test-attr"
          tabIndex={0}
          aria-label="Open document"
          href={'javascript:void(0)'}
          size="default"
        >
          Default link
        </Link>
      </div>
      <div>
        <Link
          {...args}
          onMouseOver={() => console.log('Info story ref', myRef)}
          root-ref={myRef}
          data-attr="test-attr"
          tabIndex={0}
          aria-label="Open document"
          href={'javascript:void(0)'}
          size="compact"
        >
          Compact link
        </Link>
      </div>
      <div>
        <Link
          {...args}
          onMouseOver={() => console.log('Info story ref', myRef)}
          root-ref={myRef}
          data-attr="test-attr"
          tabIndex={0}
          aria-label="Open document"
          href={'javascript:void(0)'}
          size="mini"
        >
          Mini link
        </Link>
      </div>
      <div>
        <Link
          {...args}
          onMouseOver={() => console.log('Info story ref', myRef)}
          root-ref={myRef}
          data-attr="test-attr"
          tabIndex={0}
          aria-label="Open document"
          href={'javascript:void(0)'}
          size="20px"
        >
          20px font-size link
        </Link>
      </div>
    </div>
  );
};

//import { DocAvatar as Avatar } from './AvatarDoc';
import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Link, LinkProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { focusRing } from '../../../Themes/base/focusRing';
import { useStyletron } from '../../../Themes';
import { Button } from '../../Button';
import { Caption } from '../../Typography';
export default {
  title: 'Navigation/Link/Theme and layout/Inherit Sizes',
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

export const InheritSizes = (args: LinkProps) => (
  <>
    <h1>
      This is a{' '}
      <Link href={'#'} iconAfter="open_in_new">
        Link
      </Link>{' '}
      in a H1 header.
    </h1>
    <h2>
      This is a{' '}
      <Link href={'#'} iconAfter="open_in_new">
        Link
      </Link>{' '}
      in a H2 header.
    </h2>
    <p>
      This is a{' '}
      <Link href={'#'} iconAfter="open_in_new">
        Link
      </Link>{' '}
      in a P paragraph.
    </p>
    <Caption>
      This is a{' '}
      <Link href={'#'} iconAfter="open_in_new">
        Link
      </Link>{' '}
      in a Caption paragraph.
    </Caption>
  </>
);

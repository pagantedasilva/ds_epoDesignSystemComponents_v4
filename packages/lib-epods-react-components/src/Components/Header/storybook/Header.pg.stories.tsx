import React from 'react';

import { Header } from '../index';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { IDummyProps } from '../types';
import { Link } from '../../Link';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Button } from '../../Button';
import { Input } from '../../Input';
import { Avatar } from '../../Avatar';

export default {
  title: 'Drupal/Navigation/Header',
  component: Header,
  argTypes: {
    logo: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' }, defaultValue: true },
    headerActions: { table: { disable: true }, control: { type: 'boolean' }, defaultValue: true },
    globalMenu: {
      table: { category: 'Custom layout properties' },
      control: { type: 'boolean' },
      defaultValue: true,
    },
    onClickGlobalMenu: { table: { disable: true }, control: { type: 'boolean' }, defaultValue: true },
    appName: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' }, defaultValue: true },
    leftSide: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' }, defaultValue: true },
    rightSide: {
      table: { category: 'Custom layout properties' },
      control: { type: 'boolean' },
      defaultValue: true,
    },
    zIndex: { table: { disable: true } },
    backgroundColor: { table: { disable: true } },
    className: { table: { disable: true } },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      source: {
        type: 'code',
        code: `export const Example = ({ logo, appName, globalMenu, rightSide, leftSide }: IExampleProps) => {
 
	const MenuSection = (
		<div style={{ display: 'flex', marginLeft: '60px' }}>
			<div
				className="mr-l"
				style={{
					whiteSpace: 'nowrap',
				}}
			>
				<Link href={'#'} iconBefore="home">
					Go to Home
				</Link>
			</div>
			<div className="mr-l" style={{ whiteSpace: 'nowrap' }}>
				<Link href={'#'} iconBefore="account_balance">
					Go to Orders
				</Link>
			</div>
			<div className="mr-l" style={{ whiteSpace: 'nowrap' }}>
				<Link href={'#'} iconBefore="receipt">
					Go to Invoices
				</Link>
			</div>
		</div>
	);

	const UtilityComponent = () => {
		const defaultConfig = {
			create: false,
			notifications: false,
			userProfile: false,
		};
		const [activeKeyDrawer, setActiveKeyDrawer] = React.useState(defaultConfig);

		return (
			<div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
				<Input
					placeholder="Search"
					clearable
					value=""
					aria-label="Real label"
					iconBefore="search"
					className="w-22-24 mr-m"
				/>
				<Button
					theme="toggle"
					iconBefore="create"
					className="h-100 px-l border-0 rounded-0"
					isSelected={activeKeyDrawer['create']}
					onClick={() => setActiveKeyDrawer({ ...defaultConfig, create: true })}
				/>
				<Button
					theme="toggle"
					iconBefore="notifications"
					className="h-100 px-l border-0 rounded-0"
					isSelected={activeKeyDrawer['notifications']}
					onClick={() => setActiveKeyDrawer({ ...defaultConfig, notifications: true })}
				/>
				<Button
					theme="toggle"
					style={{ width: '60px' }}
					className="h-100 px-l border-0 rounded-0"
					isSelected={activeKeyDrawer['userProfile']}
					onClick={() => setActiveKeyDrawer({ ...defaultConfig, userProfile: true })}
				>
					<Avatar name="Agustin Bernal" />
				</Button>
			</div>
		);
	};

	return 	(
		<div style={{ height: '100px' }}>
			<Header
				logo={logo && './EPO-logo.gif'}
				appName={appName && 'This is a title'}
				leftSide={leftSide && MenuSection}
				globalMenu={globalMenu}
				rightSide={rightSide && <UtilityComponent />}
				backgroundColor="white"
				zIndex={9999}
			/>
		</div>
	)
};`,
      },
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};

const MenuSection = (
  <div style={{ display: 'flex', marginLeft: '60px' }}>
    <div
      className="mr-l"
      style={{
        whiteSpace: 'nowrap',
      }}
    >
      <Link href={'#'} iconBefore="home">
        Go to Home
      </Link>
    </div>
    <div className="mr-l" style={{ whiteSpace: 'nowrap' }}>
      <Link href={'#'} iconBefore="account_balance">
        Go to Orders
      </Link>
    </div>
    <div className="mr-l" style={{ whiteSpace: 'nowrap' }}>
      <Link href={'#'} iconBefore="receipt">
        Go to Invoices
      </Link>
    </div>
  </div>
);

const UtilityComponent = () => {
  const defaultConfig = {
    create: false,
    notifications: false,
    userProfile: false,
  };
  const [activeKeyDrawer, setActiveKeyDrawer] = React.useState(defaultConfig);

  return (
    <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
      <Input
        placeholder="Search"
        clearable
        value=""
        aria-label="Real label"
        iconBefore="search"
        className="w-22-24 mr-m"
      />
      <Button
        theme="toggle"
        iconBefore="mode_edit"
        className="h-100 px-l border-0 rounded-0"
        isSelected={activeKeyDrawer['create']}
        onClick={() => setActiveKeyDrawer({ ...defaultConfig, create: true })}
      />
      <Button
        theme="toggle"
        iconBefore="notifications"
        className="h-100 px-l border-0 rounded-0"
        isSelected={activeKeyDrawer['notifications']}
        onClick={() => setActiveKeyDrawer({ ...defaultConfig, notifications: true })}
      />
      <Button
        theme="toggle"
        style={{ width: '60px' }}
        className="h-100 px-l border-0 rounded-0"
        isSelected={activeKeyDrawer['userProfile']}
        onClick={() => setActiveKeyDrawer({ ...defaultConfig, userProfile: true })}
      >
        <Avatar name="Agustin Bernal" />
      </Button>
    </div>
  );
};

export const PlaygroundLite = ({ logo, appName, globalMenu, rightSide, leftSide, ...args }: IDummyProps) => (
  <div style={{ margin: '-10px', height: '100px' }}>
    <Header
      {...args}
      logo={logo && './EPO-logo.gif'}
      appName={appName && 'This is a title'}
      leftSide={leftSide && MenuSection}
      globalMenu={globalMenu}
      rightSide={rightSide && <UtilityComponent />}
      zIndex={9999}
    />
  </div>
);

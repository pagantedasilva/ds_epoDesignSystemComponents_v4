import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import React from 'react';
import { argTypes } from '../../Tag/storybook/config/argTypes';
import { borderRadius, borderWidth, marginSize } from '../../../Utilities/utils/Theming';
import { Tabs } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Tab } from '../../Tab';
import { Tag } from '../../Tag';
import { IDummyProps } from '../../Tag/types';
import { getBaseCustomProps } from '../../../Utilities/types/SharedProps';
import * as meta from '../../../meta-data.json';

export default {
  title: 'Navigation/Tabs/Variants',
  component: Tag,
  parameters: {
    argTypes: argTypes,
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
      source: {
        type: 'code',
        code: `export const Example = () => {
	return (
		<>
			<Tabs
				items={[
					{
						content: 'Tab with content',
						value: '0',
						title: 'First',
					},
					{
						content: 'Tab with content and custom title',
						value: '1',
						title: (<>Second <OpenInNew className="m-0 ml-xs" /></>),
					},
					{
						value: '2',
						title: 'Tab without content',
					},
				]}
			></Tabs>
			<PlaceholderComponent />
		</>
	);
};`,
      },
    },
  },
};

export const TabsChips = ({ ...props }: IDummyProps) => {
  const {
    hoverColor,
    activeColor,
    actionHoverColor,
    actionActiveColor,
    actionIconColor,
    overrides,
    tagSize = 'default',
    ...rest
  } = props;

  const _hoverColor = !hoverColor && actionHoverColor ? actionHoverColor : hoverColor;
  const _activeColor = !activeColor && actionActiveColor ? actionActiveColor : activeColor;

  const defaultColors = {
    customColor: props.customColor,
    textColor: props.textColor,
    actionIconColor: props.actionIconColor || props.textColor,
    hoverColor: _hoverColor,
    activeColor: _activeColor,
  };

  const backgroundColors: { [key: string]: string } = {
    indigo: 'var(--epods--color-bg-tag-indigo)',
    cyan: 'var(--epods--color-bg-tag-cyan)',
    'blue-grey': 'var(--epods--color-bg-tag-bluegrey)',
    outline: 'var(--epods--color-bg-tag-outline)',
    'outline-indigo': 'var(--epods--color-bg-tag-indigo)',
    'outline-cyan': 'var(--epods--color-bg-tag-cyan)',
    'outline-blue-grey': 'var(--epods--color-bg-tag-bluegrey)',
  };
  const borderColors: { [key: string]: string } = {
    indigo: 'var(--epods--color-border-tag)',
    cyan: 'var(--epods--color-border-tag)',
    'blue-grey': 'var(--epods--color-border-tag)',
    outline: 'var(--epods--color-border-tag-outline)',
    'outline-indigo': 'var(--epods--color-border-tag-outline)',
    'outline-cyan': 'var(--epods--color-border-tag-outline)',
    'outline-blue-grey': 'var(--epods--color-border-tag-outline)',
  };
  const closableHoverColors: { [key: string]: string } = {
    indigo: 'var(--epods--color-bg-tag-indigo-hover)',
    cyan: 'var(--epods--color-bg-tag-cyan-hover)',
    'blue-grey': 'var(--epods--color-bg-tag-bluegrey-hover)',
    outline: 'var(--epods--color-bg-tag-outline-hover)',
    'outline-indigo': 'var(--epods--color-bg-tag-indigo-hover)',
    'outline-cyan': 'var(--epods--color-bg-tag-cyan-hover)',
    'outline-blue-grey': 'var(--epods--color-bg-tag-bluegrey-hover)',
  };
  const closableClickColors: { [key: string]: string } = {
    indigo: 'var(--epods--color-bg-tag-indigo-active)',
    cyan: 'var(--epods--color-bg-tag-cyan-active)',
    'blue-grey': 'var(--epods--color-bg-tag-bluegrey-active)',
    outline: 'var(--epods--color-bg-tag-outline-active)',
    'outline-indigo': 'var(--epods--color-bg-tag-indigo-active)',
    'outline-cyan': 'var(--epods--color-bg-tag-cyan-active)',
    'outline-blue-grey': 'var(--epods--color-bg-tag-bluegrey-active)',
  };

  const getTextColor = (theme: string) => {
    if (theme === 'outline') return 'var(--epods--color-text-tag-outline)';

    return 'var(--epods--color-text-tag)';
  };

  const getDisabledBackgroundColor = (theme: string) => {
    if (theme === 'outline' || theme === 'outline-indigo' || theme === 'outline-cyan' || theme === 'outline-blue-grey')
      return 'var(--epods--color-bg-tag-outline-disabled)';

    return 'var(--epods--color-bg-tag-disabled)';
  };

  const getDisabledTextColor = (theme: string) => {
    if (theme === 'outline' || theme === 'outline-indigo' || theme === 'outline-cyan' || theme === 'outline-blue-grey')
      return 'var(--epods--color-text-tag-outline-disabled)';

    return 'var(--epods--color-text-tag-disabled)';
  };

  const getDisabledBorderColor = (theme: string) => {
    if (theme === 'outline' || theme === 'outline-indigo' || theme === 'outline-cyan' || theme === 'outline-blue-grey')
      return 'var(--epods--color-border-tag-outline-disabled)';

    return 'var(--epods--color-border-tag-disabled)';
  };

  const tagDefaultStyles = (props: IDummyProps, size: string) => {
    const { theme = 'blue-grey' } = props;
    const _hover = props.hoverColor ? { backgroundColor: props.hoverColor } : {};
    const _active = props.activeColor ? { backgroundColor: props.activeColor } : {};

    const BG = {
      ...borderWidth('0px'),
      backgroundColor: props.disabled
        ? getDisabledBackgroundColor(theme)
        : props.customColor || backgroundColors[theme],
      ':hover': {
        boxShadow: 'none',
        ..._hover,
      },
      ':active': {
        ..._active,
      },
    };
    console.log('EL BG', BG);
    return {
      ...borderRadius('var(--epods--border-radius-tag)'),
      height: size === 'default' ? 'var(--epods--tag-default-height)' : 'var(--epods--tag-compact-height)',
      paddingLeft: 'var(--epods--tag-action-padding-left)',
      paddingRight: props.closeable || props.closeable === undefined ? '0px' : 'var(--epods--space-inset-s)',
      ...BG,
      ...marginSize(
        'var(--epods--space-inset-xs2)',
        'var(--epods--space-inset-s)',
        'var(--epods--space-inset-xs2)',
        '0'
      ),
    };
  };

  const styles = tagDefaultStyles(
    {
      ...props,
      ...defaultColors,
    },
    tagSize
  );

  return (
    <Tabs overrides={{ TabList: { props: { 'data-baseweb': 'chip-list' } } }} chips>
      <Tab
        title="First"
        overrides={{
          Tab: {
            style: () => {
              return styles;
            },
            props: {
              ...getBaseCustomProps(props),
              'data-epo': `epo-tag-${meta.version}`,
              part: `epo-tag-${meta.version}`,
              className: `tag ${props.className}`,
              role: 'button',
              tabIndex: props.onClick ? 0 : -1,
            },
          },
        }}
      >
        Content 1
      </Tab>
      <Tab
        title="Second"
        overrides={{
          Tab: {
            style: () => {
              return styles;
            },
            props: {
              ...getBaseCustomProps(props),
              'data-epo': `epo-tag-${meta.version}`,
              part: `epo-tag-${meta.version}`,
              className: `tag ${props.className}`,
              role: 'button',
              tabIndex: props.onClick ? 0 : -1,
            },
          },
        }}
      >
        Content 2
      </Tab>
      <Tab
        title="Third"
        overrides={{
          Tab: {
            style: () => {
              return styles;
            },
            props: {
              ...getBaseCustomProps(props),
              'data-epo': `epo-tag-${meta.version}`,
              part: `epo-tag-${meta.version}`,
              className: `tag ${props.className}`,
              role: 'button',
              tabIndex: props.onClick ? 0 : -1,
            },
          },
        }}
      >
        Content 3
      </Tab>
    </Tabs>
  );
};

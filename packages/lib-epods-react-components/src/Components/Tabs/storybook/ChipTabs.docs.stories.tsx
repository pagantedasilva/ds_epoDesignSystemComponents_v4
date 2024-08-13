import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import React from 'react';
import { argTypes } from '../../Tag/storybook/config/argTypes';
import { borderRadius, borderWidth, marginSize, paddingSize } from '../../../Utilities/utils/Theming';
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

  const getDisabledBackgroundColor = (theme: string) => {
    if (theme === 'outline' || theme === 'outline-indigo' || theme === 'outline-cyan' || theme === 'outline-blue-grey')
      return 'var(--epods--color-bg-tag-outline-disabled)';

    return 'var(--epods--color-bg-tag-disabled)';
  };

  const tagDefaultStyles = (props: IDummyProps, size: string) => {
    const { theme = 'blue-grey' } = props;
    const _hover = props.hoverColor ? { backgroundColor: props.hoverColor } : {};
    const _active = props.activeColor ? { backgroundColor: props.activeColor } : {};

    const BG = {
      ...borderWidth('0px'),
      backgroundColor: props.disabled
        ? getDisabledBackgroundColor(theme)
        : props.customColor || 'var(--epods--tabs-chip-bg-color)',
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
      ...BG,
      ...marginSize('0', 'var(--epods--space-inset-s)', '0', '0'),
      ...paddingSize(
        'var(--epods--tag-action-padding-horizontal)',
        'var(--epods--tag-action-padding-left)',
        'var(--epods--tag-action-padding-horizontal)',
        'var(--epods--tag-action-padding-left)'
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
    <Tabs
      overrides={{
        TabList: {
          props: {
            'data-baseweb': 'chip-list',
          },
        },
        TabBorder: {
          style: { visibility: 'hidden' },
        },
        TabHighlight: {
          style: { visibility: 'hidden' },
        },
      }}
      chips
    >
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

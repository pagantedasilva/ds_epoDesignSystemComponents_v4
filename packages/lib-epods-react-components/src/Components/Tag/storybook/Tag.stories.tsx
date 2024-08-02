import React from 'react';

import { IPropTypes, Tag } from './TagDoc';
import { ColorPalette } from '../../../Themes/base/colorPalette';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Textarea } from '../../Textarea';
import { Button } from '../../Button';
import { Tag as _Tag } from '../';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';

export default {
  title: 'Information/Tag',
  component: Tag,
  argTypes: {
    closeable: { table: { category: 'Theme and layout' } },
    disabled: { table: { category: 'Theme and layout' } },
    isFocused: { table: { disable: true } },
    isHovered: { table: { disable: true } },
    customColor: { table: { category: 'Theme and layout' } },
    variant: { table: { category: 'Theme and layout', disable: true } },
    theme: { table: { category: 'Theme and layout' } },
    kind: {
      table: { category: 'Theme and layout', disable: false },
      options: ['neutral', 'positive', 'warning', 'negative'],
      control: { type: 'select' },
    },
    size: {
      table: { category: 'Theme and layout' },
      control: { type: 'select' },
      options: ['default', 'compact'],
    },
    textColor: { table: { category: 'Theme and layout' } },
    actionHoverColor: { table: { category: 'Theme and layout' } },
    actionActiveColor: { table: { category: 'Theme and layout' } },
    hoverColor: { table: { category: 'Theme and layout' } },
    activeColor: { table: { category: 'Theme and layout' } },
    actionIconColor: { table: { category: 'Theme and layout' } },
    children: { table: { category: 'Content' } },
    title: { table: { disable: true } },
    onActionClick: { table: { category: 'Events' } },
    onActionKeyDown: { table: { category: 'Events' } },
    onClick: { table: { category: 'Events' } },
    onKeyDown: { table: { category: 'Events' } },
    id: { table: { category: 'Root item properties' } },
    ...getStorybookBaseTableConfig,
  },
  parameters: {
    docs: {
      source: {
        type: 'code',
      },
      description: {
        component: 'A tag contains concise text representing categories.',
      },
    },
  },
};

const label = 'This is a tag';

export const Base = (args: IPropTypes) => {
  return (
    <Tag
      onClick={() => console.log('onClick event')}
      onActionClick={() => console.log('onActionClick event')}
      {...args}
    >
      {label}
    </Tag>
  );
};

export const Themes = () => {
  return (
    <>
      <Tag
        onClick={() => console.log('onClick event')}
        onActionClick={() => console.log('onActionClick event')}
        theme="indigo"
      >
        {'indigo'}
      </Tag>
      <Tag
        onClick={() => console.log('onClick event')}
        onActionClick={() => console.log('onActionClick event')}
        theme="cyan"
      >
        {'cyan'}
      </Tag>
      <Tag
        onClick={() => console.log('onClick event')}
        onActionClick={() => console.log('onActionClick event')}
        theme="blue-grey"
      >
        {'blue-grey'}
      </Tag>
      <Tag
        onClick={() => console.log('onClick event')}
        onActionClick={() => console.log('onActionClick event')}
        theme="outline"
      >
        {'outline'}
      </Tag>
      <Tag
        onClick={() => console.log('onClick event')}
        onActionClick={() => console.log('onActionClick event')}
        disabled
        theme="indigo"
      >
        {'indigo'}
      </Tag>
      <Tag
        onClick={() => console.log('onClick event')}
        onActionClick={() => console.log('onActionClick event')}
        disabled
        theme="cyan"
      >
        {'cyan'}
      </Tag>
      <Tag
        onClick={() => console.log('onClick event')}
        onActionClick={() => console.log('onActionClick event')}
        disabled
        theme="blue-grey"
      >
        {'blue-grey'}
      </Tag>
      <Tag
        onClick={() => console.log('onClick event')}
        onActionClick={() => console.log('onActionClick event')}
        disabled
        theme="outline"
      >
        {'outline'}
      </Tag>
    </>
  );
};

export const Color = (args: IPropTypes) => {
  return (
    <>
      <Tag>{label}</Tag>
      <Tag customColor={ColorPalette.red50} hoverColor={ColorPalette.red100} activeColor={ColorPalette.red200}>
        {label}
      </Tag>
      <Tag customColor={ColorPalette.green50} hoverColor={ColorPalette.green50} activeColor={ColorPalette.green50}>
        {label}
      </Tag>
    </>
  );
};

export const Disabled = () => {
  return <Tag disabled>{label}</Tag>;
};

export const Closeable = () => {
  const [showTag, setShowTag] = React.useState(true);
  return (
    <div>
      {showTag && (
        <Tag onClick={() => console.log('onClick event')} onActionClick={() => setShowTag(false)}>
          {label}
        </Tag>
      )}
    </div>
  );
};

export const NonCloseable = () => {
  return (
    <Tag closeable={false} onClick={() => console.log('onClick event')}>
      {label}
    </Tag>
  );
};

export const RefOverrides = () => {
  const myRef = React.createRef();
  const [value, setValue] = React.useState<any>('');

  const [css] = useStyletron();

  const f = function (k: any, v: any) {
    return k && v && typeof v !== 'number' ? '' + v : v;
  };

  return (
    <div>
      <div
        style={{
          padding: '16px',
          width: '500px',
        }}
      >
        <_Tag
          ref={myRef}
          overrides={{
            Root: {
              style: {
                borderTopLeftRadius: '4px',
                borderTopRightRadius: '4px',
                borderBottomLeftRadius: '4px',
                borderBottomRightRadius: '4px',
                height: '20px',
              },
            },
            Text: {
              style: {
                fontSize: '14px',
              },
            },
            Action: {
              style: {
                borderTopLeftRadius: '0px',
                borderTopRightRadius: '4px',
                borderBottomLeftRadius: '0px',
                borderBottomRightRadius: '4px',
                height: '20px',
                marginLeft: '3px',
                marginRight: '0px',
                width: 'auto',
              },
            },
          }}
        >
          {label}
        </_Tag>
      </div>
      <div className="m-xl p-l border rounded">
        <Button
          className="mb-l"
          onClick={() => {
            setValue('Check console log \n -------------------------\n ' + JSON.stringify(myRef, f, 4));
            console.log('myRef :: ', myRef);
          }}
        >
          Press to get the REF
        </Button>
        <FormControl label="Ref result">
          <Textarea id="ref" readOnly value={value} className={`mb-l ${css({ minHeight: '200px' })}`}></Textarea>
        </FormControl>
        <FormControl label="Override">
          <Textarea
            id="override"
            readOnly
            className={css({ minHeight: '300px' })}
            value={JSON.stringify(
              {
                Root: {
                  style: {
                    borderTopLeftRadius: '4px',
                    borderTopRightRadius: '4px',
                    borderBottomLeftRadius: '4px',
                    borderBottomRightRadius: '4px',
                    height: '20px',
                    paddingRight: '2px',
                  },
                },
                Text: {
                  style: {
                    fontSize: '14px',
                  },
                },
                Action: {
                  style: {
                    borderTopLeftRadius: '0px',
                    borderTopRightRadius: '4px',
                    borderBottomLeftRadius: '0px',
                    borderBottomRightRadius: '4px',
                    height: '20px',
                    marginLeft: '3px',
                    marginRight: '0px',
                    width: 'auto',
                  },
                },
              },
              null,
              4
            )}
          ></Textarea>
        </FormControl>
      </div>
    </div>
  );
};

import React, { useState } from 'react';

import { Feedback, IPropTypes } from './FeedbackDoc';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Textarea } from '../../Textarea';
import { Button } from '../../Button';
import { Feedback as _Feedback } from '..';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { toaster, ToasterContainer, feedbackOverrides } from '..';

export default {
  title: 'Overlays/Feedback',
  component: Feedback,
  argTypes: {
    kind: { table: { category: 'Theming and layout' } },
    phantom: { table: { category: 'Theming and layout' } },
    closeable: { table: { category: 'Theming and layout' } },
    autoHideDuration: { table: { category: 'Theming and layout' } },
    displayTitleOnTooltip: { table: { category: 'Theming and layout' } },
    noEllipsis: { table: { category: 'Theming and layout' } },
    title: { table: { category: 'Content' } },
    text: { table: { category: 'Content' } },
    externalLink: { table: { category: 'Content' } },
    link: { table: { category: 'Content' } },
    children: { table: { category: 'Content' } },
    onClose: { table: { category: 'Events' }, action: 'onClose' },
    onBlur: { table: { category: 'Events' }, action: 'onBlur' },
    onFocus: { table: { category: 'Events' }, action: 'onFocus' },
    onMouseEnter: { table: { category: 'Events' }, action: 'onMouseEnter' },
    onMouseLeave: { table: { category: 'Events' }, action: 'onMouseLeave' },
    ...getStorybookBaseTableConfig,
    key: { table: { category: 'React attributes' } },
  },
  parameters: {
    docs: {
      source: {
        type: 'code', // It shows all code of story not only the button definition
      },
      description: {
        component: '',
      },
    },
  },
};

const feedbackSimpleText = 'Feedback message';

export const Info = ({ ...args }: IPropTypes) => (
  <Feedback {...args} text={feedbackSimpleText} kind="info" className="w-100" />
);

export const Container = ({ ...args }: IPropTypes) => {
  type INullableReactText = React.ReactText | null;
  const [toastKey, setToastKey] = React.useState<INullableReactText>(null);

  const showToast = () => {
    if (toastKey) {
      toaster.clear(toastKey);
      setToastKey(null);
    } else {
      setToastKey(
        toaster.show('This is the message.', {
          onClose: () => {
            toaster.clear(toastKey);
            setToastKey(null);
          },
          overrides: feedbackOverrides(args, 'negative', { Body: { style: { marginBottom: '16px' } } }),
        })
      );
    }
  };

  return (
    <>
      <ToasterContainer />
      <Button onClick={showToast}>Notification</Button>
    </>
  );
};

export const Success = ({ ...args }: IPropTypes) => (
  <Feedback {...args} text={feedbackSimpleText} kind="positive" className="w-100" />
);

export const Warning = ({ ...args }: IPropTypes) => (
  <Feedback {...args} text={feedbackSimpleText} kind="warning" className="w-100" />
);

export const Error = ({ ...args }: IPropTypes) => (
  <Feedback {...args} text={feedbackSimpleText} kind="negative" className="w-100" />
);

export const Link = ({ ...args }: IPropTypes) => (
  <Feedback
    {...args}
    text={feedbackSimpleText}
    kind="negative"
    link={{ text: 'Undo', url: 'javascript:void(0)' }}
    className="w-100"
  />
);

export const Phantom = ({ ...args }: IPropTypes) => (
  <Feedback {...args} text={feedbackSimpleText} kind="warning" phantom className="w-100" />
);

const feedbackLongText = 'Here is a clear explanation of the message props: autohide duration= 10000';
export const Autohide = ({ ...args }: IPropTypes) => (
  <>
    <Feedback text={feedbackLongText} autoHideDuration={10000} kind="info" className="w-100" />
    <br />
    <Feedback text={feedbackLongText} autoHideDuration={10000} kind="negative" className="w-100" />
    <br />
    <Feedback text={feedbackLongText} kind="warning" autoHideDuration={10000} className="w-100" />
    <br />
    <Feedback text={feedbackLongText} kind="positive" autoHideDuration={20000} className="w-100" />
    <br />
    <Feedback text={feedbackLongText} kind="info" phantom autoHideDuration={20000} className="w-100" />
  </>
);

export const LongText = ({ text, ...args }: IPropTypes) => (
  <Feedback
    {...args}
    link={{ text: `Undo`, url: 'javascript:void(0)' }}
    displayTitleOnTooltip
    text={
      'Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
    }
    className="w-100"
  />
);

export const LongTextNoEllipsis = ({ text, ...args }: IPropTypes) => (
  <div>
    <_Feedback
      {...args}
      link={{ text: `Undo`, url: 'javascript:void(0)' }}
      displayTitleOnTooltip
      noEllipsis
      overrides={{
        Body: {
          style: {
            fontSize: '8px',
          },
        },
      }}
      text={
        'Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Max text length: 150 characters (includes title, message and link text). If text length is more than 150 characters, we will show it with ellipsis. Lorem Ipsum is simply dummy text of the printing and typesetting industry.'
      }
      className="w-100"
    />
  </div>
);

export const Tooltip = ({ link, ...args }: IPropTypes) => (
  <Feedback
    displayTitleOnTooltip
    text={feedbackSimpleText}
    link={{ text: `Undo`, url: 'javascript:void(0)' }}
    className="w-100"
  />
);

export const RefOverrides = () => {
  const myRef = React.createRef();
  const [value, setValue] = useState<any>('');

  const [css] = useStyletron();

  const f = function (k: any, v: any) {
    return k && v && typeof v !== 'number' ? '' + v : v;
  };

  return (
    <div>
      <div
        style={{
          width: '600px',
          padding: '16px',
        }}
      >
        <_Feedback
          text={'Some text'}
          ref={myRef}
          overrides={{
            Body: {
              style: {
                borderTopLeftRadius: '50px',
                borderTopRightRadius: '50px',
                borderBottomLeftRadius: '50px',
                borderBottomRightRadius: '50px',
              },
            },
          }}
        />
      </div>
      <div className="m-xl p-l border rounded">
        <Button
          className="mb-l"
          onClick={() => {
            setValue('Check console log \n -------------------------\n\n ' + JSON.stringify(myRef, f, 4));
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
            id="overrides"
            readOnly
            className={css({ minHeight: '300px' })}
            value={JSON.stringify(
              {
                Body: {
                  style: {
                    borderTopLeftRadius: '50px',
                    borderTopRightRadius: '50px',
                    borderBottomLeftRadius: '50px',
                    borderBottomRightRadius: '50px',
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

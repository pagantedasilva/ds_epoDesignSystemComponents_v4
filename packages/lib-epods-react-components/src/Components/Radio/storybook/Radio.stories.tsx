import React, { useState } from 'react';
import { useStyletron } from '../../../Themes';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Button } from '../../Button';
import { MIcon } from '../../Icon';
import { RadioGroup } from '../../Radio-group';
import { Radio as _Radio } from '../';
import { Textarea } from '../../Textarea';
import MemoRadio, { DocRadio as Radio, IPropTypes } from './RadioDoc';
import { FormControl } from '../../Form-control';
import { RadioGroup as BaseRadioGroup } from '../../Radio-group/base';
import { Radio as BaseRadio } from '../base';

export default {
  title: 'Form/Radio',
  component: Radio,
  argTypes: {
    disabled: { table: { category: 'Status' } },
    children: { table: { category: 'Content' } },
    description: { table: { category: 'Content' } },
    value: { table: { category: 'Control' } },
    onMouseDown: { table: { category: 'Events' }, action: 'onMouseDown' },
    onMouseUp: { table: { category: 'Events' }, action: 'onMouseUp' },
    ...getStorybookBaseTableConfig,
    ...getStorybookFormTableConfig,
    inputRef: { table: { category: 'Baseweb attributes' } },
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

export const Info = ({
  children = 'Medium label. Medium label.',
  description = 'Medium description. Medium description.',
  ...args
}: IPropTypes) => {
  const [value, setValue] = useState('1');
  const [css, theme] = useStyletron();
  const radioHandler = (e: any) => {
    setValue(e.target.value);
  };
  return (
    <RadioGroup name="radio-g" value={value} onChange={radioHandler}>
      <Radio value="1" description={description} data-test="manu-test">
        {children}
        <MIcon icon="info" color="lightblue" size="16px" className={css({ verticalAlign: 'text-top' })}></MIcon>
      </Radio>
      <Radio value="2" description={description}>
        {'Medium label'}
        <MIcon icon="info" color="lightblue" size="16px" className={css({ verticalAlign: 'text-top' })}></MIcon>
      </Radio>
    </RadioGroup>
  );
};

export const RefOverrides = () => {
  const myRef = React.createRef();
  const myGRef = React.createRef<HTMLInputElement>();
  const [value, setValue] = useState<any>('');

  const [rvalue, setRValue] = useState('1');
  const [css, theme] = useStyletron();
  const radioHandler = (e: any) => {
    setRValue(e.target.value);
  };

  const f = function (k: any, v: any) {
    return k && v && typeof v !== 'number' ? '' + v : v;
  };

  const text = 'User communication coming from the system or from another user, i.e., inbox message';

  return (
    <div>
      <div
        style={{
          padding: '16px',
          width: '500px',
        }}
      >
        <RadioGroup ref={myGRef} name="radio-g" value={rvalue} onChange={radioHandler}>
          <_Radio
            ref={myRef}
            value="1"
            description={'Medium description. Medium description.'}
            overrides={{
              RadioMarkOuter: {
                style: {
                  height: '42px',
                  width: '42px',
                },
              },
              RadioMarkInner: {
                style: {
                  height: '6px',
                  width: '6px',
                },
              },
              Label: {
                props: {
                  className: 'bg-ds-light text-white p-xs ml-s rounded',
                },
                style: {
                  marginLeft: '8px',
                },
              },
              Description: {
                style: {
                  marginLeft: '50px',
                  marginTop: '8px',
                  marginBottom: '24px',
                },
              },
            }}
          >
            {'Medium label. Medium label.'}
          </_Radio>
          <_Radio
            value="2"
            description={'Medium description. Medium description.'}
            overrides={{
              RadioMarkOuter: {
                style: {
                  height: '42px',
                  width: '42px',
                },
              },
              RadioMarkInner: {
                style: {
                  height: '6px',
                  width: '6px',
                },
              },
              Label: {
                props: {
                  className: 'bg-ds-light text-white p-xs ml-s rounded',
                },
                style: {
                  marginLeft: '8px',
                },
              },
              Description: {
                style: {
                  marginLeft: '50px',
                  marginTop: '8px',
                  marginBottom: '24px',
                },
              },
            }}
          >
            {'Medium label'}
          </_Radio>
        </RadioGroup>
      </div>
      <div className="m-xl p-l border rounded">
        <Button
          className="mb-l"
          onClick={() => {
            setValue(
              'Check console log \n -------------------------\n' +
                JSON.stringify(myRef, f, 4) +
                '\n\nRadio group ref \n -------------------------\n' +
                JSON.stringify(myGRef, f, 4)
            );
            console.log('myRef :: ', myRef);
            console.log('myGRef :: ', myGRef);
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
                RadioMarkOuter: {
                  style: {
                    height: '42px',
                    width: '42px',
                  },
                },
                RadioMarkInner: {
                  style: {
                    height: '16px',
                    width: '16px',
                  },
                },
                Label: {
                  props: {
                    className: 'bg-ds-light text-white p-xs ml-s rounded',
                  },
                  style: {
                    marginLeft: '8px',
                  },
                },
                Description: {
                  style: {
                    marginLeft: '50px',
                    marginTop: '8px',
                    marginBottom: '24px',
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

export const BaseComponent = ({
  children = 'Medium label. Medium label.',
  description = 'Medium description. Medium description.',
  ...args
}: IPropTypes) => {
  const [value, setValue] = useState('1');
  const [css] = useStyletron();

  const radioHandler = (e: any) => {
    setValue(e.target.value);
  };
  return (
    <BaseRadioGroup name="radio-g" value={value} onChange={radioHandler}>
      <BaseRadio value="1" description={description} data-test="manu-test">
        {children}
        <MIcon icon="info" color="lightblue" size="16px" className={css({ verticalAlign: 'text-top' })}></MIcon>
      </BaseRadio>
      <BaseRadio value="2" description={description}>
        {'Medium label'}
        <MIcon icon="info" color="lightblue" size="16px" className={css({ verticalAlign: 'text-top' })}></MIcon>
      </BaseRadio>
    </BaseRadioGroup>
  );
};

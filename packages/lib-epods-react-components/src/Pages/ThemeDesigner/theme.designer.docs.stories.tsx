//import { DocAvatar as Avatar } from './AvatarDoc';
import React, { useEffect, useState } from 'react';
import { Avatar } from '../../Components/Avatar';
import { Badge } from '../../Components/Badge';
import { Button } from '../../Components/Button';
import { ButtonGroup } from '../../Components/Button-group';
import { Example as CardExample } from '../../Components/Card/storybook/Card.cardfooter.drupal.stories';
import { Checkbox } from '../../Components/Checkbox';
import { PlaygroundLite as TableExample } from '../../Components/Data-table/storybook/Datatable.pg.stories';
import { Playground as IconExample } from '../../Components/Icon/storybook/_Playground.docs.stories';
import { Input } from '../../Components/Input';
import { PlaygroundLite as InputExample } from '../../Components/Input/storybook/_Playground.docs.stories';
import { Notification } from '../../Components/Notification';
import { Example as PanelExample } from '../../Components/Panel/storybook/Panel.panelfooter.drupal.stories';
import { PlaygroundLite as ProgressBarExample } from '../../Components/Progress-bar/storybook/ProgressBar.pg.stories'; /*  */
import { PlaygroundLite as RadioExample } from '../../Components/Radio-group/storybook/Radio.pg.stories';
import { PlaygroundLite as SkeletonExample } from '../../Components/Skeleton/storybook/Skeleton.pg.stories';
import { PlaygroundLite as SliderExample } from '../../Components/Slider/storybook/Slider.pg.stories';
import { PlaygroundLite as TabsExample } from '../../Components/Tabs/storybook/_Playground.docs.stories';
import { Themes as TagExample } from '../../Components/Tag/storybook/Tag.stories';
import { Toggle } from '../../Components/Toggle';
import { useStyletron } from '../../Themes';
import { _colorOptions, _variables, _variablesDropdown, _variablesState } from './theme.designer.utils';

import Fuse from 'fuse.js';
import { Dropdown } from '../../Components/Dropdown';
import { FormControl } from '../../Components/Form-control';

import { OptionListProps, StyledEmptyState, StyledList } from 'baseui/menu';

import { withStyle } from 'baseui';
import { StyledDropdownListItem } from 'baseui/select';
import { FixedSizeList } from 'react-window';
import { MIcon } from '../../Components/Icon';

export default {
  title: 'ThemeDesigner',
  component: Avatar,
  parameters: {},
  decorators: [
    (Story) => (
      <div>
        <Story />
      </div>
    ),
  ],
};

const LIST_ITEM_HEIGHT = 36;
const EMPTY_LIST_HEIGHT = 72;
const MAX_LIST_HEIGHT = 500;
const ListItem = withStyle(StyledDropdownListItem, {
  paddingTop: 0,
  paddingBottom: 0,
  display: 'flex',
  alignItems: 'center',
});

const FixedSizeListItem = ({
  data,
  index,
  style,
}: {
  data: { props: OptionListProps }[];
  index: number;
  style: React.CSSProperties;
}) => {
  const { item, overrides, ...restChildProps } = data[index].props;
  console.log('designer item: ', item);
  return (
    <ListItem
      key={item.id}
      /* style={{
				boxSizing: 'border-box',
				...style,
				width: '98%',
				...optionContentStyle(false, !!data[index].props.$isHighlighted, data[index].props),
			}} */
      {...restChildProps}
    >
      {item.before} - {item.label}
    </ListItem>
  );
};

const VirtualDropdown = React.forwardRef((props: any, ref: any) => {
  const children: any = React.Children.toArray(props.children);
  if (!children[0] || !children[0].props.item) {
    return (
      <StyledList $style={{ height: EMPTY_LIST_HEIGHT + 'px' }} ref={ref}>
        <StyledEmptyState {...children[0].props} />
      </StyledList>
    );
  }

  const height = Math.min(MAX_LIST_HEIGHT, children.length * LIST_ITEM_HEIGHT);

  return (
    <StyledList ref={ref}>
      <FixedSizeList
        width="100%"
        height={height}
        itemCount={children.length}
        itemData={children}
        itemKey={(index: number, data: { props: OptionListProps }[]) => data[index].props.item.id}
        itemSize={LIST_ITEM_HEIGHT}
      >
        {FixedSizeListItem}
      </FixedSizeList>
    </StyledList>
  );
});

export const Example = () => {
  const [css] = useStyletron();
  const [variables, setVariables] = useState<any>({});
  const [colorOptions, setColorOptions] = useState<any>({});
  // const [valueColor, setValueColor] = useState<any>([]);

  useEffect(() => {
    setVariables(_variables);
    setColorOptions(_variablesDropdown);
  }, []);

  const buildStyles = () => {
    let _returnString = '';
    Object.keys(colorOptions).forEach((_val, _key) => {
      _returnString += `
    ${_val}: ${colorOptions[_val][0].id};`;
      //console.log("_returnString", colorOptions[_val][0].id)
    });
    return _returnString;
  };

  const handleVariables = (newValue, key) => {
    // console.log(key, newValue)
    let _new = {};
    _new[key] = newValue;
    setColorOptions({ ...colorOptions, ..._new });
  };

  const [query, setQuery] = useState('');
  const options = {
    includeScore: true,
    keys: ['key'],
  };
  const fuse = new Fuse(
    Object.keys(variables).map((item) => item),
    options
  );
  const results = fuse.search(query);
  const variablesResults = query ? results.map((result) => result.item) : Object.keys(variables).map((item) => item);

  function handleOnSearch({ currentTarget = {} }: any) {
    const { value } = currentTarget;
    setQuery(value);
  }

  const _internalData = {
    notification: {
      text: 'User communication coming from the system or from another user, i.e., inbox message',
      externalLink: { text: 'Take action', action: () => alert('click') },
      link: { text: 'Open page', url: 'javascript:void(0)' },
    },
  };

  const customValueLabel = ({ option }: any) => {
    const styles = (color: string) => {
      return {
        marginRight: '8px',
        height: '16px',
        width: '16px',
        borderRadius: '4px',
        display: 'inline-block',
        backgroundColor: color,
        border: '1px solid var(--epods--color-border)',
      };
    };
    return (
      <React.Fragment>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span style={styles(option.id)}></span> <span style={{ flex: '1 1 auto' }}>{option.label}</span>
        </div>
      </React.Fragment>
    );
  };

  const capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };
  return (
    <div className="container custom-theme border" style={_variablesState(colorOptions)}>
      <div className="row h-100">
        <div className="col border-right bg-light  h-100 scrollable-y">
          <div className="bg my-m p-m border border-light">
            <Button className="ml-s" theme="primary">
              Button
            </Button>
            <Button className="ml-s" theme="secondary">
              Button
            </Button>
            <Button className="ml-s" theme="tertiary">
              Button
            </Button>
            <Button className="ml-s" theme="toggle">
              Button
            </Button>
            <Button className="ml-s" theme="tertiary-phantom">
              Button
            </Button>
            <Button className="ml-s" theme="toggle-phantom">
              Button
            </Button>
          </div>
          <div className="bg my-m p-m border border-light">
            <ButtonGroup mode="radio" initialState={{ selected: 0 }} className="mb-m">
              <Button>Button</Button>
              <Button>Button</Button>
              <Button>Button</Button>
              <Button>Button</Button>
              <Button>Button</Button>
            </ButtonGroup>
            <ButtonGroup mode="radio" initialState={{ selected: 0 }} theme="secondary" className="mb-m">
              <Button>Button</Button>
              <Button>Button</Button>
              <Button>Button</Button>
              <Button>Button</Button>
              <Button>Button</Button>
            </ButtonGroup>
            <ButtonGroup mode="radio" initialState={{ selected: 0 }} theme="tertiary">
              <Button>Button</Button>
              <Button>Button</Button>
              <Button>Button</Button>
              <Button>Button</Button>
              <Button>Button</Button>
            </ButtonGroup>
          </div>
          <div className="row mb-m">
            <div className="col">
              <div className="bg p-m border border-light">
                <Button>Button</Button>
              </div>
            </div>
            <div className="col">
              <div className="bg p-m border border-light">
                <Button>Button</Button>
              </div>
            </div>
          </div>
          <div className="row mb-m">
            <div className="col">
              <div className="bg p-m border border-light">{<CardExample />}</div>
            </div>
            <div className="col">
              <div className="bg p-m border border-light">{<PanelExample />}</div>
            </div>
          </div>
          <div className="bg my-m p-m border border-light">
            <TableExample rowsPerPage={3} paginator />
          </div>
          <div className="row mb-m">
            <div className="col">
              <div className="bg p-m border border-light">
                <Notification
                  text={_internalData.notification.text}
                  externalLink={_internalData.notification.externalLink}
                  link={_internalData.notification.link}
                />
              </div>
            </div>
            <div className="col">
              <div className="bg p-m border border-light">
                <Notification
                  theme="info"
                  text={_internalData.notification.text}
                  externalLink={_internalData.notification.externalLink}
                  link={_internalData.notification.link}
                />
              </div>
            </div>
          </div>
          <div className="row mb-m">
            <div className="col">
              <div className="bg p-m border border-light">
                <Notification
                  theme="positive"
                  text={_internalData.notification.text}
                  externalLink={_internalData.notification.externalLink}
                  link={_internalData.notification.link}
                />
              </div>
            </div>
            <div className="col">
              <div className="bg p-m border border-light">
                <Notification
                  theme="negative"
                  text={_internalData.notification.text}
                  externalLink={_internalData.notification.externalLink}
                  link={_internalData.notification.link}
                />
              </div>
            </div>
          </div>
          <div className="row mb-m">
            <div className="col">
              <div className="bg p-m border border-light">
                <Notification
                  theme="warning"
                  text={_internalData.notification.text}
                  externalLink={_internalData.notification.externalLink}
                  link={_internalData.notification.link}
                />
              </div>
            </div>
            <div className="col">
              <div className="bg p-m border border-light">
                <div className="mb-m">
                  <Toggle />
                  <Toggle checked />
                  <Toggle checked error />
                  <Toggle disabled />
                </div>
                <div className="mb-m">
                  <Toggle innerLabels={['On', 'Off']} />
                  <Toggle checked innerLabels={['On', 'Off']} />
                  <Toggle checked error innerLabels={['On', 'Off']} />
                  <Toggle disabled innerLabels={['On', 'Off']} />
                </div>
                <div>
                  <Toggle>Toggle label</Toggle>
                </div>
              </div>
            </div>
          </div>
          <div className="row mb-m">
            <div className="col">
              <div className="bg p-m border border-light">
                <Checkbox className="mb-m" description="Optional text">
                  Checkbox label
                </Checkbox>
                <Checkbox className="mb-m" checked>
                  Checkbox label
                </Checkbox>
                <Checkbox className="mb-m" checked error>
                  Checkbox label
                </Checkbox>
                <Checkbox className="mb-m" disabled>
                  Checkbox label
                </Checkbox>
              </div>
            </div>
            <div className="col">
              <div className="bg p-m border border-light">{<RadioExample />}</div>
            </div>
          </div>
          <div className="row mb-m">
            <div className="col">
              <div className="bg p-m border border-light">
                {/* <StepperExample
									readOnly={false}
									model={[
										{ label: 'Personal' },
										{ label: 'Seat' },
										{ label: 'Payment' },
										{ label: 'Confirmation' },
									]}
								/> */}
              </div>
            </div>
            <div className="col">
              <div className="bg p-m mb-m border border-light">
                <SliderExample range={false} value={[5]} />
              </div>
              <div className="bg p-m border border-light">
                <ProgressBarExample showLabel value={0} />
              </div>
            </div>
          </div>
          <div className="bg my-m p-m border border-light">
            <InputExample />
          </div>
          <div className="row mb-m">
            <div className="col">
              <div className="bg p-m border border-light">
                <Avatar name="Manuel Calvo" aria-label="Manuel Calvo" />
                <span className=" pl-s text-semibold">Manuel Calvo</span>
              </div>
            </div>
            <div className="col">
              <div className="bg p-m mb-m border border-light">
                <Badge>50</Badge>
                <Badge theme="green" className="ml-m">
                  1
                </Badge>
                <Badge theme="red" className="ml-m">
                  6000
                </Badge>
              </div>
            </div>
            <div className="col">
              <div className="bg p-m mb-m border border-light">
                <IconExample />
              </div>
            </div>
          </div>
          <div className="row mb-m">
            <div className="col">
              <div className="bg p-m border border-light">
                <TagExample />
              </div>
            </div>
            <div className="col">
              <div className="bg p-m mb-m border border-light">
                <div className="mb-m">
                  <TabsExample />
                </div>
              </div>
            </div>
            <div className="col">
              <div className="bg p-m mb-m border border-light">
                <SkeletonExample height={'80px'} width={'150px'} animation />
              </div>
            </div>
          </div>

          <div className="bg my-m p-m border border-light">
            <pre style={{ height: '300px' }} className="border bg-light scrollable-y">
              {`.custom-theme {`}
              {buildStyles()}
              {`}`}
            </pre>
          </div>
        </div>
        <div className="col-xs-6 col-md-4 col-xl2-6  col-xxxl-8 col-xxxl2-4 h-100">
          <div className="bg my-m p-m  h-100 d-flex flex-column ">
            <div style={{}} className="border-bottom border-light">
              <Input
                placeholder="Search"
                aria-label="Search input"
                onChange={handleOnSearch}
                iconBefore="search"
                clearable
                value={query}
                className="mb-m"
              />
            </div>
            <div className="flex-grow-1 scrollable-y pr-m" style={{}}>
              {variablesResults.map((_val, _key) => {
                return (
                  <div className="d-flex justify-content-start">
                    <FormControl
                      label={capitalizeFirstLetter(_val.replace('--epods--', '').split('-').join(' '))}
                      key={+(_key + '0000')}
                      className="col"
                    >
                      {/* <Input value={variables[_val]} key={+(_key + '0001')}
                                        onChange={(e: any) => {
                                            handleVariables(e.target.value, _val);
                                        }} /> */}

                      <div style={{ maxWidth: '280px' }}>
                        <Dropdown
                          options={_colorOptions}
                          key={+(_key + '0002')}
                          searchable
                          clearable={false}
                          getValueLabel={customValueLabel}
                          maxDropdownHeight="400px"
                          creatable
                          //value={_colorOptionsCtrl[variables[_val].replace('var(', '').replace(')', '')]}
                          value={colorOptions[_val]}
                          onChange={(params) => {
                            handleVariables(params.value, _val);
                          }}
                          labelKey="id"
                          valueKey="label"
                          overrides={{ Dropdown: { component: VirtualDropdown } }}
                          //onChange={({ value }) => setValue(value)}
                          //value={value}
                        />
                      </div>
                    </FormControl>
                    <FormControl label="" className={css({ width: '50px' })}>
                      <Button
                        theme="secondary"
                        className=""
                        startEnhancer={<MIcon icon="undo" size="small" />}
                        aria-label="undo"
                        onClick={() => {
                          handleVariables(_variablesDropdown[_val], _val);
                        }}
                      />
                    </FormControl>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

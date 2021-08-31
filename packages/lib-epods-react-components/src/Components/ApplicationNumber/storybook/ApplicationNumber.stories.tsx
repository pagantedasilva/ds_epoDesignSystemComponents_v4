import * as React from 'react';
import { ApplicationNumber } from "../index";
import { getStorybookBaseTableConfig } from "../../../Utilities/types/SharedProps";
import { FormControl } from "../../Form-control";
import { Dropdown } from "../../Dropdown";
import { useState } from "react";
import { useStyletron } from "../../../Themes";
import { TPhaseTypes } from "../types";
import { NestedMenus, StatefulMenu } from "baseui/menu";
import { PLACEMENT, StatefulPopover } from "baseui/popover";
import { Button } from "../../Button";
import { MIcon } from "../../Icon";
import { Theme } from "../../../Themes/themeProvider/ThemeProvider";

export default {
  title: 'Information/ApplicationNumber',
  component: ApplicationNumber,
  argTypes: {
    ...getStorybookBaseTableConfig,
  },
  parameters: {
    actions: {
    },
    docs: {
      source: {
      },
      description: {
        component: '',
      },
    },
  },
};

const phaseOptions = [
  { label: 'Search', id: 'search' },
  { label: 'Examination', id: 'examination' },
  { label: 'Opposition', id: 'opposition' },
  { label: 'Appeal', id: 'appeal' },
  { label: 'Post grand', id: 'post grand' },
  { label: 'Default', id: 'default' },
];

const appNumberOptions = [
  { label: 'PCT 1234 567 89', id: 'pct' },
  { label: 'EP 1234 567 89', id: 'ep' },
  { label: 'FA 1234 567 89', id: 'fa' },
  { label: 'FS 1234 567 89', id: 'fs' },
  { label: 'BO 1234 567 89', id: 'bo' },
  { label: 'GO 1234 567 89', id: 'go' },
  { label: 'RO 1234 567 89', id: 'ro' },
  { label: 'CO 1234 567 89', id: 'co' },
  { label: 'IO 1234 567 89', id: 'io' },
  { label: 'MO 1234 567 89', id: 'mo' },
  { label: 'SN 1234 567 89', id: 'sn' },
  { label: 'LT 1234 567 89', id: 'lt' },
  { label: 'NO 1234 567 89', id: 'no' },
  { label: 'TO 1234 567 89', id: 'to' },
  { label: 'Default', id: 'default' },
];

export const Basic = () => {
  const [phaseValue, setPhaseValue] = useState<({ label: string, id: TPhaseTypes })[]>([{ label: 'Search', id: 'search' }]);
  const [appNumberValue, setAppNumberValue] = useState<({ label: string, id: string })[]>([{ label: 'PCT 1234 567 89', id: 'pct' },]);
  const [css] = useStyletron();

  return <div className="d-flex flex-column align-items-center">
    <div className="d-flex">
      <FormControl
        caption="Select the phase"
        label={
          <>
            Phase
          </>
        }
      >
        <Dropdown
          className={css({ width: '30rem', marginRight: '2rem' })}
          id="epo-dropdown-82728"
          value={phaseValue}
          onChange={params => setPhaseValue(params.value)}
          options={phaseOptions}
        />
      </FormControl>
      <FormControl
        caption="Select the application number"
        label={
          <>
            Application number
          </>
        }
      >
        <Dropdown
          className={css({ width: '30rem' })}
          id="epo-dropdown-82729"
          value={appNumberValue}
          onChange={params => setAppNumberValue(params.value)}
          options={appNumberOptions}
        />
      </FormControl>
    </div>
    <div className="mt-l">
      <ApplicationNumber
        phase={phaseValue[0].id || 'default'}
        data-epo="epo-application-number"
        number={appNumberValue[0].label || 'default'}
      />
    </div>
  </div>
}

export const ApplicationNumberWithoutPhase = () => {
  const [phaseValue, setPhaseValue] = useState<({ label: string, id: TPhaseTypes })[]>([{ label: 'Search', id: 'search' }]);
  const [appNumberValue, setAppNumberValue] = useState<({ label: string, id: string })[]>([{ label: 'PCT 1234 567 89', id: 'pct' },]);
  const [css] = useStyletron();

  return <div className="d-flex flex-column align-items-center">
    <div className="d-flex">
      <FormControl
        caption="Select the application number"
        label={
          <>
            Application number
          </>
        }
      >
        <Dropdown
          className={css({ width: '30rem' })}
          id="epo-dropdown-82729"
          value={appNumberValue}
          onChange={params => setAppNumberValue(params.value)}
          options={appNumberOptions}
        />
      </FormControl>
    </div>
    <div className="mt-l">
      <ApplicationNumber
        data-epo="epo-application-number"
        number={appNumberValue[0].label || 'default'}
      />
    </div>
  </div>
}

export const DisplayDossierNumber = () => {
  const [phaseValue, setPhaseValue] = useState<({ label: string, id: TPhaseTypes })[]>([{ label: 'Search', id: 'search' }]);
  const [appNumberValue, setAppNumberValue] = useState<({ label: string, id: string })[]>([{ label: 'PCT 1234 567 89', id: 'pct' },]);
  const [css] = useStyletron();

  return <div className="d-flex flex-column align-items-center">
    <div className="d-flex">
      <FormControl
        caption="Select the phase"
        label={
          <>
            Phase
          </>
        }
      >
        <Dropdown
          className={css({ width: '30rem', marginRight: '2rem' })}
          id="epo-dropdown-82728"
          value={phaseValue}
          onChange={params => setPhaseValue(params.value)}
          options={phaseOptions}
        />
      </FormControl>
      <FormControl
        caption="Select the application number"
        label={
          <>
            Application number
          </>
        }
      >
        <Dropdown
          className={css({ width: '30rem' })}
          id="epo-dropdown-82729"
          value={appNumberValue}
          onChange={params => setAppNumberValue(params.value)}
          options={appNumberOptions}
        />
      </FormControl>
    </div>
    <div className="mt-l">
      <ApplicationNumber
        phase={phaseValue[0].id || 'default'}
        data-epo="epo-application-number"
        number={appNumberValue[0].label || 'default'}
        dossierNumber="SA 154 38987"
      />
    </div>
  </div>
}

const ListItemStyle = ({$theme, $isHighlighted, $disabled }:{ $theme: typeof Theme, $isHighlighted: boolean }) => {
    return {
      color: $disabled ? 'var(--epods--color-grey-600)' : 'var(--epods--color-grey-950)',
      marginLeft: '0.4rem',
      marginRight: '0.4rem',
      backgroundColor: $isHighlighted && !$disabled ? 'var(--epods--color-blue-50)' : 'none',
      borderRadius: $disabled ? 0 : 'var(--epods--border-radius)',
      border: 'var(--epods--border-width) solid transparent',
      borderBottom: $disabled ?
        'var(--epods--border-width) solid var(--epods--color-grey-600)' : 'var(--epods--border-width) solid var(--epods--color-grey-0)',
      ':hover': {
        border: $disabled ? 'var(--epods--border-width) solid transparent' : '1px solid var(--epods--color-grey-950)',
        backgroundColor: 'transparent',
      },
    };
}

const SampleMenu = (props) => {
  const [css] = useStyletron();

  return <StatefulMenu items={props.items}
                       onItemSelect={item => {
                         props.onItemSelect(item);
                         props.close();
                       }}
                       overrides={{
                         List: {
                           style: {
                             width: '24.8rem',
                           },
                         },
                         Option: {
                           props: {
                             getItemLabel: (item: any) => {
                               const flexJustifyItems = item.iconAfter ? ' justify-content-between' : '';

                               return <div className={`d-flex align-items-center ${flexJustifyItems}`}>
                                 {item.iconBefore && <MIcon
                                   icon={item.iconBefore}
                                   size="var(--epods--icon-size-small)"
                                   color="var(--epods--color-grey-900)"
                                   title={item.icon}
                                   className={css({ paddingRight: 'var(--epods--space-inset-s)' })}
                                 />}
                                 {item.label}
                                 {item.iconAfter && <MIcon
                                   icon={item.iconAfter}
                                   size="var(--epods--icon-size-small)"
                                   color="var(--epods--color-grey-900)"
                                   title={item.icon}
                                   className={css({ paddingRight: 'var(--epods--space-inset-s)' })}
                                 />}
                               </div>
                             },
                             overrides: {
                               ListItem: {
                                 style: ListItemStyle,
                               },
                             },
                           },
                         }
                       }} />
}

const SamplePopover = (props: { items: [{label: string}], appNumber: string}) => {
  const onItemSelect = (parameter: any) => {
    console.log(parameter, ' was selected');

    if (parameter.item.label.toLowerCase() === 'copy') {
      navigator.clipboard.writeText(props.appNumber);
    }

    if (parameter.item.label.toLowerCase() === 'open in:') {
      navigator.clipboard.writeText(props.appNumber);
    }
  }

  return <StatefulPopover
    focusLock
    placement={PLACEMENT.bottomLeft}
    content={({ close }) => (
      <NestedMenus>
        <SampleMenu close={close} items={props.items} onItemSelect={onItemSelect}/>
      </NestedMenus>
    )}>
    <Button className="ml-s h-auto p-xs"
            theme="tertiary"
            endEnhancer={() => <MIcon icon="more_vert" size="2.4rem" title="Open menu" />} />
  </StatefulPopover>
}

export const ApplicationNumberWithMenu = () => {
  const [phaseValue, setPhaseValue] = useState<({ label: string, id: TPhaseTypes })[]>([{ label: 'Search', id: 'search' }]);
  const [appNumberValue, setAppNumberValue] = useState<({ label: string, id: string })[]>([{ label: 'PCT 1234 567 89', id: 'pct' },]);
  const [css] = useStyletron();

  const items = [
      { label: 'Copy', iconBefore: 'create' },
      { label: 'Share with...', iconBefore: 'share' },
      { label: 'Open in:', disabled: true },
      { label: 'DI+', iconAfter: 'launch', href: '//www.example.com/apple' },
      { label: 'Phoenix', iconAfter: 'launch', href: '//www.example.com/apple' },
      { label: 'Muse', iconAfter: 'launch', href: '//www.example.com/apple' },
  ];

  return <div className="d-flex flex-column align-items-center">
    <div className="d-flex">
      <FormControl
        caption="Select the phase"
        label={
          <>
            Phase
          </>
        }
      >
        <Dropdown
          className={css({ width: '30rem', marginRight: '2rem' })}
          id="epo-dropdown-82728"
          value={phaseValue}
          onChange={params => setPhaseValue(params.value)}
          options={phaseOptions}
        />
      </FormControl>
      <FormControl
        caption="Select the application number"
        label={
          <>
            Application number
          </>
        }
      >
        <Dropdown
          className={css({ width: '30rem' })}
          id="epo-dropdown-82729"
          value={appNumberValue}
          onChange={params => setAppNumberValue(params.value)}
          options={appNumberOptions}
        />
      </FormControl>
    </div>
    <div className="mt-l">
      <ApplicationNumber
        phase={phaseValue[0].id || 'default'}
        data-epo="epo-application-number"
        number={appNumberValue[0].label || 'default'}
        dossierNumber="SA 154 38987"
        childrenMenu={<SamplePopover items={items} appNumber={appNumberValue[0].label}/>}
      />
    </div>
  </div>
}
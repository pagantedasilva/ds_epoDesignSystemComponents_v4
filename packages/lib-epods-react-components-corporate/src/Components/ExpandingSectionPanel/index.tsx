import { useStyletron } from '@epo/epods-react-components/lib/Themes';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Checkbox } from '../Checkbox';
import { StatefulPanel } from '../Panel';
import {
  descriptionStyle,
  flexChildStyle,
  flexContainerStyle,
  headerDescriptionStyles,
  headerTextStyle,
  headlineStyle,
  lineContainerStyle,
  lineStyle,
  panelOverrides,
  textContainerStyle,
} from './styles';
import { HeadlineProps, ExpandingSectionPanelContextType, HeadlinesPanelProps, IHeadline } from './types';
import { Truncated } from './utils';

const ExpandingSectionPanelContext = createContext<ExpandingSectionPanelContextType | null>(null);

const LineSeparator = ({ separatorText = 'Or only specific fields' }: { separatorText?: string }) => {
  const [css] = useStyletron();
  return (
    <div className={css(lineContainerStyle)}>
      <hr className={css(lineStyle)} />
      <div className={css(textContainerStyle)}>
        <Truncated>{separatorText}</Truncated>
      </div>
    </div>
  );
};

const renderHeader = (
  setHeadlinesList: React.Dispatch<React.SetStateAction<IHeadline[]>>,
  headerCheckboxProps: { isIndeterminate: boolean; checked: boolean },
  header?: React.ReactNode | string,
  description?: React.ReactNode | string
) => {
  const [css] = useStyletron();
  return (
    <div className="d-flex justify-content-between align-items-center w-100 m-0">
      <div className="d-flex m-0 mr-m align-self-start">
        <Checkbox
          {...headerCheckboxProps}
          onChange={() =>
            setHeadlinesList((value) =>
              value.map((headline) => ({
                ...headline,
                checked: !headerCheckboxProps.checked,
              }))
            )
          }
        />
      </div>
      <div className="d-flex m-0 mr-l flex-column">
        <div className={`m-0 mb-s ${css(headerTextStyle)}`}>{header}</div>
        <div className={`m-0 ${css(headerDescriptionStyles)}`}>{description}</div>
      </div>
    </div>
  );
};

export const ExpandingSectionPanel = React.forwardRef<HTMLElement, HeadlinesPanelProps>((props, ref) => {
  const { children, title, subtitle, expanded = false, separatorText, ...rest } = props;
  const [css] = useStyletron();
  const [headlinesList, setHeadlinesList] = useState<IHeadline[]>([]);
  const [isExpanded, setIsExpanded] = useState<boolean>(expanded);
  const [headerCheckboxProps, setHeaderCheckboxProps] = useState({ isIndeterminate: false, checked: false });

  // Generates the HeadlinesList for the context.
  useEffect(() => {
    const initialHeadlinesList: IHeadline[] = [];
    React.Children.forEach(children, (child) => {
      if (React.isValidElement(child)) {
        initialHeadlinesList.push({
          checked: child.props.checked || false,
          id: child.props.id || uuidv4(), // TODO: Change to useId on v4.
        });
      }
    });
    setHeadlinesList(initialHeadlinesList);
  }, [children]);

  // Generates the HeaderCheckbox props.
  useEffect(() => {
    const checkedLength = headlinesList.filter((headline) => headline.checked).length;
    setHeaderCheckboxProps(
      checkedLength === headlinesList.length
        ? { isIndeterminate: false, checked: true }
        : checkedLength > 0
          ? { isIndeterminate: true, checked: false }
          : { isIndeterminate: false, checked: false }
    );
  }, [headlinesList]);

  const value = useMemo(() => ({ headlinesList, setHeadlinesList }), [headlinesList]);

  return (
    <StatefulPanel
      {...rest}
      onChange={() => setIsExpanded((value) => !value)}
      hideSeparator={!!separatorText}
      title={renderHeader(setHeadlinesList, headerCheckboxProps, title, subtitle)}
      overrides={panelOverrides(isExpanded)}
      chevronPlacement="right"
    >
      {separatorText && <LineSeparator separatorText={separatorText} />}
      <ExpandingSectionPanelContext.Provider value={value}>
        <div className={css(flexContainerStyle)}>
          {React.Children.map(children, (child, index) =>
            React.isValidElement(child) ? (
              <div className={css(flexChildStyle)}>
                {React.cloneElement(child, { ...child.props, id: headlinesList[index]?.id })}
              </div>
            ) : null
          )}
        </div>
      </ExpandingSectionPanelContext.Provider>
    </StatefulPanel>
  );
});

export const HeadlineComponent = React.forwardRef<HTMLElement, HeadlineProps>((props, ref) => {
  const { checked: initialChecked, id, headline, description, onChange } = props;
  const [css] = useStyletron();
  const [internalChecked, setInternalChecked] = useState(initialChecked);
  const context = useContext(ExpandingSectionPanelContext);

  const isChecked = () => {
    if (context) {
      const { headlinesList } = context;
      return headlinesList.find((value) => value.id === id)?.checked;
    }
    return internalChecked;
  };

  const handleCheckboxChange = (event) => {
    if (onChange) {
      onChange(event);
    }
    setInternalChecked(() => {
      const newCheckState = !isChecked();
      if (context) {
        const { setHeadlinesList } = context;
        setHeadlinesList((prevHeadlinesList) =>
          prevHeadlinesList.map((headline) => (headline.id === id ? { ...headline, checked: newCheckState } : headline))
        );
      }
      return newCheckState;
    });
  };

  return (
    <div className="d-flex justify-content-between align-items-center w-100 m-0">
      <div className="d-flex m-0 mr-m align-self-start">
        <Checkbox checked={isChecked()} onChange={handleCheckboxChange} />
      </div>
      <div className="d-flex m-0 mr-l flex-column">
        <div className={`m-0 ${css(headlineStyle)}`}>{headline}</div>
        <div className={`m-0 ${css(descriptionStyle)}`}>{description}</div>
      </div>
    </div>
  );
});

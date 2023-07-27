/** @jsx jsx */
/** @jsxFrag React.Fragment */
import { css, jsx } from '@emotion/react';
import React from 'react';
import { isString } from 'lodash-es';

import {
  isPqlFilter,
  TYPE,
  A_TOP_UP_TYPE_NAMES,
} from '../../../../../../constants/FilterWidgetConstants';

import {
  ABSTRACTS_SOURCE,
  convertSameFilterValue,
  SOURCE_ALIASES,
} from '../../../../../Search/constants/FilterConstants';
import { sessionMarkerColours } from '../../../../../../services/sessions';

import {
  TDateFilterValue,
  TDrawerFilterValue,
  TFilterEntry,
  TFilterValue,
  TSizeFilterValue,
  TStringFilterValue,
} from '../SessionEvents.types';
import { useStyletron } from 'styletron-react';


// const markerStyle = css`
//   text-align: center;
//   align-items: center;
//   height: var(--epods--line-height-p);
//   width: var(--epods--line-height-p);
//   padding: 0;
//   display: inline-block;
//   line-height: var(--epods--line-height-p);
//   flex: none;
//   border: 1px solid #eee;
// `;

// const filterValueStyle = css`
//   color: var(--epods--color-grey-950);
// `;

const capitalise = (value: string) => {
  return value.toLowerCase().replace(/\b\w/g, (matchedValue) => matchedValue.toUpperCase());
};

interface MarkerProps {
  marker: string;
}

function Marker(props: MarkerProps) {
  const colours = sessionMarkerColours() ?? {};
  const markerColor = colours[props.marker] ?? {};
  const [css] = useStyletron();
  return (
    <span
      // css={markerStyle}
      className={css({
        backgroundColor: `${markerColor.bgcolor}`,
        color: `${markerColor.color}`,
        textAlign: "center",
        alignItems: "center",
        height: "var(--epods--line-height-p)",
        width: "var(--epods--line-height-p)",
        padding: "0",
        display: "inline-block",
        lineHeight: "var(--epods--line-height-p)",
        flex: "none",
        border: "1px solid #eee"
      })}
    >
      {props.marker.substring(1)}
    </span>
  );
}

interface LangProps {
  lang: string;
}
function Lang(props: LangProps) {
  return <span>{props.lang.toUpperCase()}</span>;
}

interface TimelinessProps {
  timelessValue: string;
}
function Timeliness(props: TimelinessProps) {
  return (
    <React.Fragment>
      {capitalise(props.timelessValue.replace(/-/g, ' ')).replace(/\bor\b/gi, 'or')}
    </React.Fragment>
  );
}

interface DateRangeProps {
  rangeValue: TDateFilterValue;
}
function DateRange(props: DateRangeProps) {
  return (
    <React.Fragment>
      range: {props.rangeValue.gte} to {props.rangeValue.lte}
    </React.Fragment>
  );
}

interface DocSizeProps {
  sizeValue: TSizeFilterValue;
}
function DocSize(props: DocSizeProps) {
  return (
    <React.Fragment>
      from {props.sizeValue.from} to {props.sizeValue.to}
    </React.Fragment>
  );
}

interface JoinedFilterValueProps {
  name: string;
  value: string | TFilterValue | TFilterValue[];
}
function JoinedFilterValue(props: JoinedFilterValueProps) {
  const { name, value } = props;
  let values;
  if (Array.isArray(value)) {
    values = value
      ?.filter((curValue) => curValue)
      ?.map((curValue) => {
        if (name === TYPE.MARKERS || name === TYPE.BUCKET) {
          return <Marker marker={curValue as TStringFilterValue} />;
        } else if (name === TYPE.LANG) {
          return <Lang lang={curValue as TStringFilterValue} />;
        } else if (name === TYPE.DATES) {
          return <Timeliness timelessValue={curValue as TStringFilterValue} />;
        } else if (name === TYPE.INVENTOR || name === TYPE.KEYWORDS) {
          return capitalise(curValue as TStringFilterValue);
        } else if (name === TYPE.DATE_RANGE) {
          return <DateRange rangeValue={curValue as TDateFilterValue} />;
        } else if (name === TYPE.DOC_SIZE_LIMIT) {
          return <DocSize sizeValue={curValue as TSizeFilterValue} />;
        } else if (name === TYPE.DATA_SOURCE && curValue === ABSTRACTS_SOURCE) {
          return SOURCE_ALIASES[ABSTRACTS_SOURCE];
        } else if (name === TYPE.PUB_PQL) {
          return convertSameFilterValue(curValue as TStringFilterValue);
        } else if ([TYPE.SAME, TYPE.ROLE].includes(name)) {
          return curValue;
        } else if (name === TYPE.A_TOP_UP) {
          return A_TOP_UP_TYPE_NAMES[curValue as TStringFilterValue] || curValue;
        } else if (name === TYPE.DRAWERS || name === TYPE.PRE_SEARCH) {
          const drawerValue = curValue as TDrawerFilterValue | TStringFilterValue;
          if (typeof drawerValue === 'string') {
            return drawerValue.toUpperCase();
          } else if ('name' in drawerValue) {
            return ((isString(drawerValue?.name) && drawerValue?.name) || '').toUpperCase();
          }
        }
        return ((isString(curValue) && (curValue as TStringFilterValue)) || '').toUpperCase();
      })
      ?.map((curValue, index) => {
        return (
          <React.Fragment key={`joined-filter-value-${index}`}>
            {!!index && <span>{name === TYPE.BUCKET ? '' : ' OR '}</span>}
            {curValue}
          </React.Fragment>
        );
      });
  } else {
    values = value;
  }
  if (name !== TYPE.BUCKET && value.length > 1) {
    return <React.Fragment>({values})</React.Fragment>;
  } else {
    return <React.Fragment>{values}</React.Fragment>;
  }
}

interface FilterValueProps {
  filterName: string;
  filterEntries: TFilterEntry[];
}
const FilterValue = (props: FilterValueProps) => {
  const { filterName } = props;
  let { filterEntries } = props;

  const parsedFilterEntries = filterEntries
    .filter((entry) => entry.value)
    ?.map((entry, index) => {
      const entryKey = `filter-value-entry-${index}`;
      const value = entry.value;
      const isNot = entry.op === 'not';
      let newValue;
      if (filterName === TYPE.FAMN) {
        newValue = <React.Fragment>{isNot ? 'Hide' : 'Show'}</React.Fragment>;
      } else if (value.length > 1 && value[0] === 'not') {
        newValue = (
          <React.Fragment>
            NOT (<JoinedFilterValue name={filterName} value={value[1]} />)
          </React.Fragment>
        );
      } else {
        let joinedValue = <React.Fragment />;
        if (isPqlFilter(filterName)) {
          joinedValue = <JoinedFilterValue name={filterName} value={entry?.pqlLabel ?? ''} />;
        } else {
          joinedValue = <JoinedFilterValue name={filterName} value={value} />;
        }
        if (isNot && value.length > 1) {
          newValue = <React.Fragment>NOT {joinedValue}</React.Fragment>;
        } else if (isNot) {
          newValue = <React.Fragment>NOT ({joinedValue})</React.Fragment>;
        } else {
          newValue = joinedValue;
        }
      }
      return <React.Fragment key={entryKey}>{newValue}</React.Fragment>;
    });

  return (
    <span style={{color: "var(--epods--color-grey-950)"}} data-testid="inner-submenu-filter-value">
      {parsedFilterEntries?.map((item, index) => {
        return (
          <React.Fragment key={`filter-value-${index}`}>
            {!!index && <span> AND </span>}
            {item}
          </React.Fragment>
        );
      })}
    </span>
  );
};

export default FilterValue;

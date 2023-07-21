/** @jsx jsx */
/** @jsxFrag React.Fragment */
import { css, jsx } from '@emotion/react';
import React from 'react';
import { FILTERS_MAP } from 'constants/FilterWidgetConstants';

// const labelCss = css`
//   color: var(--epods--color-grey-600);
// `;

interface Props {
  filterName: string;
}

const FilterName = (props: Props) => {
  const { filterName } = props;

  return (
    <span style={{color: "var(--epods--color-grey-600)"}} data-testid="inner-submenu-filter-name">
      {FILTERS_MAP[filterName] || filterName}:&nbsp;
    </span>
  );
};

export default FilterName;

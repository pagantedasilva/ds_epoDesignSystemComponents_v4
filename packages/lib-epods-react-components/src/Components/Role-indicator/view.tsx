import React from 'react';
import { StyleObject } from 'styletron-react';
import { RoleIndicatorProps } from '.';
import { useStyletron } from '../../Themes';
import { Tooltip } from '../Tooltip';
import { Paragraph } from '../Typography';
import { rootStyles } from './styles';
import { RoleIndicatorAvatar } from './viewAvatar';
import { Name } from './viewName';

export const View = (
  {
    code,
    name,
    size = 'default',
    outlined = true,
    avatarProps,
    nameProps,
    className,
    clampLine,
    letterBreak,
    asBadge = true,
    onlyAvatar,
    nameTooltipPlacement = 'auto',
    tooltipPlacement = 'auto',
    tooltipText,
  }: RoleIndicatorProps,
  ref: any
) => {
  const [css] = useStyletron();
  const tooltipContent = tooltipText ? tooltipText : `${code}: ${name}`;

  return (
    <div
      className={`${className} ${css(rootStyles as StyleObject)}`}
      ref={ref}
      data-testid="epo-roleindicator"
      data-epo="epo-roleindicator"
    >
      <Tooltip
        content={
          <Paragraph size={size} className={'my-xs ' + css({ color: 'inherit !important' })}>
            {tooltipContent}
          </Paragraph>
        }
        placement={tooltipPlacement}
        triggerType="hover"
        ignoreBoundary
      >
        <div>
          <RoleIndicatorAvatar avatarProps={avatarProps} code={code} size={size} outlined={outlined} />
        </div>
      </Tooltip>
      {!onlyAvatar && (
        <Name
          {...nameProps}
          clampLine={clampLine}
          letterBreak={letterBreak}
          size={size}
          asBadge={asBadge}
          tooltipPlacement={nameTooltipPlacement}
          tooltipText={tooltipContent}
        >
          {name}
        </Name>
      )}
    </div>
  );
};

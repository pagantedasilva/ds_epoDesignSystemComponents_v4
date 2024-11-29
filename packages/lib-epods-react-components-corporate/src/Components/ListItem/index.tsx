import React, { ReactNode, useRef } from 'react';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Implode } from '@epo/epods-react-components/lib/Components/Implode';
import { LocationOn } from '@epo/epods-svg-icons/lib/Icons/LocationOn';
import { Badge } from '../Badge';
import { CorporateBadge } from '../CorporateBadge';
import {
  itemListArrowMobileStyles,
  itemListArrowStyles,
  itemListFlexStyles,
  itemListImageStyles,
  itemListLongText,
  itemListWidthStyles,
} from './styles';
import { Button } from '../Button';
import { useStyletron } from '../../Themes';
import { useSimpleFocusManager } from '@epo/epods-react-components/lib/Lib/SimpleFocusManager';
import { CalendarBadge, CalendarBadgeDay, CalendarBadgeMonth } from '../CalendarBadge';
import { Tag } from '../Tag';

export interface ListItemProps {
  image?: ReactNode;
  eventP?: ReactNode;
  title?: ReactNode;
  subtitle?: ReactNode;
  description?: ReactNode;
  date?: string;
  type?: 'Basic' | 'News' | 'Event' | 'FAQ' | 'Artist' | 'Procedural' | 'Publication' | 'Video';
  likes?: number;
  locationTags?: string[];
  breadCrumbs?: { label: string; action?: any }[];
  registration?: boolean;
  tags?: { label: string; action?: any }[];
  calendar?: Date;
  arrow?: boolean;
  download?: boolean;
  languages?: string[];
  simpleIcon?: string | boolean;
  actionsIcon?: { icon: string; action: any }[];
  header?: string;
  onKeyDown?: (e: any) => void;
  dataKbKey?: number;
  disableResponsiveness?: boolean;
  floatingActions?: boolean;
  rootClassName?: string;
  className?: string;
  mainContentClassName?: string;
  imageClassName?: string;
}

export const ListItem = ({
  title,
  subtitle,
  eventP,
  image,
  date,
  type,
  likes,
  tags,
  registration,
  breadCrumbs,
  locationTags,
  description,
  calendar,
  languages,
  simpleIcon = 'navigate_next',
  actionsIcon,
  header,
  onKeyDown,
  dataKbKey,
  disableResponsiveness = false,
  floatingActions = false,
  rootClassName,
  className,
  mainContentClassName,
  imageClassName,
}: ListItemProps) => {
  let icon = 'language';

  if (type === 'News') {
    icon = 'newspaper_variant_outline';
  } else if (type === 'Event') {
    icon = 'event_date';
  } else if (type === 'FAQ') {
    icon = 'help_outline';
  } else if (type === 'Artist') {
    icon = 'palette';
  } else if (type === 'Procedural' || type === 'Publication') {
    icon = '';
  }

  const hasSpecialLocation = locationTags?.includes('The Hague') || locationTags?.includes('Munich');
  const { handleKeyDown, setupParent } = useSimpleFocusManager({ xaxisarrows: false, itemFlag: 'my-custom-key' });
  const {
    focusNext,
    focusPrevious,
    setupParent: setupParentBreadcrumbs,
  } = useSimpleFocusManager({ xaxisarrows: false });

  const titleRef = useRef<HTMLAnchorElement | null>(null);

  const [css] = useStyletron();

  return (
    <div
      className={`${rootClassName ?? ''}  ${css(itemListWidthStyles(disableResponsiveness))}`}
      onKeyDown={onKeyDown}
      onClick={() => titleRef.current?.focus()}
    >
      <div
        className={`${className ?? ''} ${css({
          borderTop: '1px solid var(--epods--color-border)',
          borderBottom: '1px solid var(--epods--color-border)',
          margin: 'var(--epods--space-inset-xxs)',
        })} rounded py-m d-flex align-items-strech justify-content-between position-relative`}
      >
        <div
          className={`d-flex align-items-stretch justify-content-start mb-xxs ${css(itemListFlexStyles(disableResponsiveness))}`}
        >
          {(image || calendar) && (
            <div className={`${imageClassName ?? ''} ${css(itemListImageStyles(disableResponsiveness))}`}>
              {image}
              {calendar && (
                <CalendarBadge
                  className={`${css({
                    position: image ? 'absolute' : 'relative',
                    bottom: 'var(--epods--space-inset-xs)',
                    right: 'var(--epods--space-inset-xs)',
                  })}`}
                >
                  <CalendarBadgeMonth>{calendar.toLocaleString('en-GB', { month: 'short' })}</CalendarBadgeMonth>
                  <CalendarBadgeDay>{calendar.getDate()}</CalendarBadgeDay>
                </CalendarBadge>
              )}
            </div>
          )}

          {eventP && <div className="d-flex">{eventP}</div>}
          <div className="">
            <div className={`${mainContentClassName ?? ''} mt-xxs mb-xxs`}>
              {type && type == 'Publication' && (
                <h4 className={`m-0 mb-xxs mt-xxs text-primary ${css(itemListLongText(disableResponsiveness))}`}>
                  {header}
                </h4>
              )}
              {(date || (type && type !== 'Procedural' && type !== 'Publication') || likes) && (
                <Implode
                  separator={<MIcon icon="dot_view" size="11px" />}
                  className="flex-wrap"
                  listClassName="flex-wrap"
                >
                  {date && <div className="text-semibold c6">{date}</div>}
                  {type && (
                    <div className="d-flex align-items-center">
                      <MIcon icon={icon} size="14px" />
                      <div className="text-semibold c6 ml-xs">{type}</div>
                    </div>
                  )}
                  {likes && (
                    <div className="d-flex align-items-center">
                      <MIcon icon="thumb_up" size="14px" />
                      <div className="text-semibold c6 ml-xs">{likes}</div>
                    </div>
                  )}
                </Implode>
              )}

              {title && (
                <h5 className={`m-0 mb-xxs mt-xxs text-primary ${css(itemListLongText(disableResponsiveness))}`}>
                  {
                    <a
                      className={`epo-item-title ${css(itemListLongText(disableResponsiveness))}`}
                      href="#"
                      data-kb-key={dataKbKey}
                      ref={titleRef}
                    >
                      {title}
                    </a>
                  }
                </h5>
              )}
              {subtitle && <p className="text-wrap c5s text-primary mb-0 mt-xxs text-semibold">{subtitle}</p>}
              {description && <p className="text-wrap c5s text-primary mb-0 mt-xxs">{description}</p>}
              {locationTags && (
                <div
                  className=" mt-m mb-0"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  <Implode
                    separator={<MIcon icon="dot_view" size="11px" color="var(--epods--color-text-primary)" />}
                    className="flex-wrap"
                    listClassName="flex-wrap"
                  >
                    {locationTags.map((tag, index) => (
                      <div className="d-flex align-items-center text-nowrap text-semibold c5s" key={index}>
                        {(hasSpecialLocation && (tag === 'The Hague' || tag === 'Munich')) || !hasSpecialLocation ? (
                          <LocationOn size="16px" />
                        ) : null}
                        {tag}
                      </div>
                    ))}
                  </Implode>
                </div>
              )}
              {breadCrumbs && (
                <div
                  {...setupParentBreadcrumbs()}
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  className={`${css({ cursor: 'default' })}`}
                >
                  <Implode
                    separator={<span className="c6 text-semibold text-ds-dark">/</span>}
                    className="flex-wrap mt-m mb-0"
                    listClassName="flex-wrap"
                  >
                    {breadCrumbs.map((bread, index) => (
                      <span
                        key={index}
                        role="button"
                        tabIndex={bread.action ? 0 : -1}
                        className={`${css({
                          cursor: bread.action ? 'pointer' : 'default',
                          ':hover': {
                            borderBottom: bread.action ? '1px solid gray' : '0',
                          },
                        })} c6 text-semibold text-ds-dark`}
                        onClick={(e) => bread.action(e)}
                        onKeyDown={(e) => {
                          if (e.code == 'ArrowLeft') {
                            e.preventDefault();
                            focusPrevious();
                          } else if (e.code == 'ArrowRight') {
                            e.preventDefault();
                            focusNext();
                          }
                          return;
                        }}
                      >
                        {bread.label}
                      </span>
                    ))}
                  </Implode>
                </div>
              )}

              {registration === true && (
                <p className="d-flex gap-xxs align-items-center mt-m mb-0 c6 text-semibold text-success">
                  <CorporateBadge theme="success" />
                  Registration open
                </p>
              )}

              {registration === false && (
                <p className="d-flex gap-xxs align-items-center mt-m mb-0 c6 text-semibold text-danger">
                  <CorporateBadge theme="error" />
                  Registration closed
                </p>
              )}

              {tags && (
                <div
                  className={`${css({ cursor: 'default' })} d-flex flex-wrap gap-s mt-m`}
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  {tags.map((tag, index) => (
                    <Tag key={index} size="compact" closeable={false} onClick={tag.action}>
                      {tag.label}
                    </Tag>
                  ))}
                </div>
              )}
              {languages && (
                <div className="d-flex gap-xxs align-items-center mt-m mb-0 c6 text-semibold text-ds-dark">
                  {languages.join(', ')}
                </div>
              )}
            </div>
            <div className={`${css(itemListArrowMobileStyles(disableResponsiveness))}`}>
              <MIcon icon={simpleIcon} size="16px" />
            </div>
          </div>
        </div>
        {actionsIcon && (
          <div
            className={`d-flex pt-s gap-s flex-column pr-xs ${
              floatingActions
                ? css({
                    position: 'absolute',
                    right: 0,
                  })
                : css({
                    marginLeft: 'var(--epods--space-inset-m)',
                  })
            }`}
            {...setupParent()}
          >
            {actionsIcon.map((action, index) => (
              <Button
                onKeyDown={(e) => {
                  console.log(e.code);
                  if (e.code == 'Tab') {
                    return;
                  }
                  e.preventDefault();
                  e.stopPropagation();
                  handleKeyDown(e, index, actionsIcon.length);
                }}
                onClick={action.action}
                my-custom-key={index}
                key={index}
                aria-hidden="true"
                iconBefore={action.icon}
                className="force-square-height-based"
                shape="pill"
                theme="secondary"
              />
            ))}
          </div>
        )}
        {simpleIcon && !(actionsIcon && !floatingActions) && (
          <div className={`${css(itemListArrowStyles(disableResponsiveness))}`} style={{ marginLeft: '50px' }}>
            <MIcon icon={simpleIcon} size="16px" />
          </div>
        )}
      </div>
    </div>
  );
};

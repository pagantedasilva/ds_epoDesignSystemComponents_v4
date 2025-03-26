import React, { ReactNode } from 'react';
import { emitEventType, IEventHandlers } from 'src/Lib/EventHandlerManager/types';
import { useStyletron } from '../../../Themes';
import { focusRingInset } from '../../../Themes/base/focusRing';
import { MIcon } from '../../Icon';
import { CardEventNameEnum, ProjectData } from '../types';


export const AppCard = (props: {
  project: ProjectData;
  icon: ReactNode;
  cardEventHandlers: IEventHandlers<HTMLAnchorElement, keyof CardEventNameEnum>;
  emitEvent: emitEventType<HTMLAnchorElement, keyof CardEventNameEnum<HTMLAnchorElement>>;
}) => {
  const { project, icon, cardEventHandlers, emitEvent } = props;
  const { id, label, url } = project;
  const [css] = useStyletron();

  const openApp = () => {
    if (url) window.open(url, '_blank');
  };

  const onKeyDown = (e) => {
    // Prevents default behavior to start Drag & Drop mode.
    if (e.key === 'Enter') {
      e.preventDefault();
      openApp();
    }
    emitEvent('onKeyDown', String(id), e);
  };

  return (
    <section className={'h-100 epods-switcher-wrapper'}>
      <a
        {...cardEventHandlers}
        onKeyDown={(event: React.KeyboardEvent<HTMLAnchorElement>) => onKeyDown(event)}
        key={id}
        data-epods-projectid={id}
        className={'pr-s pl-s pb-s2 ' + css({ ':focus': focusRingInset, ':focus-visible': focusRingInset })}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MIcon icon="drag_indicator" className="epods-switcher-handle" />
        <MIcon icon="zoom_out_map" className="epods-switcher-indicator" size="15px" />
        <div className="epods-switcher-logo">{icon}</div>
        <p className="epods-switcher-text m-0">{label}</p>
      </a>
    </section>
  );
};

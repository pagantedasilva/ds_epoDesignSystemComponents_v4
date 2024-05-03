import type { StyleObject } from 'styletron-react';

export const panelContainerVertical: StyleObject = {
  height: '100%',
  marginTop: '62px',
  width: '8px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
};

export const panelDragZoneVertical: StyleObject = {
  backgroundImage:
    'url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAAeCAYAAADkftS9AAAAIklEQVQoU2M4c+bMfxAGAgYYmwGrIIiDjrELjpo5aiZeMwF+yNnOs5KSvgAAAABJRU5ErkJggg==")',
  backgroundRepeat: 'space',
  cursor: 'ew-resize',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  height: '140px',
};

export const buttonContainer: StyleObject = {
  backgroundColor: 'white',
  height: '70px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
};

export const buttonOverride: StyleObject = {
  color: 'white',
  backgroundColor: '#616161',
  cursor: 'pointer',
  height: '60px',
  width: '8px',
  paddingRight: '0px',
  paddingLeft: '0px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  fontSize: '24px',
  ':hover': {
    color: 'black',
    backgroundColor: '#fdf79c',
    borderTop: '1px solid #616161',
    borderBottom: '1px solid #616161',
  },
};

export const panelContainerHorizontal: StyleObject = {
  width: '100%',
  height: '8px',
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
};

export const panelDragZoneHorizontal: StyleObject = {
  transform: 'rotate(90deg)',
  backgroundImage:
    'url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAAeCAYAAADkftS9AAAAIklEQVQoU2M4c+bMfxAGAgYYmwGrIIiDjrELjpo5aiZeMwF+yNnOs5KSvgAAAABJRU5ErkJggg==")',
  backgroundRepeat: 'space',
  cursor: 'ns-resize',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  height: '140px',
};

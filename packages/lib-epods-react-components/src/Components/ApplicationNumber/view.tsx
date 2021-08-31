import * as React from 'react';
import { useStyletron } from "../../Themes";
import {
  applicationNumberStyle,
  applicationNumberContainerStyle,
  applicationPhaseStyle,
  applicationLanguageStyle,
  applicationProcedureStyle,
  applicationNumberDossierLines,
  applicationNumberDossierNumber } from "./styles";
import { IDummyProps } from "./types";
import { TooltipDoc as Tooltip } from "../Tooltip/storybook/TooltipDoc";

const ApplicationNumber = (props:IDummyProps) => {
  const {
    phase = 'default',
    language = 'EN',
    childrenMenu,
    number,
  } = props;

  const codePhase = phase.length > 0 ? phase[0].toUpperCase() : 'S';
  const [css, theme]: any = useStyletron();
  const onClick = () => {
    if (number) {
      navigator.clipboard.writeText(number);
    }
  }

  return (<div className={css(applicationNumberContainerStyle)} tabIndex={0} onClick={onClick}>
    {phase && <div className={css(applicationPhaseStyle(phase, theme))}>{codePhase}</div>}
    <div className={css(applicationProcedureStyle(number, theme))}>{number}</div>
    {language && <div className={css(applicationLanguageStyle(number, theme))}>{language}</div>}
    {childrenMenu}
  </div>)
}

const DossierNumber = (props: IDummyProps) => {
  const {
    number,
    dossierNumber
  } = props;

  const [css, theme]: any = useStyletron();

  return <div className={css({display: 'flex', position: 'relative'})}>
    <div className={css(applicationNumberDossierLines(number, theme))}></div>
    <div className={css(applicationNumberDossierNumber(theme))}>{dossierNumber}</div>
  </div>
}


function ViewLocal(props: IDummyProps) {
  const {
    phase,
    language = 'EN',
    childrenMenu,
    number,
    dossierNumber
  } = props;

  const codePhase = phase && phase.length > 0 ? phase[0].toUpperCase() : 'S';
  const [css, theme]: any = useStyletron();
  const onClick = () => {
    if (number) {
      navigator.clipboard.writeText(number);
    }
  }

  return <div data-epo='epo-application-number'
              className="d-flex flex-column">
      <Tooltip content="Click to copy the number" placement="right">
        <div className="d-flex" tabIndex={0} onClick={onClick}>
          {phase && <div className={`d-flex align-items-center font-weight-normal ${css(applicationPhaseStyle(phase, theme))}`}>{codePhase}</div>}
          <div className={`d-flex align-items-center font-weight-normal ${css(applicationProcedureStyle(number, theme, phase))}`}>{number}</div>
          {language && <div className={`d-flex align-items-center font-weight-normal ${css(applicationLanguageStyle(number, theme))}`}>{language}</div>}
          {childrenMenu}
        </div>
      </Tooltip>
      {dossierNumber && <DossierNumber {...props}/>}
  </div>
}

const View = React.memo(ViewLocal);

export default View;
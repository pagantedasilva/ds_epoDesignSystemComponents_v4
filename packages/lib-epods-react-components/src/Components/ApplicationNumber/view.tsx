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

export const View = (props: IDummyProps) => {
  const { phase = 'default',
    number,
    language = 'EN',
    dossierNumber,
  } = props;

  console.log('number', number);

  const [css, theme]: any = useStyletron();
  const codePhase = phase.length > 0 ? phase[0].toUpperCase() : 'S';

  return <div data-epo='epo-application-number'
              className={css(applicationNumberStyle)}>
    <div className={css(applicationNumberContainerStyle)}>
      {phase && <div className={css(applicationPhaseStyle(phase, theme))}>{codePhase}</div>}
      <div className={css(applicationProcedureStyle(number, theme))}>{number}</div>
      {language && <div className={css(applicationLanguageStyle(number, theme))}>{language}</div>}
    </div>
    {dossierNumber && <div className={css({display: 'flex', position: 'relative'})}>
      <div className={css(applicationNumberDossierLines(theme))}></div>
      <div className={css(applicationNumberDossierNumber(theme))}>{dossierNumber}</div>
    </div>}
  </div>
}
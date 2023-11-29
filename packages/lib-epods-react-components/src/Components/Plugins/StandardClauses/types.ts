import { ReactNode } from "react";

interface StandardClause {
  name: string,
  clauses: StandardClauseItems[],
  isOpen: boolean,
}
interface StandardClauseItems {
  id: string,
  title: string,
  description: string,
  isDisabled?: boolean,
}
interface StandardClausesContentProps {
  t?: (text: string) => string,
  handleClose: () => void,
  handleSave: (txt: string) => void,
  standardCausesData: StandardClause[],
}
interface StandardClausesDialogProps {
  openModal: boolean,
  handleClose: () => void,
  handleSave: (text: string) => void,
  standardCauses: StandardClause[],
  mountNode?: ReactNode,
}

export type {
  StandardClausesDialogProps,
  StandardClause,
  StandardClauseItems,
  StandardClausesContentProps,
}
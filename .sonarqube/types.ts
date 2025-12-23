export enum SEVERITY {
  BLOCKER = 'BLOCKER',
  CRITICAL = 'CRITICAL',
  MAJOR = 'MAJOR',
  MINOR = 'MINOR',
  INFO = 'INFO',
}

interface Impact {
  softwareQuality: string;
  severity: string;
}

interface TextRange {
  startLine: number;
  endLine: number;
  startOffset: number;
  endOffset: number;
}

interface Paging {
  pageIndex: number;
  pageSize: number;
  total?: number;
}

export interface Issue {
  key: string;
  rule: string;
  severity: SEVERITY;
  component: string;
  project: string;
  line: number;
  hash: string;
  textRange: TextRange;
  flows: any[];
  status: string;
  message: string;
  effort: string;
  debt: string;
  tags: string[];
  transitions: any[];
  actions: any[];
  comments: any[];
  creationDate: string;
  updateDate: string;
  type: string;
  externalRuleEngine: string;
  scope: string;
  quickFixAvailable: boolean;
  messageFormattings: any[];
  codeVariants: any[];
  cleanCodeAttribute: string;
  cleanCodeAttributeCategory: string;
  impacts: Impact[];
  issueStatus: string;
  prioritizedRule: boolean;
}

export interface Response {
  paging: Paging;
  issues: Issue[];
}

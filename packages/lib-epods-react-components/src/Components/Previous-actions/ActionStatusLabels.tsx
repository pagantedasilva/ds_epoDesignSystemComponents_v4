const labels = {
  cancelled: {
    label: 'Cancelled',
    icon: 'cancel',
    color: '#be0f05',
  },
  recirculated: {
    label: 'Recirculated',
    icon: 'directions',
    color: '#0B0C0C',
  },
  sent_back: {
    label: 'Sent back',
    icon: 'arrow_back',
    color: '#be0f05',
  },
  assigned: {
    label: 'Assigned',
    icon: 'assignment',
    color: '#5E7C8F',
  },
  approved: {
    label: 'Approved',
    icon: 'check',
    color: '#2E7D32',
  },
  signed_off: {
    label: 'Signed-Off',
    icon: 'check',
    color: '#2E7D32',
  },
  selected_for_audit: {
    label: 'Selected for Audit',
    icon: 'sampling_pool',
    color: '#0B0C0C',
  },
  released_to_FO: {
    label: 'Released to FO',
    icon: 'arrow_forward',
    color: '#2E7D32',
  },
  completed: {
    label: 'Completed',
    icon: 'check_circle',
    color: '#2E7D32',
  },
  pending: {
    label: 'Pending',
    icon: 'pending',
    color: '#066ae3',
  },
  checks_done: {
    label: 'Checks done',
    icon: '',
    color: '',
  },
  warnings_overridden: {
    label: 'Warnings overridden',
    icon: '',
    color: '',
  },
  decision_submitted: {
    label: 'Decision submitted',
    icon: '',
    color: '',
  },
  closed: {
    label: 'Closed',
    icon: '',
    color: '',
  },
  task_left: {
    label: 'Task left',
    icon: '',
    color: '',
  },
  DQA_timer: {
    label: 'DQA Timer',
    icon: 'timer',
    color: '#0B0C0C',
  },
  selected_as_CASE: {
    label: 'Selected as CASE',
    icon: 'sampling_pool',
    color: '#0B0C0C',
  },
  selected_as_CASE_sample: {
    label: 'Selected as CASE Sample',
    icon: 'sampling_pool',
    color: '#0B0C0C',
  },
  sent_to_LM: {
    label: 'Sent to LM',
    icon: 'arrow_forward',
    color: '#0B0C0C',
  },
  sent_to_finance: {
    label: 'Sent to Finance',
    icon: '',
    color: '',
  },
};

// TODO: TaskKey value should come from backend
const TaskKeys = {
  Default: {
    formKey: 'default',
    HOLD: labels.pending,
    BACK: labels.sent_back,
    SEND: labels.completed,
  },
};

export default TaskKeys;

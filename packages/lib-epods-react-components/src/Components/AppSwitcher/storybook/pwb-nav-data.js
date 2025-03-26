export default [
  {
    "id": "task_management",
    "label": "Task Management",
    "links": {
      "defaultLink": { "url": "tasks", "isExternal": false },
      "remoteLink": { "url": null, "isExternal": false },
      "showOnRemote": true
    },
    "icon": "list",
    "category": 1,
    "order": 1,
    "subMenu": null
  },
  {
    "id": "dossier_portfolio",
    "label": "Dossier Portfolio",
    "links": {
      "defaultLink": { "url": "dossier-portfolio", "isExternal": false },
      "remoteLink": { "url": null, "isExternal": false },
      "showOnRemote": true
    },
    "icon": "business_center",
    "category": 1,
    "order": 2,
    "subMenu": null
  },
  {
    "id": "dfr",
    "label": "Digital File Repository",
    "links": {
      "defaultLink": { "url": "/digital-file-repository/digital-file-repository-frontend-intg/", "isExternal": true },
      "remoteLink": {
        "url": "https://dfr.apps-staging.epo.org/digital-file-repository/digital-file-repository-frontend-intg/",
        "isExternal": true
      },
      "showOnRemote": true
    },
    "icon": "folder_open",
    "category": 2,
    "order": 3,
    "subMenu": null
  },
  {
    "id": "create_form",
    "label": "Create Form",
    "links": {
      "defaultLink": { "url": "/drafting-platform/on-demand-form-service-ui-intg/", "isExternal": true },
      "remoteLink": { "url": null, "isExternal": false },
      "showOnRemote": false
    },
    "icon": "description",
    "category": 2,
    "order": 4,
    "subMenu": null
  },
  {
    "id": "form_editor",
    "label": "Form Editor",
    "links": {
      "defaultLink": { "url": "/bmcd/forms-editor-mfe/intg/", "isExternal": true },
      "remoteLink": { "url": null, "isExternal": false },
      "showOnRemote": false
    },
    "icon": "description",
    "category": 2,
    "order": 5,
    "subMenu": null
  },
  {
    "id": "opus",
    "label": "Oral Proceedings User Service",
    "links": {
      "defaultLink": { "url": "/process-engine-platform/registration-panel-front-intg/", "isExternal": true },
      "remoteLink": { "url": null, "isExternal": false },
      "showOnRemote": false
    },
    "icon": "event_note",
    "category": 2,
    "order": 7,
    "subMenu": null
  },
  {
    "id": "seql_verification",
    "label": "SEQL Verification",
    "links": {
      "defaultLink": { "url": "/biot/svs-manual-ui-intg/", "isExternal": true },
      "remoteLink": { "url": null, "isExternal": false },
      "showOnRemote": false
    },
    "icon": "dna",
    "category": 2,
    "order": 8,
    "subMenu": null
  },
  {
    "id": "formalities",
    "label": "Formalities",
    "links": null,
    "icon": "form_drafter_logo",
    "category": 2,
    "order": 9,
    "subMenu": [
      {
        "id": "formalities_epup",
        "label": "EP/UP",
        "links": {
          "defaultLink": {
            "url": "https://endurance.internal.epo.org/pgp/patent-admin-tool-ui-host-intg/?procedure=EPUP",
            "isExternal": true
          },
          "remoteLink": { "url": null, "isExternal": false },
          "showOnRemote": false
        },
        "icon": null,
        "category": 1,
        "order": 1,
        "subMenu": null
      },
      {
        "id": "formalities_pctro",
        "label": "PCT/RO",
        "links": {
          "defaultLink": {
            "url": "https://endurance.internal.epo.org/pgp/patent-admin-tool-ui-host-intg/?procedure=PCTRO",
            "isExternal": true
          },
          "remoteLink": { "url": null, "isExternal": false },
          "showOnRemote": false
        },
        "icon": null,
        "category": 1,
        "order": 2,
        "subMenu": null
      },
      {
        "id": "formalities_pctipea",
        "label": "PCT/IPEA",
        "links": {
          "defaultLink": {
            "url": "https://endurance.internal.epo.org/pgp/patent-admin-tool-ui-host-intg/?procedure=PCTIPEA",
            "isExternal": true
          },
          "remoteLink": { "url": null, "isExternal": false },
          "showOnRemote": false
        },
        "icon": null,
        "category": 1,
        "order": 3,
        "subMenu": null
      }
    ]
  },
  {
    "id": "bulk_actions",
    "label": "Bulk actions",
    "links": null,
    "icon": "inbox",
    "category": 2,
    "order": 10,
    "subMenu": [
      {
        "id": "transfer_of_rights",
        "label": "Transfer of rights",
        "links": {
          "defaultLink": {
            "url": "https://endurance.internal.epo.org/bmcd/ui2/intg/transaction/transfer_of_rights/",
            "isExternal": true
          },
          "remoteLink": { "url": null, "isExternal": false },
          "showOnRemote": false
        },
        "icon": null,
        "category": 1,
        "order": 1,
        "subMenu": null
      },
      {
        "id": "change_of_representation",
        "label": "Change of representation",
        "links": {
          "defaultLink": {
            "url": "https://endurance.internal.epo.org/bmcd/ui2/intg/transaction/change_of_representative/",
            "isExternal": true
          },
          "remoteLink": { "url": null, "isExternal": false },
          "showOnRemote": false
        },
        "icon": null,
        "category": 1,
        "order": 2,
        "subMenu": null
      },
      {
        "id": "manage_client_data",
        "label": "Manage client data",
        "links": {
          "defaultLink": {
            "url": "https://endurance.internal.epo.org/bmcd/ui2/intg/transaction/manage_client_data/",
            "isExternal": true
          },
          "remoteLink": { "url": null, "isExternal": false },
          "showOnRemote": false
        },
        "icon": null,
        "category": 1,
        "order": 3,
        "subMenu": null
      }
    ]
  },
  {
    "id": "dqa_workload_admin",
    "label": "DQA Workload Admin",
    "links": {
      "defaultLink": { "url": "dqa-workload-admin", "isExternal": false },
      "remoteLink": { "url": null, "isExternal": false },
      "showOnRemote": true
    },
    "icon": "build",
    "category": 3,
    "order": 11,
    "subMenu": null
  },
  {
    "id": "workload_admin",
    "label": "Workload Admin",
    "links": {
      "defaultLink": { "url": "workload-admin", "isExternal": false },
      "remoteLink": { "url": null, "isExternal": false },
      "showOnRemote": true
    },
    "icon": "build",
    "category": 3,
    "order": 12,
    "subMenu": null
  }
]

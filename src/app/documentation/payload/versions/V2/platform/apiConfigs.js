// documentation/payload/versions/V2/platform/apiConfigs.js
//
// API Configs, as the admin app builds them (qchat_fe AiAgentWorkFlow/APIConfigIndex.js,
// CustomAPIConfig.jsx, SampleDataEditor.jsx, RunActionModal.jsx, BulkCurlImportWizard.jsx).
// Labels in quotes are the exact UI strings; keep them in step with the admin app.

const apiConfigsPayload = [
  {
    tag_type: "h2",
    text: "APIs & Workflows",
    summary: "Import your APIs, chain them, and wait for people.",
    selector_uid: "v2_integrations_apis_workflows",
  },
  {
    tag_type: "p",
    text:
      "Everything your agent can do comes from four building blocks: API Configs (one " +
      "call to your backend), API Chains (several configs run in order), Auth Servers " +
      "(how Sageion gets a token for the signed-in user) and Connectors " +
      "(third-party accounts, and the actions run through them).",
  },

  {
    tag_type: "h3",
    text: "API Configs",
    selector_uid: "v2_api_configurations",
  },
  {
    tag_type: "p",
    text:
      "An API Config describes one HTTP request to your backend and what the user sees " +
      "for each response. You build it from a real request and real sample responses, and " +
      "Sageion turns that into a template with placeholders. Open it from App Agents & " +
      "Servers → API Config (developers only), or from Global Level Settings → Global AI " +
      "Agent → API Configs for configs shared across the tenant.",
  },
  {
    tag_type: "steps",
    items: [
      {
        title: "Start a new config",
        content: [
          {
            tag_type: "p",
            text:
              "Click \"+ Create New API\". To skip typing, click \"Paste cURL\", paste the " +
              "request (for example from your browser's dev tools) and add at least one " +
              "sample response. Any IDs in the URL path are listed under \"URL Path " +
              "Variables\": name each one, or tick \"Not a variable (keep original value)\".",
          },
        ],
      },
      {
        title: "Fill in the sample data",
        content: [
          {
            tag_type: "p",
            text:
              "On the \"Sample Data\" tab enter the full URL, the method (GET, POST, PUT, PATCH or DELETE), " +
              "sample headers, query parameters and payload, then add a sample response for " +
              "each status code you want to handle with \"+ Add Status\" (200, 201, 404, 409, " +
              "500 and so on, or a custom code).",
          },
        ],
      },
      {
        title: "Generate the template",
        content: [
          {
            tag_type: "p",
            text:
              "Click \"Auto Generate API Template\". The \"Generated API Template\" tab shows " +
              "the URL, headers, query parameters and payload with placeholders such as " +
              "[[{{ order_id }}]]. The AI agent fills these in from the conversation. Edit " +
              "them as needed; a JSON payload must stay valid JSON.",
          },
        ],
      },
      {
        title: "Decide what the user sees for each status",
        content: [
          {
            tag_type: "p",
            text:
              "Every sample status needs an answer before you can save: either a screen " +
              "designed in the Visual Response Designer (\"Create for 200\") or a text answer " +
              "such as \"Order [[{{ response_data.order_id }}]] is on its way\". Use the " +
              "\"Insert field\" chips to pick fields from the sample response.",
          },
        ],
      },
      {
        title: "Save",
        content: [
          {
            tag_type: "p",
            text:
              "Click \"Save Configuration\". If the button is disabled, its tooltip tells you " +
              "what is missing: the URL, or the template for a particular status.",
          },
        ],
      },
    ],
  },
  {
    tag_type: "callout",
    type: "warning",
    title: "Never paste a real token",
    children: [
      {
        tag_type: "p",
        text:
          "An Authorization header must use the [[{{ token }}]] placeholder, for example " +
          "[[Bearer {{ token }}]]. Saving is blocked if it holds a literal value. At run " +
          "time Sageion replaces [[{{ token }}]] with the signed-in user's token from your " +
          "Auth Server.",
      },
    ],
  },
  {
    tag_type: "h4",
    text: "Send files",
    selector_uid: "v2_api_config_files",
  },
  {
    tag_type: "p",
    text:
      "Your user can attach a file in the chat, such as an invoice or a screenshot, and your " +
      "API receives it. Pick the body type that matches how your API takes the file. In these " +
      "examples the field that holds the file is called [[document]].",
  },
  {
    tag_type: "table",
    headers: ["How your API takes the file", "Body type", "What to enter"],
    rows: [
      ["Form-data, the usual file upload", "Form-data", "A part of kind File with the value [[{{ document }}]]"],
      ["Form-data, with the other values as JSON in one part", "Form-data", "The File part, plus a Text part such as [[{\"note\": \"{{ note }}\"}]]"],
      ["Base64 text inside JSON", "JSON", "[[\"{{ document | base64 }}\"]]"],
      ["A data URI inside JSON", "JSON", "[[\"{{ document | data_uri }}\"]]"],
      ["A list of byte values inside JSON", "JSON", "[[{{ document | bytes }}]], without quotes around it"],
      ["The file is the whole request body (POST or PUT)", "Binary file", "[[{{ document }}]]; other values go in the URL, the query or the headers"],
      ["Several files in one part name", "Form-data", "A part of kind File; set the skill's field to take several files (at most 10, and 10 MB together)"],
      ["In two calls: the first returns an address, the file goes there", "Binary file, in a chain", "In the second step the URL is only [[{{ upload_url }}]], mapped from the first step's response"],
      ["XML or SOAP", "Raw text", "An XML content type, and [[{{ document | base64 }}]] inside the element"],
      ["An ordinary web form", "Raw text", "The content type [[application/x-www-form-urlencoded]], and [[note={{ note }}&file={{ document | base64 }}]]"],
    ],
  },
  {
    tag_type: "p",
    text:
      "Sageion escapes the values for each format, so quotes, \"&\" and \"+\" in what the user " +
      "types arrive unchanged. [[{{ document | filename }}]], [[{{ document | mime }}]] and " +
      "[[{{ document | size }}]] give the file's name, type and size. Files work the same way " +
      "when a skill calls one API and when it runs a chain. An upload address must come from " +
      "the previous step's response: one a visitor typed is never called.",
  },
  {
    tag_type: "callout",
    type: "info",
    title: "Not supported yet",
    children: [
      {
        tag_type: "ul",
        items: [
          { tag_type: "li", text: "Files over 10 MB, and uploads in chunks" },
          { tag_type: "li", text: "Sending a link to the file instead of the file" },
        ],
      },
    ],
  },
  {
    tag_type: "h4",
    text: "Test it with Run API",
  },
  {
    tag_type: "p",
    text:
      "Every config card has a \"Run API\" button. It calls the API exactly as the agent " +
      "would, with inputs you enter as a form or as JSON (\"Fill every field from the " +
      "original sample request\" fills them for you). If the config uses " +
      "[[{{ token }}]], paste a user's JWT first; an expired token is refused.",
  },
  {
    tag_type: "h4",
    text: "Bulk import",
  },
  {
    tag_type: "p",
    text:
      "\"Bulk import (cURL / OpenAPI)\" creates many configs at once from a file or pasted " +
      "text. It accepts your browser's \"Copy all as cURL (bash)\", an OpenAPI 3.x or Swagger " +
      "2.0 document, a JSON list, or named requests with their sample responses. Options " +
      "let you set a base URL and strip cookies and browser-only headers. You can import up " +
      "to 50 at a time; each one opens in the normal editor so you can check it before " +
      "saving, or skip it. IDs in an OpenAPI address stay variables under their own name: " +
      "/orders/{order_id} becomes /orders/[[{{ order_id }}]].",
  },
  {
    tag_type: "h4",
    text: "Async callbacks",
  },
  {
    tag_type: "p",
    text:
      "If your API finishes its work later, turn on \"Async Callback (Webhook)\": Sageion " +
      "waits for your system to send a callback event (its name is set from the config) " +
      "before continuing. The box appears once the config is saved or imported from cURL. The " +
      "default timeout is 600 seconds: raise it when a person has to approve something. In an " +
      "API chain, a Manual step needs an async step before it.",
  },
  {
    tag_type: "h4",
    text: "Shared configs and safe changes",
  },
  {
    tag_type: "p",
    text:
      "Configs have the same two scopes as everything else: \"All apps\" (tenant level) configs are " +
      "shared and created under Global Level Settings; \"This app\" (app level) configs belong to one " +
      "app. Inside an app you can \"Attach to this app\" or \"Detach from this app\" a " +
      "shared config, but only the tenant admin can edit it.",
  },
  {
    tag_type: "ul",
    items: [
      {
        tag_type: "li",
        text:
          "Changing a shared config that other apps use asks you to detach those apps or " +
          "\"Force save\", in which case every attached app sees the change immediately.",
      },
      {
        tag_type: "li",
        text:
          "Deleting is refused while other apps or chains still use the config; the dialog " +
          "lists what is blocking it. There is no force delete.",
      },
    ],
  },
];

export default apiConfigsPayload;

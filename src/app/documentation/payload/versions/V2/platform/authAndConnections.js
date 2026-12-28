// documentation/payload/versions/V2/platform/authAndConnections.js
//
// Auth Servers and Connections & Actions, as the admin app builds them (qchat_fe
// AiAgentWorkFlow/AuthIntegration.js, Connectors.jsx, OAuthConnections.jsx,
// ConnectorDefinitionsPanel.jsx, ConnectorDefinitionModal.jsx).
// Labels in quotes are the exact UI strings; keep them in step with the admin app.

const authAndConnectionsPayload = [
  // ============================================================
  // AUTH SERVERS
  // ============================================================
  {
    tag_type: "h3",
    text: "Auth Servers",
    selector_uid: "v2_authentication_configure",
  },
  {
    tag_type: "p",
    text:
      "Your users stay in your database. An Auth Server tells Sageion how to get a token " +
      "for the signed-in user from your own login server, so every API Config that uses " +
      "[[{{ token }}]] calls your backend as that user. Set it up from App Agents & " +
      "Servers → Auth Integration, or from Global Level Settings → Global AI Agent → Auth " +
      "Integration to share one across the tenant. The page is titled \"Authentication " +
      "Configure\" and holds up to three setups per scope.",
  },
  {
    tag_type: "table",
    headers: ["Setup", "Your endpoint receives", "It must return"],
    rows: [
      [
        "Primary Authentication (Login Server)",
        "client_id, client_secret, user_id (session_id optional)",
        "token: the user's JWT, encrypted with your Token Encryption Key",
      ],
      [
        "Step 1: Send Verification Code (OTP)",
        "email",
        "success and message (it sends the code to the user)",
      ],
      [
        "Step 2: Verify Code & Get User ID",
        "email and otp",
        "user_id, so Sageion can get a token for that user",
      ],
    ],
  },
  {
    tag_type: "p",
    text:
      "Each setup is built like an API Config: \"Paste cURL\" or fill in the sample " +
      "request and response, generate the template, then save. The editor checks that " +
      "the required fields above are present. The two OTP steps are for visitors who are " +
      "not signed in: when they ask for something that needs a user, the chat asks for their " +
      "email, Step 1 sends a one-time code to it and Step 2 checks the code. The chat then " +
      "answers the original question as that user. Without these steps the chat asks them to log in.",
  },
  {
    tag_type: "callout",
    type: "info",
    title: "What your login endpoint must do",
    children: [
      {
        tag_type: "p",
        text:
          "Accept POST at an address Sageion can reach, without a query string, and answer " +
          "with status 200 within 15 seconds. Generate the Token Encryption Key (below) " +
          "before you save the login server.",
      },
    ],
  },
  {
    tag_type: "h4",
    text: "The client secret",
  },
  {
    tag_type: "p",
    text:
      "Sageion sends the app's Client Secret (Credentials tab) as client_secret. It is filled " +
      "in for you when you save an app's login server or attach a shared one, so keep the " +
      "placeholder [[{{ client_secret }}]]. The app's Client Secret is also in your page with the chat, so it " +
      "does not prove who is calling: always return the token encrypted, never in plain text.",
  },
  {
    tag_type: "h4",
    text: "Token Encryption Key",
  },
  {
    tag_type: "p",
    text:
      "Your login server never sends Sageion a readable token. Click \"+ Generate " +
      "Encryption Keypair\", copy or download the public key (PEM), and have your server " +
      "encrypt the token with [[encryptToken()]] from @sageion/node. Not on Node? The format is in " +
      "Backend Integration, under Agent Authentication. There is one key for the " +
      "tenant and, optionally, one per app.",
  },
  {
    tag_type: "callout",
    type: "info",
    title: "Rotating the key",
    children: [
      {
        tag_type: "p",
        text:
          "\"Rotate Keypair\" replaces the public key. Update your server with the new key; " +
          "the previous one stays valid for 7 days so nothing breaks in between.",
      },
    ],
  },
  {
    tag_type: "p",
    text:
      "Removing a setup asks for confirmation, because APIs that depend on it stop " +
      "working. A shared setup can only be removed by the tenant admin, and only once no " +
      "app has it attached.",
  },

  // ============================================================
  // CONNECTIONS & ACTIONS
  // ============================================================
  {
    tag_type: "h3",
    text: "Connectors",
    selector_uid: "v2_connections_actions",
  },
  {
    tag_type: "p",
    text:
      "Connections link a third-party account, such as an email or messaging account, to " +
      "Sageion. Actions are reusable operations on those accounts (for example sending a " +
      "message) that an API config, an API chain, a lead form or a skill can run. Both live under App Agents & Servers → " +
      "Connectors, on the \"Accounts\" and \"Actions\" tabs, and under Global Level " +
      "Settings → Global AI Agent → Connectors for the tenant.",
  },
  {
    tag_type: "h4",
    text: "Connect an account",
  },
  {
    tag_type: "p",
    text:
      "On \"Accounts\", click \"Connect\" next to a provider. The list shows the providers " +
      "enabled for your workspace. Some send you to the provider to sign in and approve " +
      "access; others ask for an API key or similar credentials. The connection belongs to " +
      "the scope you are on (tenant or app), and a shared connection can be attached to " +
      "an app.",
  },
  {
    tag_type: "callout",
    type: "info",
    title: "Who the account acts for",
    children: [
      {
        tag_type: "p",
        text:
          "End users on your website never see this screen. The account you connect here " +
          "acts on your behalf.",
      },
    ],
  },
  {
    tag_type: "p",
    text:
      "\"Disconnect\" deletes the stored tokens and cannot be undone, for every app that uses the account. Detaching a shared " +
      "connection from an app does not revoke it for the tenant.",
  },
  {
    tag_type: "h4",
    text: "Create an action",
  },
  {
    tag_type: "steps",
    items: [
      {
        title: "Pick an operation",
        content: [
          {
            tag_type: "p",
            text:
              "On \"Actions\", click \"New action\" and choose an operation. Operations for a " +
              "provider you have not connected are marked \"Not connected\": connect it first.",
          },
        ],
      },
      {
        title: "Name it and fill in the parameters",
        content: [
          {
            tag_type: "p",
            text:
              "Give the action a name, choose the account it runs as, and fill in its parameters. Any value can be fixed or " +
              "a placeholder from the conversation, for example [[{{ email }}]]; list " +
              "parameters take comma-separated values.",
          },
        ],
      },
      {
        title: "Save and use it",
        content: [
          {
            tag_type: "p",
            text:
              "Click \"Save action\". The table below shows where you can use it.",
          },
        ],
      },
    ],
  },
  {
    tag_type: "table",
    headers: ["Where", "When it is sent", "Where you set it"],
    rows: [
      ["API config", "After each successful call, wherever that API runs: as a skill, behind a button or in a chain", "\"Parallel Actions\" at the end of the API config"],
      ["Chain step", "After that step succeeded", "\"Parallel Actions\" on the step"],
      ["Skill", "When the user asks for it, with no API involved", "App Skills: \"Or send it with a Connector\""],
    ],
  },
  {
    tag_type: "p",
    text:
      "The same message is not sent twice. Sageion refuses an action that repeats one the API " +
      "or the chain already sends, and asks you before it adds a second, different message to " +
      "the same place.",
  },
  {
    tag_type: "h4",
    text: "Let a skill run an action",
    selector_uid: "v2_connector_skill",
  },
  {
    tag_type: "p",
    text:
      "Use this for requests such as \"tell the team I am late\". Pick the action on the skill; " +
      "the assistant asks the user for the action's placeholders. The user then learns whether " +
      "it was sent, was not sent, or could not be confirmed.",
  },
  {
    tag_type: "ul",
    items: [
      {
        tag_type: "li",
        text:
          "The user confirms the values before anything is sent. You can turn this off per skill.",
      },
      {
        tag_type: "li",
        text:
          "Only signed-in users can use it: your server signed their user id, or they entered a " +
          "one-time code. \"Also for visitors who are not signed in\" opens it to everyone in the " +
          "chat, who then send from your account.",
      },
      {
        tag_type: "li",
        text:
          "An action that uses [[{{ response_data }}]] needs an API's answer, so it cannot be a " +
          "skill of its own.",
      },
    ],
  },
  {
    tag_type: "ul",
    items: [
      {
        tag_type: "li",
        text:
          "An action that is still in use cannot be deleted; Sageion tells you which chains, " +
          "API configs, lead forms or skills use it.",
      },
      {
        tag_type: "li",
        text:
          "After an API or a chain step, actions run in the background: if one can't run, for example because its account " +
          "was disconnected, it is skipped and the rest carries on. Take an action out of " +
          "your chains before you detach it.",
      },
    ],
  },
];

export default authAndConnectionsPayload;

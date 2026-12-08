// backendIntegration.js
export const backendIntegration = [
  {
    tag_type: "div",
    children: [
      {
        tag_type: "h2",
        text: "Backend Integration",
        selector_uid: "v2_backend_integration",
      },
      {
        tag_type: "p",
        text: "Sageion is a hollow wrapper around your existing APIs. You do not need to migrate data, rewrite your database, or change your core business logic. Your backend remains the absolute source of truth.",
      },
      {
        tag_type: "p",
        text: "This guide covers the **only 6 SDK functions** you will ever need to touch. We split them into two buckets: **One-Time Setup** (write once, forget forever) and **Per-Workflow Logic** (only touch the specific APIs that need background processing or human approval).",
      },

      // ============================================================
      // THE SDK
      // ============================================================
      {
        tag_type: "h3",
        text: "1. The SDK Setup",
        selector_uid: "v2_backend_sdk",
      },
      {
        tag_type: "code_with_copy",
        code: `npm install @sageion/node`,
        language: "bash",
      },
      {
        tag_type: "p",
        text: "The SDK reads configuration directly from your environment variables at runtime. Add these to your `.env` file:",
      },
      {
        tag_type: "code_with_copy",
        code: `SAGEION_APP_ID="APP-mw5bc7im-h5xvwm"
SAGEION_REST_API_KEY="your_rest_api_key"
SAGEION_CLIENT_SECRET="your_client_secret"
SAGEION_APP_NAME="your_app_name"      # Used as client_id for auth
SAGEION_REGION="us"                   # Defaults to 'us'
SAGEION_PUBLIC_KEY_PATH="/etc/sageion/sageion-public.pem"`,
        language: "bash",
      },

      // ============================================================
      // SDK REFERENCE & OVERRIDES
      // ============================================================
      {
        tag_type: "h3",
        text: "2. SDK Reference & Chain Overrides",
        selector_uid: "v2_backend_sdk_reference",
      },
      {
        tag_type: "p",
        text: "This is the cheat sheet for the exact SDK functions. **Note: `getCorrelationId`, `resumeChain`, and `finishChain` are ONLY used in Async nodes.** Sync nodes do not receive a correlation ID and do not use these functions.",
      },

      {
        tag_type: "table",
        headers: ["Function", "When to use it", "What it does"],
        rows: [
          ["[[onboardUser()]]", "Once, at signup", "Tells Sageion a new user exists in your system."],
          ["[[encryptToken()]]", "Once, in agent auth", "Hybrid-encrypts your internal JWT so Sageion can call your APIs securely."],
          ["[[getCorrelationId(req)]]", "Per Workflow (Async only)", "Extracts the 'Ticket' (Correlation ID) from the incoming Sageion request so your backend can hold onto it."],
          ["[[resumeChain()]]", "Per Workflow (Async only)", "Tells Sageion the task is done and the Chain should move to the **next node** (as defined by the Admin UI)."],
          ["[[finishChain()]]", "Per Workflow (Async only)", "Tells Sageion to **kill the Chain immediately**. It does not move to the next node. It renders the final response."],
        ]
      },

      // resumeChain
      {
        tag_type: "h4",
        text: "resumeChain(correlationId, statusCode, data)",
      },
      {
        tag_type: "p",
        text: "Resumes the paused chain and moves to the next node in the Admin UI flow.",
      },
      {
        tag_type: "table",
        headers: ["Parameter", "Type", "Description"],
        rows: [
          ["correlationId", "String", "The Ticket extracted from the incoming request."],
          ["statusCode", "Number", "The HTTP status Sageion should treat this completion as (usually 200)."],
          ["data", "Object", "The payload. **Crucial:** Whatever you pass here becomes `response_data`. The next node in the chain can map these values into its own API request or UI template."]
        ]
      },
      {
        tag_type: "code_with_copy",
        code: `resumeChain(correlation_id, 200, { 
  approved: true, 
  material_id: "rice", 
  amount: 500 
});`,
        language: "javascript",
      },
      {
        tag_type: "p",
        text: "👉 In the Admin UI, the next node can now use `{{ response_data.approved }}` or `{{ response_data.material_id }}`."
      },

 
            // finishChain
      {
        tag_type: "h4",
        text: "finishChain(correlationId, statusCode, data, options)",
      },
      {
        tag_type: "p",
        text: "Kills the Chain immediately. It overrides the Admin UI flow and skips any remaining nodes. It can also be used to **force a specific UI template** using the `options` parameter.",
      },
      {
        tag_type: "table",
        headers: ["Parameter", "Type", "Description"],
        rows: [
          ["correlationId", "String", "The Ticket extracted from the incoming request."],
          ["statusCode", "Number", "The HTTP status to return."],
          ["data", "Object", "The final payload returned to the user."],
          ["options.path", "Array<String>", "Optional. An array of status codes representing a path down the Chain. Sageion uses the final status code in this array to find and render the specific UI template."]
        ]
      },
      {
        tag_type: "code_with_copy",
        code: `// Force an early exit, overriding the Admin UI's planned path
finishChain(correlation_id, 200, { 
  message: "Already up to date, no action needed" 
}, { 
  path: ['201'] // Look for the template associated with status 201
});`,
        language: "javascript",
      },
      {
        tag_type: "callout",
        type: "info",
        title: "How the `path` fallback works",
        children: [
          {
            tag_type: "p",
            text: "When you pass `{ path: ['201'] }`, Sageion does not walk down the chain's default path. Instead, it tries to find a template on the **current node** (where the cursor is paused) that matches the status code `201`."
          },
          {
            tag_type: "p",
            text: "If the `path` array has multiple items (e.g., `['201', '200']`), Sageion uses the first item to find the template on the current node. If it finds it, it walks further down the array, jumping to the next node and looking for its template, and so on."
          },
          {
            tag_type: "p",
            text: "**Fallback:** If the requested template is not found on the current node (or any node in the path), Sageion will not render a UI screen. Instead, it returns a **default message to the user** based on the `statusCode` you passed (e.g., a generic success or failure message)."
          }
        ]
      },
      
      // ============================================================
      // ONE-TIME SETUP
      // ============================================================
      {
        tag_type: "h3",
        text: "3. One-Time Setup (Boilerplate)",
        selector_uid: "v2_backend_authentication",
      },
      {
        tag_type: "callout",
        type: "info",
        title: "Write this once. It powers the entire platform.",
        children: [
          {
            tag_type: "p",
            text: "These functions map your users to Sageion, allow the AI Agent to securely call your protected APIs, and handle secondary authentication (OTP) if your workflows require it.",
          },
        ],
      },

      // ------------------------------------------------------------
      // ONBOARDING
      // ------------------------------------------------------------
      {
        tag_type: "h4",
        text: "A. Onboard a User",
      },
      {
        tag_type: "p",
        text: "Call this right after a user signs up in your system. It tells Sageion that the user exists so they can start chatting with the agent. It is fire-and-forget: your signup flow succeeds even if Sageion is temporarily down.",
      },
      {
        tag_type: "code_with_copy",
        code: `const { onboardUser } = require('@sageion/node');

router.post('/register', async (req, res) => {
  // 1. Create user in YOUR database
  const user = await createUser(req.body);
  
  // 2. Tell Sageion about them
  try {
    await onboardUser(user.id.toString(), process.env.SAGEION_APP_ID, {
      email: user.email,
      full_name: user.full_name,
    });
  } catch (err) {
    console.error('[Sageion] onboarding error:', err.message);
  }

  res.status(201).json({ token: generateToken(user.id), user });
});`,
        language: "javascript",
      },

      // ------------------------------------------------------------
      // AUTH
      // ------------------------------------------------------------
      {
        tag_type: "h4",
        text: "B. Agent Authentication",
      },
      {
        tag_type: "p",
        text: "If your APIs are protected by JWT, Sageion needs a way to get a valid token to act on behalf of a specific user. You must expose a `/client-user-token` endpoint. Sageion rejects plaintext JWTs for security, so you must use the SDK to encrypt it.",
      },
      {
        tag_type: "code_with_copy",
        code: `const { encryptToken } = require('@sageion/node');

router.post('/client-user-token', async (req, res) => {
  const { client_id, client_secret, user_id } = req.body;

  // 1. Verify Sageion is the caller
  if (client_id !== process.env.SAGEION_APP_NAME || client_secret !== process.env.SAGEION_CLIENT_SECRET) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // 2. Issue your standard internal JWT
  const plaintextToken = generateToken(user_id, 'client@system', 'client');
  
  // 3. Encrypt it (RSA-OAEP + AES-GCM) before returning
  const encryptedToken = encryptToken(plaintextToken);

  res.json({ 
    token: encryptedToken, 
    expires_in: 3600, 
    scope: [], 
    user_id 
  });
});`,
        language: "javascript",
      },
      {
        tag_type: "callout",
        type: "warning",
        title: "Strict Response Contract",
        children: [
          {
            tag_type: "p",
            text: "If you are writing your backend in a language other than Node.js, you must implement the `encryptToken` logic manually. You must return exactly `{ token, expires_in, scope, user_id }`. Do not wrap this in a `data` object."
          }
        ]
      },

      // ------------------------------------------------------------
      // SECONDARY AUTH
      // ------------------------------------------------------------
      {
        tag_type: "h4",
        text: "C. Secondary Authentication (OTP)",
      },
      {
        tag_type: "p",
        text: "Optional. If configured in the Admin UI, Sageion will trigger these endpoints to verify a user's identity via a one-time password (e.g., confirming a refund). Implement these once and every workflow can use them.",
      },
      {
        tag_type: "code_with_copy",
        code: `// 1. Send OTP
router.post('/send-otp', async (req, res) => {
  const { email } = req.body;
  // Generate, save to DB, and email the code
  res.json({ success: true });
});

// 2. Verify OTP
router.post('/verify-otp', async (req, res) => {
  const { email, otp } = req.body;
  // Verify against DB
  
  res.json({
    success: true,
    user_id: "12345", // MUST be returned as a string
  });
});`,
        language: "javascript",
      },

      // ============================================================
      // PER-WORKFLOW LOGIC
      // ============================================================
      {
        tag_type: "h3",
        text: "4. Per-Workflow Logic (The Chain)",
        selector_uid: "v2_backend_async_correlation",
      },

      {
        tag_type: "callout",
        type: "success",
        title: "🧠 The Mental Model: The Assistant and The Ticket",
        children: [
          {
            tag_type: "p",
            text: "Think of the Sageion Runtime as an **Assistant** running a Chain of tasks against your APIs. Depending on how you configure the node in the Admin UI, the Assistant will experience one of three scenarios:",
          },
          {
            tag_type: "table",
            headers: ["Scenario", "Node Type", "What Happens", "Your Code Changes"],
            rows: [
              [
                "[[Instant]]",
                "Sync Node",
                "Your API replies immediately. The Assistant reads the JSON and moves to the next step.",
                "✅ None"
              ],
              [
                "[[Background]]",
                "Async Node",
                "Your API says: \"I'll queue this. Here is a Ticket (Correlation ID). I'll call you when I'm done.\"",
                "⭐ Add Ticket logic + `resumeChain()` or `finishChain()`"
              ],
              [
                "[[Human Pause]]",
                "Manual Node",
                "Sageion pauses the Chain *before* hitting your API. It waits for a human to trigger the endpoint (e.g., clicking an email link).",
                "⭐ Add Ticket logic + `resumeChain()`"
              ]
            ]
          },
        ],
      },

      {
        tag_type: "tabs",
        items: [
          // ==================== 1. SYNC NODE ====================
          {
            label: "1. Sync Node",
            content: [
              {
                tag_type: "callout",
                type: "success",
                title: "Zero Code Required",
                children: [
                  {
                    tag_type: "p",
                    text: "Use this for APIs that compute and return the final result immediately. **You will NOT receive a correlation ID here, so you do not need to update this endpoint at all.** `resumeChain` and `finishChain` are not used here. Just return your standard JSON and let the Chain Admin flow take over.",
                  },
                ],
              },
              {
                tag_type: "code_with_copy",
                code: `// Leave your API exactly as it is.
router.get('/menu', async (req, res) => {
  const menu = await db.getMenu();
  res.json(menu); // Sageion reads this directly and moves to the next node.
});`,
                language: "javascript",
              },
            ],
          },

          // ==================== 2. ASYNC NODE ====================
          {
            label: "2. Async Node",
            content: [
              {
                tag_type: "callout",
                type: "info",
                title: "Queueing background work",
                children: [
                  {
                    tag_type: "p",
                    text: "Use this when your API kicks off a background job or needs time to process. You accept the Ticket, return `202 Accepted`, and call a webhook when the job is done.",
                  },
                ],
              },
              {
                tag_type: "code_with_copy",
                code: `const { getCorrelationId, resumeChain, finishChain } = require('@sageion/node');

router.get('/inventory/:material_id', async (req, res) => {
  // 1. Grab the Ticket from Sageion
  const correlation_id = getCorrelationId(req);
  const material = await getStock(req.params.material_id);
  
  // 2. Return 202 immediately to acknowledge the Ticket
  res.status(202).json(material);

  // 3. Decide whether to continue the chain or force an exit
  if (material.current_qty >= material.low_threshold) {
    // EARLY EXIT: Stock is healthy. Override the Admin UI flow.
    // Do not proceed to the Manual Node (approval).
    // { path: ['201'] } tells Sageion to traverse down the chain to find the node ID '201' and render its UI template.
    finishChain(correlation_id, 200, { 
      message: 'Stock is healthy. No need to reorder.', 
      material 
    }, { path: ['201'] });
  } else {
    // CONTINUE: Stock is low. Resume the chain normally.
    // The Admin UI will dictate the next step (e.g., create a PO).
    resumeChain(correlation_id, 200, { material });
  }
});`,
                language: "javascript",
              },
              // The new Async Node for Human action (Approve)
              {
                tag_type: "p",
                text: "**Example 2: Async Node triggered by a human clicking an email link**",
              },
              {
                tag_type: "code_with_copy",
                code: `const { getCorrelationId, finishChain } = require('@sageion/node');

// Note: Sageion does NOT call this route. 
// This route is called by your own frontend/email link when the human approves.
router.patch('/approve-request/:id', async (req, res) => {
  // 1. Do your normal business logic
  const request = await approveRequest(req.params.id);
  
  // 2. Look up the correlation ID saved in your DB
  const headerCorrelationId = getCorrelationId(req);
  const effectiveCorrelationId = headerCorrelationId || request.correlation_id;

  res.json({ success: true });

  // 3. Resume the chain. In this case, we use finishChain to end the 
  // paused Manual node and render the "201" success template.
  if (effectiveCorrelationId) {
    finishChain(effectiveCorrelationId, 200, { 
      success: true, 
      approved_by: req.user.email 
    }, { path: ['201'] });
  }
});`,
                language: "javascript",
              }
            ],
          },

          // ==================== 3. MANUAL NODE ====================
          {
            label: "3. Manual Node",
            content: [
              {
                tag_type: "callout",
                type: "warning",
                title: "Human-in-the-loop approval",
                children: [
                  {
                    tag_type: "p",
                    text: "Use this when the workflow must wait for a human action (like clicking an email link). **Sageion does NOT call this endpoint directly.** It pauses the Chain *before* hitting it.",
                  },
                  {
                    tag_type: "p",
                    text: "Because Sageion skips calling it, you must trigger the logic yourself (e.g., in the previous Async node) and then resume the chain when the human acts.",
                  },
                ],
              },
              {
                tag_type: "code_with_copy",
                code: `// This is standard business logic. Sageion Admin UI is configured to PAUSE before this URL.
// The previous Async node (e.g., GET /inventory) calls this logic in the background, 
// generates the email, and then the human clicks the email link.
router.post('/purchase-orders', async (req, res) => {
  const { supplier, material_id, qty, unit } = req.body;
  
  const po_id = 'PO-' + crypto.randomBytes(3).toString('hex').toUpperCase();
  
  // Create the PO in the DB
  await db.query(
    \`INSERT INTO purchase_orders (po_id, supplier, material_id, qty, unit, status) 
     VALUES ($1, $2, $3, $4, $5, 'pending_supplier')\`,
    [po_id, supplier, material_id, qty, unit]
  );

  // Send the email to the manager
  await sendApprovalEmail(manager_email, po_id);

  res.status(201).json({ success: true, po_id });
});`,
                language: "javascript",
              },
            ],
          },
        ],
      },

      // ============================================================
      // LOCAL TESTING
      // ============================================================
      {
        tag_type: "callout",
        type: "warning",
        title: "🌐 Local Testing: The NGROK Rule",
        children: [
          {
            tag_type: "p",
            text: "Sageion's cloud needs to send webhooks back to your backend. You **cannot** use `localhost` or a local LAN IP (like `192.168.x.x`).",
          },
          {
            tag_type: "p",
            text: "Use a tunneling tool like **ngrok** to create a secure public tunnel to your local server:"
          },
          {
            tag_type: "code_with_copy",
            code: `ngrok http 3001 --url https://your-assigned-domain.ngrok-free.dev`,
            language: "bash",
          },
          {
            tag_type: "p",
            text: "Update your Base URL in the Sageion Admin UI to the `https://...ngrok-free.dev` URL so the webhooks can find you."
          }
        ],
      }
    ],
  },
];
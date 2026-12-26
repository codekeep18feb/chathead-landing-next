// backendIntegration.js
export const backendIntegration = [
  {
    tag_type: "div",
    children: [
      {
        tag_type: "h2",
        text: "Backend Integration",
        summary: "Sign in your users and resume waiting work from your server.",
        selector_uid: "v2_backend_integration",
      },
      {
        tag_type: "p",
        text: "Sageion is a hollow wrapper around your existing APIs. You do not need to migrate data, rewrite your database, or change your core business logic. Your backend remains the absolute source of truth.",
      },
      {
        tag_type: "p",
        text: "This guide covers the SDK functions you will use. We split them into two buckets: **One-Time Setup** (write once, forget forever) and **Per-Workflow Logic** (only touch the specific APIs that need background processing or human approval).",
      },

      {
        tag_type: "p",
        text: "The examples are for Node.js. Any other language works too: see The Core APIs.",
        link_parts: [{ text: "The Core APIs", link: "/documentation/#v2_core_apis" }],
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
        text: "The SDK reads its configuration from environment variables at runtime. Add these to your `.env` file and use Node 18 or later. Most functions also accept these values as options; `onboardUser` always takes the app ID as its second argument, and `encryptToken` takes the public key (PEM) as its second.",
      },
      {
        tag_type: "code_with_copy",
        code: `SAGEION_APP_ID="APP-mw5bc7im-h5xvwm"   # Your app ID; sent with chain callbacks
SAGEION_REST_API_KEY="your_rest_api_key" # Server-side only: onboarding, signIdentity, chain callbacks
SAGEION_REGION="us"                      # Defaults to 'us'
SAGEION_PUBLIC_KEY_PATH="/etc/sageion/sageion-public.pem"
# or put the key itself in SAGEION_PUBLIC_KEY_PEM instead of a path`,
        language: "bash",
      },
      {
        tag_type: "p",
        text: "Get the public key first: in the admin, open **App Agents & Servers → Auth Integration**, click **+ Generate Encryption Keypair** and copy or download the public key. Then save your login server.",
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
          ["[[signIdentity(uid)]]", "Once, when you show the widget to a signed-in user", "Signs the user's ID with your REST API key (HMAC-SHA256) so Sageion can trust the ID the page passes to the widget. Run it on your server only."],
          ["[[getCorrelationId(req)]]", "Per Workflow (Async only)", "Extracts the 'Ticket' (Correlation ID) from the incoming Sageion request so your backend can hold onto it."],
          ["[[resumeChain()]]", "Per Workflow (Async only)", "Tells Sageion the task is done and the Chain should move to the **next node** (as defined by the Admin UI). [[resumeChainBlocking()]] does the same but returns a Promise you can await."],
          ["[[finishChain()]]", "Per Workflow (Async only)", "Tells Sageion to **kill the Chain immediately**. It does not move to the next node. It renders the final response."],
        ]
      },

      // resumeChain
      {
        tag_type: "h4",
        text: "resumeChain(correlationId, statusCode, data, options)",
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
          ["statusCode", "Number", "The HTTP status Sageion should treat this completion as (usually 200). It also picks which branch of the chain runs next."],
          ["data", "Object", "The payload. **Crucial:** Whatever you pass here becomes `response_data`. The next node in the chain can map these values into its own API request or UI template."],
          ["options", "Object", "Optional. `{ appId, apiKey, region, webhookUrl }`; each defaults to the matching environment variable."]
        ]
      },
      {
        tag_type: "p",
        text: "`resumeChain` returns immediately and never throws: the callback is sent in the background and a failure is only logged. Use `await resumeChainBlocking(...)` (same arguments) if you need to wait for it. Both do nothing when `correlationId` is empty."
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
          ["statusCode", "Number", "The HTTP status to return; an integer from 100 to 599, otherwise `finishChain` throws."],
          ["data", "Object", "The final payload returned to the user (a plain object)."],
          ["options.path", "Array<String>", "Optional. Branch keys (3-digit status codes as strings, e.g. `['201']` or `['201', '200']`) to follow from the paused node. Sageion finishes on the node it lands on and renders that node's template for `statusCode`."]
        ]
      },
      {
        tag_type: "code_with_copy",
        code: `// Force an early exit, overriding the Admin UI's planned path
finishChain(correlation_id, 200, { 
  message: "Already up to date, no action needed" 
}, { 
  path: ['201'] // Move to the paused node's '201' branch and render that node's template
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
            text: "When you pass `{ path: ['201'] }`, Sageion does not follow the chain's default path. It moves from the node where the chain is paused to that node's `201` branch, and renders **that** node's template for the `statusCode` you passed (200 in the example above)."
          },
          {
            tag_type: "p",
            text: "If the `path` array has several items (e.g., `['201', '200']`), Sageion follows each branch in turn: `201` from the paused node, then `200` from the node it reached. It renders the template of the last node."
          },
          {
            tag_type: "p",
            text: "**Errors and fallback:** If an item in `path` is not a branch of the node above it, the chain can't finish and can't be resumed, and the SDK still logs the callback as accepted. Check your paths in the chain editor. If the node it lands on has no template for `statusCode`, Sageion does not render a UI screen; it returns a **default message to the user** based on the `statusCode`."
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
        text: "Call this right after a user signs up in your system. It tells Sageion that the user exists. It returns a Promise and **throws** if Sageion rejects the request or cannot be reached, so wrap it in `try/catch` (as below) to keep your signup working when Sageion is down.",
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
      full_name: user.full_name, // image is the only other field Sageion keeps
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
        text: "If your APIs are protected by JWT, Sageion needs a way to get a valid token to act on behalf of a specific user. You must expose a POST login endpoint (for example `/auth/client-user-token`) and register its URL in the Admin UI as your Primary Authentication (see Auth Servers). It must be a public URL without query parameters. Sageion rejects plaintext JWTs for security, so you must use the SDK to encrypt the token.",
      },
      {
        tag_type: "code_with_copy",
        code: `const { encryptToken } = require('@sageion/node');

router.post('/auth/client-user-token', async (req, res) => {
  // Sageion sends client_id (your app ID), client_secret, user_id (a string)
  // and session_id (may be empty)
  const { client_id, client_secret, user_id } = req.body;

  // 1. Check the app ID and client secret. SAGEION_CLIENT_SECRET is the app's
  // Client Secret (Credentials tab).
  if (client_id !== process.env.SAGEION_APP_ID || client_secret !== process.env.SAGEION_CLIENT_SECRET) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // 2. Issue your standard internal JWT
  const plaintextToken = generateToken(user_id, 'client@system', 'client');
  
  // 3. Encrypt it (RSA-OAEP + AES-GCM) before returning
  const encryptedToken = encryptToken(plaintextToken);

  res.status(200).json({ token: encryptedToken });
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
            text: "Return HTTP **200** (any other status, even 201, counts as a failure) with a top-level `token` field holding the encrypted token. Other fields are ignored. Do not wrap it in a `data` object. Not on Node.js? The exact format is in The Core APIs.",
            link_parts: [{ text: "The Core APIs", link: "/documentation/#v2_core_token" }],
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
        text: "Optional. For visitors who are not signed in: when they ask for something that needs a user, the chat asks for their email and a one-time code, then answers as that user. Implement these once and every workflow can use them. The code must have 4 to 6 characters. The check lasts until the page is loaded again; after that the visitor is asked for a new code. The paths are up to you: Sageion calls the URLs you register for Step 1 and Step 2 under Auth Servers, with POST.",
      },
      {
        tag_type: "code_with_copy",
        code: `// 1. Send OTP
router.post('/send-otp', async (req, res) => {
  const { email } = req.body;
  // Generate, save to DB, and email the code
  res.json({ success: true, message: 'OTP sent' });
});

// 2. Verify OTP
router.post('/verify-otp', async (req, res) => {
  const { email, otp } = req.body;
  const user = await checkOtp(email, otp); // your own check

  // Wrong or expired code: never send a user_id here.
  // The chat shows your error text and lets the visitor try again.
  if (!user) return res.status(400).json({ success: false, error: 'Wrong or expired code' });

  res.json({ success: true, user_id: String(user.id) }); // user_id is required
});`,
        language: "javascript",
      },

      {
        tag_type: "callout",
        type: "warning",
        title: "Send user_id only when the code is right",
        children: [
          {
            tag_type: "p",
            text: "Sageion takes a reply with a `user_id` as proof of who the user is. For a wrong or expired code, reply without one.",
          },
        ],
      },
      {
        tag_type: "h4",
        text: "D. Sign the user's ID for the chat",
      },
      {
        tag_type: "p",
        text: "Your page passes a `user_hash` with the user's ID, so nobody can pretend to be someone else. Make it on your server and send it with the signed-in user:",
      },
      {
        tag_type: "code_with_copy",
        code: `const { signIdentity } = require('@sageion/node');

// The route your page already uses to load the signed-in user
router.get('/me', requireLogin, (req, res) => {
  const id = String(req.user.id);
  res.json({ id, full_name: req.user.full_name, user_hash: signIdentity(id) });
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
            text: "Not sure which one fits? Start with Sync, and change a node only when something outside the chat has to finish first. A Manual node always needs an Async node before it.",
          },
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
        tag_type: "callout",
        type: "warning",
        title: "A waiting step ends after 10 minutes unless you change it",
        children: [
          {
            tag_type: "p",
            text: "For approvals, open that step's API Config, turn on **Async Callback (Webhook)** and set **Timeout (seconds)** to the longest wait you expect, for example 86400 for one day.",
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
                    text: "Use this when your API kicks off a background job or needs time to process. You accept the Ticket, reply right away (`202 Accepted` is the convention; the chain pauses because the node is marked async in the Admin UI, whatever status you return), and call `resumeChain` or `finishChain` when the job is done.",
                  },
                ],
              },
              {
                tag_type: "code_with_copy",
                code: `const { getCorrelationId, resumeChain, finishChain } = require('@sageion/node');

router.get('/inventory/:material_id', async (req, res) => {
  // 1. Grab the Ticket from Sageion
  const correlation_id = getCorrelationId(req);
  // If a person must act later, save it with your record (for example on the purchase order).
  const material = await getStock(req.params.material_id);
  
  // 2. Return 202 immediately to acknowledge the Ticket
  res.status(202).json(material);

  // 3. Decide whether to continue the chain or force an exit
  if (material.current_qty >= material.low_threshold) {
    // EARLY EXIT: Stock is healthy. Override the Admin UI flow.
    // Do not proceed to the Manual Node (approval).
    // { path: ['201'] } moves to the paused node's '201' branch and renders that node's template.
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
                code: `const { finishChain } = require('@sageion/node');

// Note: Sageion does NOT call this route. 
// This route is called by your own frontend/email link when the human approves.
router.patch('/approve-request/:id', async (req, res) => {
  // 1. Do your normal business logic
  const request = await approveRequest(req.params.id);
  
  // 2. Use the correlation ID you saved in your DB when the chain paused
  // (Sageion does not call this route, so there is no correlation header here)
  const effectiveCorrelationId = request.correlation_id;

  res.json({ success: true });

  // 3. End the chain: move to the paused node's '201' branch and render
  // that node's template.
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
                  {
                    tag_type: "p",
                    text: "**Put an Async node before the Manual node.** Only an Async node sends your server the correlation ID. Save it with your record: the same ID resumes the Manual node.",
                  },
                ],
              },
              {
                tag_type: "code_with_copy",
                code: `// This is standard business logic. Sageion Admin UI is configured to PAUSE before this URL.
// The previous Async node (e.g., GET /inventory) calls this logic in the background, 
// generates the email, and then the human clicks the email link.
router.post('/purchase-orders', async (req, res) => {
  // correlation_id is the one your Async node received
  const { supplier, material_id, qty, unit, correlation_id, manager_email } = req.body;
  
  const po_id = 'PO-' + crypto.randomBytes(3).toString('hex').toUpperCase();
  
  // Create the PO in the DB
  await db.query(
    \`INSERT INTO purchase_orders (po_id, supplier, material_id, qty, unit, correlation_id, status) 
     VALUES ($1, $2, $3, $4, $5, $6, 'pending_supplier')\`,
    [po_id, supplier, material_id, qty, unit, correlation_id]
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
            text: "Sageion's cloud needs to call your APIs (login, OTP and chain endpoints). You **cannot** use `localhost` or a local LAN IP (like `192.168.x.x`); Sageion refuses them.",
          },
          {
            tag_type: "p",
            text: "On your own server this is different: see the on-prem guide. For our cloud, use a tunneling tool like **ngrok** to create a secure public tunnel to your local server:",
            link_parts: [{ text: "on-prem guide", link: "/documentation/on-prem/#op_backend" }],
          },
          {
            tag_type: "code_with_copy",
            code: `ngrok http 3001 --url https://your-assigned-domain.ngrok-free.dev`,
            language: "bash",
          },
          {
            tag_type: "p",
            text: "Use the `https://...ngrok-free.dev` URL in your API Configs and Auth Server setups in the Sageion Admin UI so Sageion can reach you."
          }
        ],
      }
    ],
  },
];
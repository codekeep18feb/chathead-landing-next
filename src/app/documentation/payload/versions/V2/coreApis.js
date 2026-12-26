// Any language: the four things @sageion/node does, as plain HTTP and standard encryption, so anyone can
// write the same for their own language (LAND-87). Taken from the package (lib/*.js) and from what
// UserAuth /onboarding and ABsHandler /webhook/callback answer. A change there belongs here too.
const code = (text, language = "bash") => ({ tag_type: "code_with_copy", language, code: text });
const p = (text, link_parts) => ({ tag_type: "p", text, ...(link_parts ? { link_parts } : {}) });
const h3 = (text, selector_uid) => ({ tag_type: "h3", text, selector_uid });
const ul = (...items) => ({ tag_type: "ul", items: items.map((text) => ({ text })) });
const table = (headers, ...rows) => ({ tag_type: "table", headers, rows });
const note = (type, title, ...children) => ({ tag_type: "callout", type, title, children });

export const coreApis = [
  {
    tag_type: "div",
    children: [
      {
        tag_type: "h2",
        text: "Any Language: the Core APIs",
        summary: "Your back end is not in Node? These four pieces are all you need.",
        selector_uid: "v2_core_apis",
      },
      p("Sageion calls your APIs over HTTP, so it does not matter what they are written in. Our Node package is a thin layer over two HTTP calls and two standard pieces of encryption. Here they are, so you can write the same in Python, PHP, Java, C#, Go, Ruby or anything else."),
      table(
        ["What", "In the Node package", "What it really is", "Needed"],
        ["**1. Lock the user's token**", "`encryptToken`", "RSA-OAEP and AES-256-GCM", "When your APIs need a login"],
        ["**2. Sign the user's ID**", "`signIdentity`", "HMAC-SHA256", "When users sign in to your product"],
        ["**3. Tell Sageion about a new user**", "`onboardUser`", "One POST", "At sign-up"],
        ["**4. Continue a waiting chain**", "`getCorrelationId`, `resumeChain`, `resumeChainBlocking`, `finishChain`", "One header and one POST", "Only for async and manual steps"]
      ),
      p("You need three values from the admin: the **app ID**, the **REST API key** and the **public key**. The REST API key stays on your server: never put it in a page, an app or a log."),

      h3("1. Lock the user's token", "v2_core_token"),
      p("Sageion asks your login server for a token, to call your APIs as that user. Answer with status **200** and the token locked, so that only Sageion can read it. The request and the checks are in Agent Authentication.", [{ text: "Agent Authentication", link: "/documentation/#v2_backend_authentication" }]),
      code(`{ "token": "<locked key>.<nonce>.<locked token>" }`, "json"),
      ul(
        "Make a new random AES key of **32 bytes** and a new random nonce of **12 bytes**, every time.",
        "**Locked token:** encrypt your token (UTF-8) with AES-256-GCM. Put the 16-byte tag at the end of the result.",
        "**Locked key:** encrypt the AES key with the public key, using RSA-OAEP with SHA-256 for both the hash and MGF1, and no label.",
        "Turn each of the three into normal Base64 (not the URL version) and join them with dots, in the order above."
      ),
      note("warning", "Where other languages differ from Node",
        ul(
          "**Java:** `OAEPWithSHA-256AndMGF1Padding` still uses SHA-1 for MGF1. Pass an `OAEPParameterSpec` with `MGF1ParameterSpec.SHA256`.",
          "**PHP:** before version 8.5, `openssl_public_encrypt` can only use SHA-1 here. Use a library such as phpseclib 3.",
          "**C# and Ruby:** the 16-byte tag comes separately. Add it to the end yourself."
        )
      ),

      h3("2. Sign the user's ID", "v2_core_identity"),
      p("Your page gives the chat the user's ID together with this signature, so nobody can pretend to be someone else."),
      code(`user_hash = hex( HMAC-SHA256( key = REST API key, message = user ID ) )`, "text"),
      p("The result is 64 small letters and digits. Sign the ID exactly as your page passes it to `updateUid`. To check your code, these values must give this result:"),
      code(`key:      test_rest_api_key
user ID:  user_42
result:   dc1a891e91b07586fac93d2cd79bcdf0c5164f24b9b16ea58e70350fe6a6aa60`, "text"),

      h3("3. Tell Sageion about a new user", "v2_core_onboarding"),
      p("Send this right after someone signs up in your product."),
      code(`curl -X POST "https://us.userauth2.sageion.com/prod/onboarding" \\
  -H "Content-Type: application/json" \\
  -H "x-rest-api-key: $SAGEION_REST_API_KEY" \\
  -d '{
    "uid": "user_42",
    "app_id": "APP-...",
    "metadata": { "full_name": "Maya Rao" }
  }'`),
      ul(
        "`uid`: your own ID for the user, as text. Use the same one everywhere.",
        "`metadata` is optional. Sageion keeps only `full_name` and `image`, and both must be text.",
        "Any status from 400 up means it was not accepted, with the reason in `error`. Log it, and let your sign-up go on."
      ),

      h3("4. Continue a waiting chain", "v2_core_callback"),
      p("When a chain runs an async step, Sageion sends your API a ticket number in the `X-Correlation-ID` header. Keep it with your record. When the work is done, or a person has decided, send it back:"),
      code(`curl -X POST "https://us.autobot2.sageion.com/prod/webhook/callback" \\
  -H "Content-Type: application/json" \\
  -H "x-rest-api-key: $SAGEION_REST_API_KEY" \\
  -d '{
    "app_id": "APP-...",
    "correlation_id": "<the ticket number>",
    "data": { "status_code": 201, "po_id": "PO-A1B2C3" }
  }'`),
      table(
        ["Field", "What it does"],
        ["`correlation_id`", "The ticket number, exactly as you got it."],
        ["`data.status_code`", "The result of the work. The chain goes on along the branch for this status."],
        ["The rest of `data`", "Your result. The next step reads it as `{{ response_data.po_id }}`."],
        ["`data._skip_webhook`", "Optional. `true` ends the chain here: your data is the final answer. This is `finishChain`."],
        ["`path`", "Optional, and only together with `_skip_webhook`. The branches to follow before ending, such as `[\"201\"]`."]
      ),
      table(
        ["Answer", "What it means"],
        ["**200**", "Read `success` in the answer. If it is `false`, the callback was not used, and `error` says why."],
        ["**400**", "`correlation_id` is missing, or `path` is not a list of three-digit statuses."],
        ["**401**", "The REST API key is missing, or it does not belong to this app."],
        ["**404**", "No chain waits for this ticket number: it was used already, or the waiting time is over."]
      ),
      p("Your own API should not wait for this call: send it in the background, with a time limit of about 10 seconds."),

      h3("Addresses", "v2_core_addresses"),
      p("`us` in both addresses is your app's region. On your own server, callbacks go to your own address instead: see the on-prem guide.", [{ text: "on-prem guide", link: "/documentation/on-prem/#op_callback" }]),

      note("success", "Built one? Send it to us",
        p("If you write a package for your language, send us the link at support@sageion.com. We read the code and test it, and if it fits we list it here as the package for that language, with your name.", [{ text: "support@sageion.com", link: "mailto:support@sageion.com" }]),
        p("A good one does the four things above, needs few other packages, never logs a key or a token, and comes with tests and an open licence such as MIT.")
      ),
    ],
  },
];

// documentation/payload/versions/V2/platform/integrationsApisWorkflows.js

const integrationsApisWorkflowsPayload = [  {
    tag_type: "h3",
    text: "API Chains",
    selector_uid: "v2_chain_apis",
  },
  {
    tag_type: "p",
    text:
      "A Chain runs several API configs in sequence, with branching on response " +
      "status codes. This is how a single agent handles multi-step workflows " +
      "without writing a single line of code.",
  },
  {
    tag_type: "h4",
    text: "Choose how each step runs",
    selector_uid: "v2_chain_step_types",
  },
  {
    tag_type: "p",
    text:
      "The same workflow can be built in more than one way: part of it is set in the " +
      "admin, part in your backend. Decide it step by step, with one question: when your " +
      "API replies, is the work done?",
  },
  {
    tag_type: "table",
    headers: ["Step", "Use it when", "In the admin", "In your backend"],
    rows: [
      ["**Normal**, or Sync (start here)", "Your API can answer right away", "Nothing to change", "Nothing to change"],
      ["**Async**", "Your backend starts the work and finishes it later", "Turn on **Async Callback (Webhook)** in the API config", "Save the correlation ID, reply at once, call [[resumeChain()]] when it is done"],
      ["**Manual**", "A person decides outside the chat, for example in an email", "Tick **Manual** on the step", "Call [[resumeChain()]] with the ID an earlier async step gave you"],
    ],
  },
  {
    tag_type: "callout",
    type: "info",
    title: "Three rules that keep a chain right",
    children: [
      {
        tag_type: "ul",
        items: [
          { tag_type: "li", text: "**A Manual step needs an Async step before it.** Only an async call sends your backend the correlation ID, and without it nobody can answer the Manual step. The editor does not let you save a chain that breaks this." },
          { tag_type: "li", text: "**Status codes steer the chain.** Each code can lead to another step. To end early with a good result, answer with a 2xx code that has no branch: the chat shows that API's own screen for the code. Codes outside 2xx are shown as a failure." },
          { tag_type: "li", text: "**Give every step a User-facing label.** The chat lists the steps while they run: \"Checking the stock\" tells people more than \"API Call\"." },
        ],
      },
    ],
  },
  {
    tag_type: "p",
    text:
      "For example, a restaurant manager asks the AI Agent to " +
      "\"Check if we need to order rice and handle the approval.\" The runtime " +
      "executes a 3-step chain:",
  },
  
  // STEP 1
  {
    tag_type: "h4",
    text: "Step 1: Check Inventory (Parent)",
    selector_uid: "v2_chain_step1",
  },
  {
    tag_type: "p",
    text: "The chain hits the inventory endpoint to see if Basmati Rice is low.",
  },
  {
    tag_type: "code_with_copy",
    language: "bash",
    code: `curl -s -X GET http://api.yourcrm.com/inventory/rice \\
  -H "Authorization: Bearer {{ token }}"

# Response (200 OK)
{
  "material_id": "rice",
  "name": "Basmati Rice",
  "current_qty": 3,
  "unit": "kg",
  "low_threshold": 4
}`,
  },

  // STEP 2
  {
    tag_type: "h4",
    text: "Step 2: Create Purchase Order (Child)",
    selector_uid: "v2_chain_step2",
  },
  {
    tag_type: "p",
    text:
      "Branches follow HTTP status codes, so the inventory API returns 200 when stock " +
      "is low and the chain follows the 200 branch to the next API. In the chain's " +
      "step mapping, Step 2's [[{{ material_id }}]] is mapped to " +
      "[[{{ response_data.material_id }}]] from Step 1.",
  },
  {
    tag_type: "code_with_copy",
    language: "bash",
    code: `curl -s -X POST http://api.yourcrm.com/purchase-orders \\
  -H "Authorization: Bearer {{ token }}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "supplier": "FreshMeat", 
    "material_id": "{{ material_id }}", 
    "qty": 5, 
    "unit": "kg"
  }'

# Response (201 Created)
{
  "po_id": "PO-BDE7BB",
  "status": "pending_supplier"
}`,
  },

  // STEP 3
  {
    tag_type: "h4",
    text: "Step 3: Approve Purchase Order (Grandchild)",
    selector_uid: "v2_chain_step3",
  },
  {
    tag_type: "p",
    text:
      "For actions that need a person's sign-off, mark the step as Manual. Sageion " +
      "does not call that step's API by itself: the chain pauses until your system " +
      "(for example an approval screen) reports the outcome with the SDK's " +
      "[[resumeChain()]] or [[finishChain()]], then continues down the matching " +
      "branch. [[{{ po_id }}]] is mapped from Step 2's response the same way.",
  },
  {
    tag_type: "callout",
    type: "warning",
    title: "Your system needs the correlation ID to resume",
    children: [
      {
        tag_type: "p",
        text:
          "Only a step with Async Callback (Webhook) turned on sends it, in the " +
          "X-Correlation-ID header. Turn it on for Step 2, save the ID with the order and " +
          "resume Step 2 when the order exists. The same ID then resumes the approval. A " +
          "waiting step ends after 10 minutes unless you raise its timeout. The chat then tells " +
          "the user that no answer came in time.",
      },
    ],
  },
  {
    tag_type: "code_with_copy",
    language: "bash",
    code: `curl -s -X PATCH http://api.yourcrm.com/purchase-orders/{{ po_id }}/approve \\
  -H "Authorization: Bearer {{ token }}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "approved": true
  }'

# Response (200 OK)
{
  "success": true,
  "po_id": "PO-BDE7BB",
  "status": "approved",
  "inventory_updated": true
}`,
  },

  {
    tag_type: "callout",
    type: "success",
    title: "No Code Required",
    children: [
      {
        tag_type: "p",
        text:
          "Payload mapping and branch logic for this whole workflow are configured " +
          "visually in the chain's Canvas View; auth comes from your Auth Server. The " +
          "LLM only detects the intent (\"Order rice\") and pulls field values from " +
          "the message. The runtime runs the chain deterministically.",
      },
    ],
  }]

export default integrationsApisWorkflowsPayload;
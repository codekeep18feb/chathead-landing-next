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
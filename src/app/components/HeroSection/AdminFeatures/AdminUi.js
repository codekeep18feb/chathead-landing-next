import React from "react";
import s from "./AdminUi.module.css";

/* The busy admin screens, redrawn clean and larger (LAND-94). Same fields, buttons and words as the real
   admin: when a screen changes there, change it here, and never draw something the product does not do.
   Chat pictures are not here, they are real. Sizes are in em, and 1em follows the width of the picture. */

const Card = ({ title, tag, children, wide, dark }) => (
  <div className={`${s.card} ${wide ? s.wide : ""} ${dark ? s.dark : ""}`}>
    {title && (
      <header className={s.head}>
        <b>{title}</b>
        {tag}
      </header>
    )}
    {children}
  </div>
);
const Tag = ({ tone = "blue", children }) => <span className={`${s.tag} ${s[tone]}`}>{children}</span>;
const Btn = ({ tone, children }) => <span className={`${s.btn} ${tone ? s[tone] : ""}`}>{children}</span>;
const Field = ({ label, children, select, code, focus, bad }) => (
  <div className={s.field}>
    {label && <small>{label}</small>}
    <span className={`${s.input} ${select ? s.select : ""} ${code ? s.code : ""} ${focus ? s.focus : ""} ${bad ? s.bad : ""}`}>
      {children}
    </span>
  </div>
);
const Var = ({ children }) => <span className={s.var}>{`{{ ${children} }}`}</span>;

const SCREENS = {
  curl: {
    label: "Paste a cURL command and a sample answer for each status code",
    draw: (
      <Card title="Import API from cURL" wide>
        <pre className={s.terminal}>
          <i>curl -X</i> <b>PATCH</b> {"/purchase-orders/"}
          <em>{"{{ po_id }}"}</em>
          {"\n  -H "}
          <u>{'"Authorization: Bearer '}</u>
          <em>{"{{ token }}"}</em>
          <u>{'"'}</u>
          {"\n  -d "}
          <u>{"'{ \"qty\": 15 }'"}</u>
        </pre>
        <small className={s.over}>Sample answers</small>
        <div className={s.row}>
          <Tag tone="green">200</Tag>
          <span className={s.mono}>{'{ "message": "… PO-1042 updated." }'}</span>
        </div>
        <div className={s.row}>
          <Tag tone="red">409</Tag>
          <span className={s.mono}>{'{ "error": "… can no longer be changed" }'}</span>
        </div>
        <footer className={s.foot}><Btn>Parse cURL</Btn></footer>
      </Card>
    ),
  },
  drafts: {
    label: "Pick APIs or chains and let the AI draft a skill for each",
    draw: (
      <Card title="Generate skill drafts" tag={<Tag>1 / 10 selected</Tag>}>
        {[
          ["GET", "/purchase-orders"],
          ["POST", "/purchase-orders"],
          ["PATCH", "/purchase-orders/{{ po_id }}"],
        ].map(([m, p]) => (
          <div className={s.row} key={m}>
            <span className={s.box} />
            <Tag tone={m === "GET" ? "green" : m === "POST" ? "blue" : "amber"}>{m}</Tag>
            <span className={s.mono}>{p}</span>
          </div>
        ))}
        <div className={`${s.row} ${s.on}`}>
          <span className={`${s.box} ${s.tick}`}>✓</span>
          <Tag tone="violet">CHAIN</Tag>
          <b>Reorder an item</b>
        </div>
        <footer className={s.foot}>
          <span className={s.note}>The AI writes the name, examples and rules. You review them.</span>
          <Btn tone="go">Generate 1 draft</Btn>
        </footer>
      </Card>
    ),
  },
  fields: {
    label: "The fields of an API, found automatically, with label, type and required",
    draw: (
      <Card title="API variables" tag={<Tag tone="green">Found automatically</Tag>} wide>
        <div className={`${s.table} ${s.over}`}>
          <span>Field</span><span>Label</span><span>Type</span><span>Required</span>
        </div>
        {[
          ["supplier", "Supplier", "text"],
          ["material_id", "Material Id", "text"],
          ["qty", "Qty", "number"],
          ["unit", "Unit", "text"],
        ].map(([f, l, t]) => (
          <div className={`${s.row} ${s.table}`} key={f}>
            <span className={s.mono}>{f}</span>
            <Field>{l}</Field>
            <Field select focus={f === "qty"}>{t}</Field>
            <span className={`${s.box} ${s.tick}`}>✓</span>
          </div>
        ))}
        <footer className={s.foot}><Btn tone="go">Update “Create Purchase Order”</Btn></footer>
      </Card>
    ),
  },
  target: {
    label: "A skill runs one API or a whole chain",
    draw: (
      <Card title="Reorder an item" tag={<Tag tone="violet">Skill</Tag>}>
        <Field label="Handle this skill with an API" select><span className={s.mute}>Select an API</span></Field>
        <div className={s.or}><span>or</span></div>
        <Field label="Or handle it with a chain" select focus>Reorder an item</Field>
        <div className={s.row}>
          <Tag tone="violet">CHAIN</Tag>
          <span className={s.note}>Check the stock → create the order → manager&apos;s decision</span>
        </div>
      </Card>
    ),
  },
  attach: {
    label: "Shared APIs that an app attaches or detaches",
    draw: (
      <Card title="Shared configs from your tenant" wide>
        <div className={`${s.item} ${s.on}`}>
          <div>
            <p><Tag tone="green">GET</Tag> <span className={s.mono}>/inventory/rice</span></p>
            <small>Shared · attached to this app</small>
          </div>
          <Btn tone="warn">Detach from this app</Btn>
        </div>
        <div className={s.item}>
          <div>
            <p><Tag tone="green">GET</Tag> <span className={s.mono}>/purchase-orders</span></p>
            <small>Shared · available</small>
          </div>
          <Btn>Attach to this app</Btn>
        </div>
        <p className={s.note}>Detaching removes it from this app only. Other apps keep it.</p>
      </Card>
    ),
  },
  answer: {
    label: "The text answer for one status code, with values from the API",
    draw: (
      <Card title="Text answer" tag={<Tag tone="green">Status 201</Tag>}>
        <div className={`${s.input} ${s.focus} ${s.area}`}>
          Done. Order <Var>response_data.po_id</Var> is created.<i className={s.caret} />
        </div>
        <small className={s.over}>Insert a field</small>
        <div className={s.chips}>
          {["po_id", "status", "approved", "message"].map((f) => <Tag key={f}>response_data.{f}</Tag>)}
        </div>
      </Card>
    ),
  },
  perStatus: {
    label: "A sample answer for each status code",
    draw: (
      <Card title="One answer per status code" wide>
        <div className={s.item}>
          <Tag tone="green">200</Tag>
          <pre className={s.json}>{'{\n  "success": true,\n  "purchase_order": { "po_id": "PO-1042" }\n}'}</pre>
        </div>
        <div className={s.item}>
          <Tag tone="red">409</Tag>
          <pre className={s.json}>{'{\n  "error": "Purchase order PO-1041 is\n   approved and can no longer be changed"\n}'}</pre>
        </div>
      </Card>
    ),
  },
  stepModes: {
    label: "A chain step runs as normal, async or manual",
    draw: (
      <Card title="How should this step run?" tag={<Tag>Now: Async</Tag>}>
        {[
          ["⚡", "Normal", "Your API answers right away."],
          ["⏱", "Async", "Your backend calls back when the work is done."],
          ["✋", "Manual", "A person decides, outside the chat."],
        ].map(([i, n, t]) => (
          <div className={`${s.row} ${s.mode} ${n === "Async" ? s.on : ""}`} key={n}>
            <span className={s.icon}>{i}</span>
            <div><b>{n}</b><small>{t}</small></div>
          </div>
        ))}
      </Card>
    ),
  },
  chainTree: {
    label: "A chain as a tree: each status code leads to the next step",
    draw: (
      <Card title="Chain structure" tag={<Tag tone="violet">Reorder an item</Tag>}>
        <div className={s.row}><Tag tone="grey">ROOT</Tag><Tag tone="green">GET</Tag><span className={s.mono}>/inventory/{"{{ material_id }}"}</span></div>
        <div className={`${s.row} ${s.in1}`}><Tag tone="green">200</Tag><Tag>POST</Tag><span className={s.mono}>/purchase-orders</span></div>
        <div className={`${s.row} ${s.in2} ${s.on}`}><Tag tone="green">201</Tag><Tag tone="amber">✋ Manual</Tag><b>Manager&apos;s decision</b></div>
        <p className={s.note}>The status code your API returns picks the next step.</p>
      </Card>
    ),
  },
  chainSteps: {
    label: "One sentence starts three steps, and the answer comes back in the same chat",
    draw: (
      <div className={s.flow}>
        <span className={s.bubble}>Reorder rice</span>
        <div className={s.steps}>
          {[
            ["⚡ Normal", "Check the stock", "The API answers right away"],
            ["⏱ Async", "Create the order", "Your backend calls back"],
            ["✋ Manual", "Manager's decision", "A person decides"],
          ].map(([k, t, d], i) => (
            <div className={s.step} key={k}>
              <Tag tone={["blue", "violet", "amber"][i]}>{k}</Tag>
              <b>{t}</b>
              <small>{d}</small>
            </div>
          ))}
        </div>
        <span className={s.done}>✓ The answer is in the same chat</span>
      </div>
    ),
  },
  editor: {
    label: "The screen editor: rows with values from the API, and buttons",
    draw: (
      <Card title="Template editor" tag={<Tag tone="green">+ Add button group</Tag>} wide>
        {[
          ["Order", "response_data.po_id"],
          ["Supplier", "response_data.supplier"],
          ["Status", "response_data.status"],
        ].map(([l, v]) => (
          <div className={s.row} key={l}><span className={s.grip}>⋮⋮</span><b>{l}</b><Var>{v}</Var></div>
        ))}
        <div className={`${s.row} ${s.on}`}>
          <span className={s.grip}>⋮⋮</span><b>Decision</b>
          <span className={s.push}><Btn>Approve</Btn><Btn tone="plain">Disapprove</Btn></span>
        </div>
      </Card>
    ),
  },
  buttons: {
    label: "Add a group of buttons to a screen",
    draw: (
      <Card title="Add button group">
        <Field label="Group name">Decision</Field>
        <div className={s.two}>
          <Field label="Button 1">Approve</Field>
          <Field label="Button 2" focus>Disapprove<i className={s.caret} /></Field>
        </div>
        <div className={s.preview}>
          <small>Preview</small>
          <span><Btn>Approve</Btn><Btn tone="plain">Disapprove</Btn></span>
        </div>
      </Card>
    ),
  },
  trigger: {
    label: "Choose what a button starts: an API, a chain or a skill",
    draw: (
      <Card title="Add trigger">
        <Field label="Button" select>Approve</Field>
        <small className={s.over}>Action type</small>
        <div className={s.seg}><span className={s.active}>API config</span><span>Chain</span><span>Skill</span></div>
        <Field label="API config" select focus>PATCH /purchase-orders/{"{{ po_id }}"}/approve</Field>
        <footer className={s.foot}><Btn tone="plain">Cancel</Btn><Btn>Add trigger</Btn></footer>
      </Card>
    ),
  },
  token: {
    label: "Your login server encrypts the user's token before sending it",
    draw: (
      <Card title="Your login server" tag={<Tag tone="green">🔒 Encrypted</Tag>} wide dark>
        <pre className={s.lines}>
          <i>{"// your own login, as it is today\n"}</i>
          {"const token = generateToken(user);\n\n"}
          <i>{"// only Sageion can read it\n"}</i>
          <mark>{"res.json({ token: "}<b>encryptToken</b>{"(token) });"}</mark>
        </pre>
        <p className={s.note}>With the public key you downloaded. The AI model never sees a token.</p>
      </Card>
    ),
  },
  mapping: {
    label: "A wrong field is caught before saving",
    draw: (
      <Card title="Response-to-request mapping" tag={<Tag tone="red">1 invalid</Tag>} wide>
        <div className={s.map}>
          <span className={s.mono}>po_id</span>
          <span className={s.mute}>→</span>
          <Field code bad>{"{{ item.po_i"}<i className={s.caret} /></Field>
        </div>
        <p className={s.error}>Invalid template. Use {"{{ field.path }}"} with balanced braces.</p>
        <footer className={s.foot}>
          <span className={s.error}>Fix 1 invalid field before saving</span>
          <Btn tone="off">Save</Btn>
        </footer>
      </Card>
    ),
  },
  credentials: {
    label: "An app's credentials, with the secrets hidden, and what each person may do",
    draw: (
      <Card title="Credentials" tag={<Tag tone="green">LIVE NOW</Tag>}>
        {[
          ["Client Secret", "a1f0••••••••••••7c2e"],
          ["REST API Key", "9d3b••••••••••••e418"],
        ].map(([l, v]) => (
          <div className={s.row} key={l}>
            <b>{l}</b>
            <span className={`${s.push} ${s.mono}`}>{v}</span>
            <Tag tone="grey">Copy</Tag>
          </div>
        ))}
        <small className={s.over}>Permissions for this app</small>
        <div className={s.checks}>
          {[["read", 1], ["manage", 1], ["delete", 0]].map(([p, on]) => (
            <span key={p}><i className={`${s.box} ${on ? s.tick : ""}`}>{on ? "✓" : ""}</i>{p}</span>
          ))}
        </div>
      </Card>
    ),
  },
  parallel: {
    label: "Actions that run in the background after a step, such as Slack and Google Sheets",
    draw: (
      <Card title="Parallel Actions" tag={<Tag>+ Add parallel action</Tag>}>
        {[
          ["💬", "Tell the team", "Slack · post_message"],
          ["📊", "Add a row to the log", "Google Sheets · append_row"],
          ["📧", "Email the supplier", "Gmail · send_as"],
        ].map(([i, n, o]) => (
          <div className={`${s.row} ${s.mode}`} key={n}>
            <span className={s.icon}>{i}</span>
            <div><b>{n}</b><small>{o}</small></div>
          </div>
        ))}
        <p className={s.note}>They run in the background and never block the chain.</p>
      </Card>
    ),
  },
  crossField: {
    label: "Rules that check form fields together",
    draw: (
      <Card title="Cross-field validation" tag={<Tag>+ Add rule</Tag>} wide>
        <div className={s.item}>
          <div>
            <small>Require fields when…</small>
            <p>If <b>Has Pet</b> = “yes”, require: <b>Pet Type, Pet Weight</b></p>
          </div>
        </div>
        <div className={s.item}>
          <div>
            <small>Require at least N of…</small>
            <p>At least <b>2</b> of: <b>Email, Phone, Address</b></p>
            <p className={s.error}>“Please give us two ways to reach you.”</p>
          </div>
        </div>
      </Card>
    ),
  },
  capture: {
    label: "What the run history keeps: contents are off unless you turn them on",
    draw: (
      <Card title="Execution history" tag={<Tag tone="green">System default</Tag>}>
        <small className={s.over}>Always kept</small>
        <div className={s.chips}>
          {["URL", "HTTP Method", "Status Code", "Node Name", "Timing"].map((f) => <Tag tone="grey" key={f}>🔒 {f}</Tag>)}
        </div>
        <small className={s.over}>Only if you turn it on</small>
        {["Request Body", "Request Headers", "Response Body"].map((f) => (
          <div className={s.row} key={f}><span className={s.box} />{f}<span className={`${s.push} ${s.mute}`}>Off</span></div>
        ))}
      </Card>
    ),
  },
  trace: {
    label: "One run in Trace lookup: its app and user, then every step with the answer your API gave",
    draw: (
      <Card title="Trace lookup" tag={<Tag tone="amber">pending</Tag>} wide>
        <div className={s.chips}>
          {[["Intent", "reorder_item"], ["App", "Harbor Grill"], ["User", "usr_1042"], ["Steps", "3"]].map(([k, v]) => (
            <Tag tone="grey" key={k}>{k}: {v}</Tag>
          ))}
        </div>
        {[
          ["#0 Checking the stock", "GET /stock", "HTTP 200", "success", "green"],
          ["#1 Creating the order", "POST /orders", "HTTP 201", "success", "green"],
          ["#2 Manager's decision", "(manual)", "", "pending", "amber"],
        ].map(([name, call, code, state, tone]) => (
          <div className={s.row} key={name}>
            <b>{name}</b>
            <span className={`${s.mono} ${s.mute}`}>{call}</span>
            <span className={`${s.push} ${s.note}`}>{code}</span>
            <Tag tone={tone}>{state}</Tag>
          </div>
        ))}
        <small className={s.over}>Request and response contents are kept only if you turn that on.</small>
      </Card>
    ),
  },
  team: {
    label: "The people of one tenant, by department and role",
    draw: (
      <Card title="Your team" tag={<Tag tone="green">Multi Admin on</Tag>} wide>
        {[
          ["OPERATIONS", [["Maya", "maya@example.com", "MANAGER", "amber"]]],
          ["ENGINEERING", [["Leo", "leo@example.com", "DEVELOPER", "blue"], ["Ana", "ana@example.com", "DEVELOPER", "blue"]]],
        ].map(([dept, people]) => (
          <div className={s.group} key={dept}>
            <small className={s.over}>▾ {dept} · {people.length} user{people.length > 1 ? "s" : ""}</small>
            {people.map(([n, e, r, tone]) => (
              <div className={s.row} key={n}>
                <span className={s.face}>{n[0]}</span><b>{n}</b><span className={s.mute}>{e}</span>
                <span className={s.push}><Tag tone={tone}>{r}</Tag></span>
              </div>
            ))}
          </div>
        ))}
      </Card>
    ),
  },
  apps: {
    label: "One app for each customer, all in one tenant",
    draw: (
      <Card title="All apps" tag={<Tag>+ Create app</Tag>}>
        <div className={`${s.input} ${s.mute}`}>Search apps by name, ID, region, type…</div>
        {["Harbor Grill", "Maple Lane Diner", "Green Fork Kitchen"].map((n, i) => (
          <div className={`${s.row} ${i === 0 ? s.on : ""}`} key={n}>
            <span className={s.face}>{n[0]}</span><b>{n}</b>
            <span className={s.push}>
              {i === 0 ? <Tag tone="violet">Copy this app for a new client</Tag> : <Tag tone="green">AI Agent</Tag>}
            </span>
          </div>
        ))}
      </Card>
    ),
  },
};

export default function AdminUi({ name, active }) {
  const screen = SCREENS[name];
  return (
    <div className={`${s.stage} ${active ? s.play : ""}`} role="img" aria-label={screen.label}>
      <div className={s.canvas} aria-hidden="true">{screen.draw}</div>
    </div>
  );
}

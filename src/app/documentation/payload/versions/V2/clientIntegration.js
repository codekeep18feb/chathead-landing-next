// clientIntegration.js
export const clientIntegration = [
  {
    tag_type: "div",
    children: [
      {
        tag_type: "h2",
        text: "Client Integration",
        summary: "Add the assistant to your page with one script tag.",
        selector_uid: "v2_client_integration",
      },
      {
        tag_type: "h4",
        level: 3, // directly under the "Client Integration" h2
        text: "Client-Side Integration",
      },
      {
        tag_type: "p",
        text: "Sageion exposes one primary method on [[window.sageion_os]]: [[mount()]]. Everything else — scripts, sockets, DOM, auth lifecycle, route detection, teardown — is handled internally.",
      },
      {
        tag_type: "callout",
        type: "info",
        title: "The API in one sentence",
        children: [
          {
            tag_type: "p",
            text: "Once you know who is signed in, call [[mount({ appId, apiKey, region, match })]] once per page load. Then call [[updateUid(uid)]] whenever the current user changes — logged in, logged out, or switched. That's the entire contract.",
          },
        ],
      },

      // ============================================================
      // RULES & LIFECYCLE
      // ============================================================
      {
        tag_type: "callout",
        type: "success",
        title: "The three rules of a correct integration",
        children: [
          {
            tag_type: "ol",
            items: [
              { tag_type: "li", text: "Load the Sageion bundle script once, in your app's HTML shell. It includes its own Socket.IO client." },
              { tag_type: "li", text: "Wait until your app knows who is signed in, then call [[mount(...)]] exactly once and [[updateUid()]] on the next line. If you mount first and the user arrives a moment later, the chat can stay a guest. [[mount()]] handles [[setUp()]] and [[initialize()]] internally, in the right order, with the right state." },
              { tag_type: "li", text: "When the current user changes, call [[handle.updateUid(uid)]]. Never call [[mount()]] again — one mount per page load." },
              { tag_type: "li", text: "One uid means one person in your whole account. The same person can be in several of your apps with the same uid, and counts as one monthly active user. If two of your apps number their users separately (both have a user 1), put a prefix before the uid, such as [[shop-1]] and [[crm-1]]: otherwise two people share one uid." },
            ],
          },
          {
            tag_type: "p",
            text: "Follow these three rules and Sageion handles every transition — login, logout, user-switch, route change — without a page reload. [[updateUid()]] is idempotent: calling it twice with the same uid is a safe no-op. [[mount()]] is not: a second call logs a warning and replaces the stored config, but a widget that is already starting or live keeps the first call's credentials. Call it once.",
          },
        ],
      },

      {
        tag_type: "accordion",
        title: "Lifecycle at a glance",
        children: [
          {
            tag_type: "ol",
            items: [
              { tag_type: "li", text: "Load the Sageion bundle [[<script>]] tag once, in your app's HTML shell." },
              { tag_type: "li", text: "Call [[const handle = mount({...})]] once, in your app bootstrap, with your credentials and a route matcher." },
              { tag_type: "li", text: "The SDK calls [[setUp()]] internally. On success it calls [[initialize()]] with the current uid (or anonymous if none)." },
              { tag_type: "li", text: "When the current user changes, call [[handle.updateUid(newUid)]] or [[handle.updateUid(null)]] for logout. The SDK re-runs [[initialize()]] with the new payload." },
              { tag_type: "li", text: "On route changes that no longer match, the SDK tears the widget down. When a route matches again, it re-mounts. You do not call anything." },
              { tag_type: "li", text: "To remove the chat yourself, call [[handle.unmount()]]. Closing or reloading the page needs nothing." },
            ],
          },
        ],
      },

      // ============================================================
      // WHEN TO USE MOUNT VS SETUP
      // ============================================================
      {
        tag_type: "callout",
        type: "info",
        title: "When to use mount() vs. setUp() + initialize()",
        children: [
          {
            tag_type: "p",
            text: "[[mount()]] is the recommended path for 99% of integrations. It is route-aware and handles every lifecycle transition for you.",
          },
          {
            tag_type: "p",
            text: "Use the underlying [[setUp()]] + [[initialize()]] methods directly only if you are building your own route supervisor, or if you have a single-route app (no client-side routing) and want direct control over when [[setUp()]] and [[initialize()]] run. Both paths load the same bundle.",
          },
        ],
      },

      // ============================================================
      // METHODS
      // ============================================================
      {
        tag_type: "accordion",
        title: "Method 1 — mount() (Recommended)",
        children: [
          {
            tag_type: "p",
            text: "[[mount()]] is a route-scoped supervisor over [[setUp()]] + [[initialize()]] + [[teardown()]]. It watches [[history.pushState]] and [[history.replaceState]], and tears down or re-mounts the widget as the route changes. It is the smallest integration surface you can have.",
          },
          {
            tag_type: "code_with_copy",
            code: `const handle = window.sageion_os.mount({
  appId: "your_app_id",
  apiKey: "YOUR_CLIENT_SECRET",
  region: "US",              // "US" or "IN"
  rootId: "sageion-chat-root", // optional: id of a DOM element to mount into
  match: "/support",         // route matcher (see below)
});

// Later, when the user changes. userHash comes from your server: signIdentity(user.id)
// from @sageion/node (see Backend Integration).
handle.updateUid(user ? String(user.id) : null, user ? { userHash: user.user_hash } : undefined);`,
            language: "javascript",
          },
          {
            tag_type: "callout",
            type: "warning",
            title: "Sign the uid on your server, never in the page",
            children: [
              {
                tag_type: "ul",
                items: [
                  { tag_type: "li", text: "A visitor can change any uid your page passes to the widget. Pass [[{ userHash }]] with it, made on your server by [[signIdentity(uid)]] (@sageion/node 0.2.10 or later), so Sageion acts only for users you vouched for." },
                  { tag_type: "li", text: "Never put your REST API key in page JavaScript. Anyone can read it there and act as any of your users. The Client Secret (apiKey) is meant for the page." },
                  { tag_type: "li", text: "[[userHash]] is HMAC-SHA256 of the uid with your REST API key. Send it from day one: by default an unsigned uid is still accepted and only recorded. Once you send hashes, turn on [[Only signed user ids]] in the admin (below)." },
                ],
              },
            ],
          },
          {
            tag_type: "callout",
            type: "info",
            title: "Require signed user ids",
            children: [
              {
                tag_type: "ol",
                items: [
                  { tag_type: "li", text: "On your server, sign the id when a user signs in: [[signIdentity(uid)]] from @sageion/node, or HMAC-SHA256 of the uid with your REST API key, as lowercase hex." },
                  { tag_type: "li", text: "In the page, pass it along: [[handle.updateUid(uid, { userHash })]]." },
                  { tag_type: "li", text: "In the admin, open your app's Credentials page. [[Only signed user ids]] shows how many signed and unsigned checks there were in the last 7 days." },
                  { tag_type: "li", text: "When there are no unsigned ones any more, turn it on. It takes up to 5 minutes. From then on an unsigned or wrongly signed user is asked to sign in again." },
                ],
              },
              {
                tag_type: "p",
                text: "Only the account owner can turn it on or off. Guests are not affected, and a user who proves who they are with a one-time code needs no signature for that session.",
              },
            ],
          },
          {
            tag_type: "callout",
            type: "success",
            title: "The matcher is path-only",
            children: [
              {
                tag_type: "table",
                headers: ["Match", "What it does"],
                rows: [
                  ["\"/\"", "Matches the entire site (any path)."],
                  ["\"/support\"", "Matches /support AND everything under /support/*"],
                  ["\"/foo/*\"", "Matches exactly one path segment after /foo (for /foo and any depth under it, use the bare prefix \"/foo\")"],
                  ["RegExp", "Tested directly against pathname (e.g. /^\\/orders\\/\\d+$/)"],
                  ["Function", "Called with window.location; return true to match"],
                ],
              },
              {
                tag_type: "p",
                text: "Hostname is deliberately NOT matched. The bundle is already host-scoped by the <script> tag that loaded it. Deploying to a different domain is done by deploying a different HTML page with a different config.",
              },
            ],
          },
          {
            tag_type: "callout",
            type: "info",
            title: "Returned handle",
            children: [
              {
                tag_type: "ul",
                items: [
                  { tag_type: "li", text: "[[handle.updateUid(uid)]] — set the current user. Pass null for anonymous / logged out." },
                  { tag_type: "li", text: "[[handle.unmount()]] — tear down the widget and stop watching routes. Rarely needed." },
                  { tag_type: "li", text: "[[handle.isMounted()]] — true if the widget is currently mounted and live." },
                ],
              },
            ],
          },
          {
            tag_type: "callout",
            type: "warning",
            title: "Call mount() exactly once per page load",
            children: [
              {
                tag_type: "ul",
                items: [
                  { tag_type: "li", text: "It is not a per-route or per-navigation call. Client-side route changes are handled by the SDK." },
                  { tag_type: "li", text: "After login or logout, call [[handle.updateUid()]] — never [[mount()]] again." },
                  { tag_type: "li", text: "The only case where [[mount()]] runs again is a full browser reload." },
                ],
              },
            ],
          },
          {
            tag_type: "callout",
            type: "info",
            title: "Draft-mode behaviour",
            children: [
              {
                tag_type: "p",
                text: "If your app has not been published yet in the Sageion dashboard, [[setUp()]] completes without error but deliberately does not mount the widget. The SDK stays in the TEARDOWN state and will re-attempt on the next route dispatch. Publish the app from the dashboard, then reload.",
              },
            ],
          },
        ],
      },
      {
        tag_type: "accordion",
        title: "Method 2 — setUp() + initialize() (Advanced)",
        children: [
          {
            tag_type: "p",
            text: "The low-level methods. Use these only if you are building your own route supervisor or have a single-route app. For most integrations, use [[mount()]] instead.",
          },
          {
            tag_type: "code_with_copy",
            code: `await window.sageion_os.setUp(
  "your_app_id",
  "YOUR_CLIENT_SECRET",
  "US",
  "sageion-chat-root" // optional
);

// Once the user is known:
await window.sageion_os.initialize({ uid: "42" });

// On logout:
await window.sageion_os.initialize({});`,
            language: "javascript",
          },
          {
            tag_type: "table",
            headers: ["Current state", "Call", "What happens"],
            rows: [
              ["Anonymous", "initialize({ uid: \"Alice's id\" })", "Chat opens as Alice."],
              ["Logged in as Alice", "initialize({})", "Alice is logged out; chat stays mounted as anonymous (unless the app is set to hide the chat when logged out)."],
              ["Logged in as Alice", "initialize({ uid: \"Alice's id\" })", "Safe no-op — nothing changes."],
              ["Logged in as Alice", "initialize({ uid: \"Bob's id\" })", "Chat switches to Bob."],
              ["Anonymous", "initialize({})", "Safe no-op."],
            ],
          },
          {
            tag_type: "callout",
            type: "warning",
            title: "If you use these directly, YOU own the lifecycle",
            children: [
              {
                tag_type: "ul",
                items: [
                  { tag_type: "li", text: "Call [[setUp()]] once and await it before any [[initialize()]]." },
                  { tag_type: "li", text: "You must call [[initialize()]] from exactly one place, gated on your auth layer having settled." },
                  { tag_type: "li", text: "The SDK still hides the widget on the paths excluded in your app settings, but there is no [[match]] scoping: call [[teardown()]] and [[setUp()]] yourself if you need it." },
                  { tag_type: "li", text: "You must call [[teardown()]] on route unmount, if your app needs that." },
                ],
              },
            ],
          },
        ],
      },

      // ============================================================
      // STEP 1 — LOAD SCRIPTS
      // ============================================================
      {
        tag_type: "h3",
        text: "1. Load the scripts",
      },
      {
        tag_type: "p",
        text: "Locate your app's root HTML shell (usually [[index.html]] or a base layout template) and insert the Sageion bundle. It includes its own Socket.IO client, so you do not need a separate Socket.IO script. The chat bubble's icon comes from Font Awesome 6: skip that line if your page already loads it. Your app's **Credentials** page has this code ready to copy, with your keys filled in.",
      },
      {
        tag_type: "code_with_copy",
        code: `<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css">
<script src="https://magicchat-core.github.io/prod-ssc-client-cdns/bundle.js"></script>`,
        language: "html",
      },
      {
        tag_type: "callout",
        type: "info",
        title: "On your own server?",
        children: [
          {
            tag_type: "p",
            text: "Use the code on your app's **Credentials** page: the script comes from your own address, not from the one above. See the on-prem guide.",
            link_parts: [{ text: "on-prem guide", link: "/documentation/on-prem/#op_widget" }],
          },
        ],
      },
      {
        tag_type: "callout",
        type: "info",
        title: "The SDK is a global, not an npm package",
        children: [
          {
            tag_type: "p",
            text: "Loading the bundle exposes [[window.sageion_os]]. There is no [[npm install]], no import statement, and no build-time integration.",
          },
        ],
      },
      {
        tag_type: "callout",
        type: "success",
        title: "Optional: custom mount point",
        children: [
          {
            tag_type: "p",
            text: "By default, the chat bubble floats in the bottom-right corner. To anchor it inside a specific container, add an empty element to your markup and pass its id as [[rootId]]:",
          },
          {
            tag_type: "code_with_copy",
            code: `<div id="sageion-chat-root"></div>`,
            language: "html",
          },
        ],
      },

      // ============================================================
      // STEP 2 — FRAMEWORKS
      // ============================================================
      {
        tag_type: "h3",
        text: "2. Pick your framework",
        selector_uid: "v2_code_example", // sidebar "Code Example"
      },
      {
        tag_type: "p",
        text: "Pick your framework from the tabs below. All examples use [[mount()]] because it is the smallest, most robust integration surface.",
      },
      {
        tag_type: "callout",
        type: "info",
        title: "These are examples, not requirements",
        children: [
          {
            tag_type: "p",
            text: "The binding contract is the three rules above — load the script, call [[mount()]] once the user is known, call [[updateUid()]] on every auth change. The code below shows one valid implementation per framework. Place the mount wherever your app already boots (root layout, a dedicated component, a global provider) and call [[updateUid()]] from wherever your app already tracks the current user. The structure is yours; the contract is not negotiable.",
          },
        ],
      },
      {
        tag_type: "tabs",
        items: [
          // ==================== VANILLA JS ====================
          {
            label: "Vanilla JS",
            content: [
              {
                tag_type: "code_with_copy",
                code: `<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css">
<script src="https://magicchat-core.github.io/prod-ssc-client-cdns/bundle.js"></script>

<script>
  (async () => {
    try {
      const handle = window.sageion_os.mount({
        appId: "your_app_id",
        apiKey: "YOUR_CLIENT_SECRET",
        region: "US",
        match: "/",
      });

      // Your own function, not an SDK method. Call it whenever the user changes.
      window.onAuthChanged = (user) => {
        handle.updateUid(user ? String(user.id) : null, user ? { userHash: user.user_hash } : undefined);
      };

      // And once now, with the user your page already knows (or null).
      window.onAuthChanged(window.currentUser || null);
    } catch (err) {
      console.error("[Sageion] mount failed:", err);
    }
  })();
</script>`,
                language: "javascript",
              },
              {
                tag_type: "p",
                text: "**Gotcha:** if your app uses a client-side router, do not call [[mount()]] again on navigation. The SDK watches [[history.pushState]] and [[history.replaceState]] itself.",
              },
            ],
          },

          // ==================== REACT ====================
          {
            label: "React",
            content: [
              {
                tag_type: "code_with_copy",
                code: `import { useEffect, useRef } from "react";
import { useAuth } from "./context/AuthContext";

function App() {
  useSageion();
  return <YourApp />;
}

function useSageion() {
  const { user, loading } = useAuth();
  const handleRef = useRef(null);

  useEffect(() => {
    if (loading) return; // wait until you know who is signed in
    try {
      if (!handleRef.current) {
        handleRef.current = window.sageion_os.mount({
          appId: "your_app_id",
          apiKey: "YOUR_CLIENT_SECRET",
          region: "US",
          match: "/",
        });
      }
      handleRef.current.updateUid(
        user ? String(user.id) : null,
        user ? { userHash: user.user_hash } : undefined
      );
    } catch (err) {
      console.error("[Sageion] failed to start:", err);
    }
  }, [user, loading]);
}`,
                language: "javascript",
              },
              {
                tag_type: "p",
                text: "**Gotcha:** [[handleRef]] makes sure [[mount()]] runs once, also in StrictMode. Don't mount before [[loading]] is false: the chat would start as a guest.",
              },
            ],
          },

          // ==================== NEXT.JS ====================
          {
            label: "Next.js",
            content: [
              {
                tag_type: "code_with_copy",
                code: `// app/layout.jsx
import Script from "next/script";
import { AuthProvider } from "@/context/AuthContext";
import SageionMount from "./SageionMount";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css" />
      </head>
      <body>
        <AuthProvider>
          <SageionMount />
          {children}
        </AuthProvider>
        <Script src="https://magicchat-core.github.io/prod-ssc-client-cdns/bundle.js" strategy="beforeInteractive" />
      </body>
    </html>
  );
}

// app/SageionMount.jsx
"use client";
import { useEffect, useRef } from "react";
import { useAuth } from "@/context/AuthContext";

export default function SageionMount() {
  const handleRef = useRef(null);
  const { user, loading } = useAuth();

  useEffect(() => {
    if (loading || !window.sageion_os) return; // wait until you know who is signed in
    try {
      if (!handleRef.current) {
        handleRef.current = window.sageion_os.mount({
          appId: "your_app_id",
          apiKey: "YOUR_CLIENT_SECRET",
          region: "US",
          match: "/",
        });
      }
      handleRef.current.updateUid(
        user ? String(user.id) : null,
        user ? { userHash: user.user_hash } : undefined
      );
    } catch (err) {
      console.error("[Sageion] failed to start:", err);
    }
  }, [user, loading]);

  return null;
}`,
                language: "javascript",
              },
              {
                tag_type: "p",
                text: "**Gotcha:** [[SageionMount]] uses hooks, so it lives in its own file with [[\"use client\"]] at the top; the root layout stays a server component and just renders it. If your app has both a public and an authenticated layout group, mount here in the root layout once — do not mount in each group, or [[mount()]] will warn and the result depends on timing.",
              },
            ],
          },

          // ==================== VUE ====================
          {
            label: "Vue",
            content: [
              {
                tag_type: "code_with_copy",
                code: `<!-- src/App.vue -->
<script setup>
import { onMounted, watch } from "vue";
import { useAuthStore } from "./stores/auth";

const auth = useAuthStore();
let handle = null;

function syncUser() {
  if (auth.loading) return; // wait until you know who is signed in
  try {
    if (!handle) {
      handle = window.sageion_os.mount({
        appId: "your_app_id",
        apiKey: "YOUR_CLIENT_SECRET",
        region: "US",
        match: "/",
      });
    }
    handle.updateUid(
      auth.user ? String(auth.user.id) : null,
      auth.user ? { userHash: auth.user.user_hash } : undefined
    );
  } catch (err) {
    console.error("[Sageion] failed to start:", err);
  }
}

onMounted(syncUser);
watch(() => [auth.user, auth.loading], syncUser);
</script>
<template><router-view /></template>`,
                language: "javascript",
              },
              {
                tag_type: "p",
                text: "**Gotcha:** [[handle]] is a plain variable, not a [[ref()]]: nothing in the template depends on it, so it does not need to be reactive. [[syncUser()]] starts the chat once the signed-in user is known, and runs again on every change.",
              },
            ],
          },

          // ==================== DJANGO ====================
          {
            label: "Django",
            content: [
              {
                tag_type: "code_with_copy",
                code: `<!-- templates/base.html -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css">
<script src="https://magicchat-core.github.io/prod-ssc-client-cdns/bundle.js"></script>

<script>
  (async () => {
    try {
      const handle = window.sageion_os.mount({
        appId: "your_app_id",
        apiKey: "YOUR_CLIENT_SECRET",
        region: "US",
        match: "/",
      });

      // Printed by the server: who is signed in on this page.
      {% if user.is_authenticated %}
      handle.updateUid("{{ user.pk }}", { userHash: "{{ sageion_user_hash }}" });
      {% endif %}
    } catch (err) {
      console.error("[Sageion] mount failed:", err);
    }
  })();
</script>`,
                language: "html",
              },
              {
                tag_type: "p",
                text: "[[sageion_user_hash]] is made in your view or context processor: [[hmac.new(REST_API_KEY.encode(), str(user.pk).encode(), hashlib.sha256).hexdigest()]]. Each page load runs [[mount()]] again; that is fine and expected.",
              },
            ],
          },

          // ==================== RAILS ====================
          {
            label: "Rails",
            content: [
              {
                tag_type: "code_with_copy",
                code: `<!-- app/views/layouts/application.html.erb -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css">
<script src="https://magicchat-core.github.io/prod-ssc-client-cdns/bundle.js"></script>

<script>
  (async () => {
    try {
      const handle = window.sageion_os.mount({
        appId: "your_app_id",
        apiKey: "YOUR_CLIENT_SECRET",
        region: "US",
        match: "/",
      });

      // Printed by the server: who is signed in on this page.
      <% if current_user %>
      handle.updateUid("<%= current_user.id %>", { userHash: "<%= OpenSSL::HMAC.hexdigest('SHA256', ENV['SAGEION_REST_API_KEY'], current_user.id.to_s) %>" });
      <% end %>
    } catch (err) {
      console.error("[Sageion] mount failed:", err);
    }
  })();
</script>`,
                language: "html",
              },
              {
                tag_type: "p",
                text: "**Gotcha:** Turbo Drive replaces the page body when people navigate, which can remove the chat bubble. Use full page loads on pages with the chat: add [[data-turbo=\"false\"]] to the body tag.",
              },
            ],
          },

          // ==================== LARAVEL ====================
          {
            label: "Laravel",
            content: [
              {
                tag_type: "code_with_copy",
                code: `{{-- resources/views/layouts/app.blade.php --}}
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css">
<script src="https://magicchat-core.github.io/prod-ssc-client-cdns/bundle.js"></script>

<script>
  (async () => {
    try {
      const handle = window.sageion_os.mount({
        appId: "your_app_id",
        apiKey: "YOUR_CLIENT_SECRET",
        region: "US",
        match: "/",
      });

      // Printed by the server: who is signed in on this page.
      @auth
      handle.updateUid("{{ auth()->id() }}", { userHash: "{{ hash_hmac('sha256', (string) auth()->id(), config('services.sageion.rest_api_key')) }}" });
      @endauth
    } catch (err) {
      console.error("[Sageion] mount failed:", err);
    }
  })();
</script>`,
                language: "html",
              },
              {
                tag_type: "p",
                text: "**Gotcha:** Livewire's [[wire:navigate]] replaces the page body, which can remove the chat bubble: use normal links on pages with the chat. With Inertia, page changes are fine. Keep [[mount()]] in the layout, not in a component.",
              },
            ],
          },
        ],
      },

      // ============================================================
      // COMMON MISTAKES
      // ============================================================
      {
        tag_type: "h3",
        text: "Troubleshooting",
      },
      {
        tag_type: "p",
        text: "If something looks wrong, first open your browser console and look for warnings and errors that mention [[Sageion]] or [[sageion:mount]]. These are the most frequent issues users hit during integration:",
      },
      {
        tag_type: "accordion",
        title: "❌ An error popup appears immediately mentioning api_key or app_id",
        children: [
          {
            tag_type: "p",
            text: "**Cause:** The credentials you passed to [[mount()]] do not match this app.",
          },
          {
            tag_type: "p",
            text: "**Fix:** Double-check both values against your app's Credentials tab, then click **Reset Settings** in the popup (it clears the SDK's cached settings and reloads the page).",
          },
        ],
      },
      {
        tag_type: "accordion",
        title: "❌ An error popup mentions the current domain is not authorized",
        children: [
          {
            tag_type: "p",
            text: "**Cause:** Your hostname is not in this app's list of allowed websites.",
          },
          {
            tag_type: "p",
            text: "**Fix:** Add the domain in your app's **Allowed websites** page (or ask whoever manages the app), then reload.",
          },
        ],
      },
      {
        tag_type: "accordion",
        title: "❌ The console says initialize ran before setUp",
        children: [
          {
            tag_type: "p",
            text: "**Cause:** You are using the low-level [[setUp()]] + [[initialize()]] methods directly and called them out of order, or from separate scripts.",
          },
          {
            tag_type: "p",
            text: "**Fix:** Switch to [[mount()]] — it handles the order for you. If you must use the low-level methods, bridge them with a shared promise.",
          },
        ],
      },
      {
        tag_type: "accordion",
        title: "❌ The chat bubble never appears",
        children: [
          {
            tag_type: "p",
            text: "**Cause:** setup failed (look for [[[sageion:mount] bringLive failed]] in the console, often a missing [[region]]), the app is still a draft (not live yet), the scripts never loaded, or your route matcher does not match the current path.",
          },
          {
            tag_type: "p",
            text: "**Fix:** Check the console for errors. Confirm the bundle script tag is present and the app is live. Confirm your [[match]] value matches [[window.location.pathname]] (remember: [[\"/\"]] matches everything).",
          },
        ],
      },
      {
        tag_type: "accordion",
        title: "❌ After login or logout, the chat still shows the previous user",
        children: [
          {
            tag_type: "p",
            text: "**Cause:** You never called [[handle.updateUid()]] on the auth change.",
          },
          {
            tag_type: "p",
            text: "**Fix:** Call [[handle.updateUid(uid)]] (or [[handle.updateUid(null)]] for logout) whenever your auth state changes. A single effect watching your auth store covers every case.",
          },
        ],
      },
      {
        tag_type: "accordion",
        title: "❌ The chat starts as a guest although the user is signed in",
        children: [
          {
            tag_type: "p",
            text: "**Cause:** [[mount()]] ran before your app knew who was signed in, so the chat started as a guest.",
          },
          {
            tag_type: "p",
            text: "**Fix:** Wait for your auth layer's [[loading === false]], then call [[mount()]] and [[handle.updateUid()]] together, as in the samples above.",
          },
        ],
      },
      {
        tag_type: "accordion",
        title: "❌ mount() called while another config is active",
        children: [
          {
            tag_type: "p",
            text: "**Cause:** You called [[mount()]] more than once on the same page load. The SDK warns about this because only one app can be mounted per page load. The widget that is already starting or live keeps the first call's credentials, so do not rely on either call winning.",
          },
          {
            tag_type: "p",
            text: "**Fix:** Call [[mount()]] exactly once, in your app bootstrap. For multiple apps on different routes, deploy separate pages (or separate bundles) that each call [[mount()]] once with the right [[match]].",
          },
        ],
      },

      // ============================================================
      // FRAMEWORKS NOT LISTED
      // ============================================================
      {
        tag_type: "accordion",
        title: "Frameworks not listed (Solid, Phoenix, Gatsby, etc.)",
        children: [
          {
            tag_type: "p",
            text: "Sageion attaches to [[window]] and never touches your framework's rendering. If your framework is not in the tabs above, pick whichever of these is closest:",
          },
          {
            tag_type: "ul",
            items: [
              { tag_type: "li", text: "[[Solid]], [[Preact]], [[Lit]] — use the React pattern." },
              { tag_type: "li", text: "[[Phoenix]] (Elixir) — use the Django or Rails pattern." },
              { tag_type: "li", text: "[[Hugo]], [[Jekyll]], [[Eleventy]] — static site generators; use the Vanilla JS pattern and place scripts in your base layout." },
              { tag_type: "li", text: "[[Gatsby]] — use the React pattern; add the scripts to [[gatsby-ssr.js]]." },
            ],
          },
        ],
      },
    ],
  },
];
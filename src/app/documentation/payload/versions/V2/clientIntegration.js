// clientIntegration.js
export const clientIntegration = [
  {
    tag_type: "div",
    children: [
      {
        tag_type: "h2",
        text: "Client Integration",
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
            text: "Call [[mount({ appId, apiKey, region, match })]] once per page load. Then call [[updateUid(uid)]] whenever the current user changes — logged in, logged out, or switched. That's the entire contract.",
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
              { tag_type: "li", text: "Load the Socket.IO and Sageion bundle scripts once, in your app's HTML shell. Order matters: Socket.IO first, Sageion bundle second." },
              { tag_type: "li", text: "Call [[mount(...)]] exactly once, in your app's bootstrap. It handles [[setUp()]] and [[initialize()]] internally, in the right order, with the right state." },
              { tag_type: "li", text: "When the current user changes, call [[handle.updateUid(uid)]]. Never call [[mount()]] again — one mount per page load." },
            ],
          },
          {
            tag_type: "p",
            text: "Follow these three rules and Sageion handles every transition — login, logout, user-switch, token refresh, route change — without a page reload. [[updateUid()]] is idempotent: calling it twice with the same uid is a safe no-op. [[mount()]] is not idempotent in the same way — a second call logs a warning and only the last call's config wins.",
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
              { tag_type: "li", text: "Load the Socket.IO and Sageion bundle [[<script>]] tags once, in your app's HTML shell." },
              { tag_type: "li", text: "Call [[const handle = mount({...})]] once, in your app bootstrap, with your credentials and a route matcher." },
              { tag_type: "li", text: "The SDK calls [[setUp()]] internally. On success it calls [[initialize()]] with the current uid (or anonymous if none)." },
              { tag_type: "li", text: "When the current user changes, call [[handle.updateUid(newUid)]] or [[handle.updateUid(null)]] for logout. The SDK re-runs [[initialize()]] with the new payload." },
              { tag_type: "li", text: "On route changes that no longer match, the SDK tears the widget down. When a route matches again, it re-mounts. You do not call anything." },
              { tag_type: "li", text: "On page unload (rare), call [[handle.unmount()]] to tear down cleanly. Optional — the SDK handles it on [[beforeunload]]." },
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
            text: "[[mount()]] is the recommended path for 99% of integrations. It is route-aware, idempotent, and handles every lifecycle transition for you.",
          },
          {
            tag_type: "p",
            text: "Use the underlying [[setUp()]] + [[initialize()]] methods directly only if you are building your own route supervisor, or if you have a single-route app (no client-side routing) and want the smallest possible bundle surface. Both paths use the exact same SDK internals.",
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
  apiKey: "YOUR_API_KEY",
  region: "US",              // "US" or "IN"
  rootId: "sageion-chat-root", // optional: id of a DOM element to mount into
  match: "/support",         // route matcher (see below)
});

// Later, when the user changes:
handle.updateUid(user ? String(user.id) : null);`,
            language: "javascript",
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
                  ["\"/foo/*\"", "Matches exactly one path segment after /foo"],
                  ["\"/foo/**\"", "Matches /foo AND any depth under it"],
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
                  { tag_type: "li", text: "[[handle.unmount()]] — tear down the widget and stop watching routes. Rarely needed (the SDK handles page unload)." },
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
  "YOUR_API_KEY",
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
              ["Logged in as Alice", "initialize({})", "Alice is logged out; chat stays mounted as anonymous."],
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
                  { tag_type: "li", text: "You must call [[setUp()]] once, awaited, before any [[initialize()]]." },
                  { tag_type: "li", text: "You must call [[initialize()]] from exactly one place, gated on your auth layer having settled." },
                  { tag_type: "li", text: "You must handle route changes yourself — the SDK does not do it on this path." },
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
        text: "Locate your app's root HTML shell (usually [[index.html]] or a base layout template) and insert the following scripts. Socket.IO must load before the Sageion bundle.",
      },
      {
        tag_type: "code_with_copy",
        code: `<script src="https://cdn.socket.io/4.1.2/socket.io.min.js"></script>
<script src="https://magicchat-core.github.io/prod-ssc-client-cdns/bundle.js"></script>`,
        language: "html",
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
            text: "The binding contract is the three rules above — load scripts in order, call [[mount()]] once, call [[updateUid()]] on every auth change. The code below shows one valid implementation per framework. Place the mount wherever your app already boots (root layout, a dedicated component, a global provider) and call [[updateUid()]] from wherever your app already tracks the current user. The structure is yours; the contract is not negotiable.",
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
                code: `<script src="https://cdn.socket.io/4.1.2/socket.io.min.js"></script>
<script src="https://magicchat-core.github.io/prod-ssc-client-cdns/bundle.js"></script>

<script>
  (async () => {
    try {
      const handle = window.sageion_os.mount({
        appId: "your_app_id",
        apiKey: "YOUR_API_KEY",
        region: "US",
        match: "/",
      });

      // window.onAuthChanged is your own global, not an SDK method.
      // Call it from wherever your app already tracks the current user.
      window.onAuthChanged = (user) => {
        handle.updateUid(user ? String(user.id) : null);
      };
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
  const handleRef = useRef(null);
  const bootedRef = useRef(false);

  useEffect(() => {
    if (bootedRef.current) return;
    bootedRef.current = true;

    (async () => {
      try {
        handleRef.current = window.sageion_os.mount({
          appId: "your_app_id",
          apiKey: "YOUR_API_KEY",
          region: "US",
          match: "/",
        });
      } catch (err) {
        console.error("[Sageion] mount failed:", err);
      }
    })();
  }, []);

  useSageionUserSync(handleRef);
  return <YourApp />;
}

function useSageionUserSync(handleRef) {
  const { user, loading } = useAuth();

  useEffect(() => {
    if (loading) return;
    const handle = handleRef.current;
    if (!handle) return;
    try {
      handle.updateUid(user ? String(user.id) : null);
    } catch (err) {
      console.error("[Sageion] updateUid failed:", err);
    }
  }, [user, loading]);
}`,
                language: "javascript",
              },
              {
                tag_type: "p",
                text: "**Gotcha:** the [[bootedRef]] guard is optional — [[mount()]] itself warns and refuses a second config. Keep it if you use StrictMode (React 18 dev) so the mount is genuinely called once, not twice.",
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
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { useEffect, useRef } from "react";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <SageionMount />
          {children}
        </AuthProvider>
        <Script src="https://cdn.socket.io/4.1.2/socket.io.min.js" strategy="beforeInteractive" />
        <Script src="https://magicchat-core.github.io/prod-ssc-client-cdns/bundle.js" strategy="beforeInteractive" />
      </body>
    </html>
  );
}

function SageionMount() {
  const handleRef = useRef(null);
  const bootedRef = useRef(false);
  const { user, loading } = useAuth();

  useEffect(() => {
    if (bootedRef.current) return;
    bootedRef.current = true;
    if (typeof window === "undefined" || !window.sageion_os) return;

    try {
      handleRef.current = window.sageion_os.mount({
        appId: "your_app_id",
        apiKey: "YOUR_API_KEY",
        region: "US",
        match: "/",
      });
    } catch (err) {
      console.error("[Sageion] mount failed:", err);
    }
  }, []);

  useEffect(() => {
    if (loading) return;
    if (!handleRef.current) return;
    handleRef.current.updateUid(user ? String(user.id) : null);
  }, [user, loading]);

  return null;
}`,
                language: "javascript",
              },
              {
                tag_type: "p",
                text: "**Gotcha:** the [[SageionMount]] component must be a client component. If you extract it into its own file, add [[\"use client\"]] at the top. If your app has both a public and an authenticated layout group, mount here in the root layout once — do not mount in each group, or [[mount()]] will warn and only the last call will win.",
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

onMounted(async () => {
  try {
    handle = window.sageion_os.mount({
      appId: "your_app_id",
      apiKey: "YOUR_API_KEY",
      region: "US",
      match: "/",
    });
  } catch (err) {
    console.error("[Sageion] mount failed:", err);
  }
});

watch(
  () => [auth.user, auth.loading],
  ([user, loading]) => {
    if (loading) return;
    if (!handle) return;
    handle.updateUid(user ? String(user.id) : null);
  }
);
</script>
<template><router-view /></template>`,
                language: "javascript",
              },
              {
                tag_type: "p",
                text: "**Gotcha:** [[let handle]] at the top of [[<script setup>]] is intentional — [[handle]] must survive component re-renders, so it cannot be [[ref()]] that gets reset by hot reload. If you use Pinia, you can also stash it on a store, but a plain module-scoped [[let]] is sufficient.",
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
<script src="https://cdn.socket.io/4.1.2/socket.io.min.js"></script>
<script src="https://magicchat-core.github.io/prod-ssc-client-cdns/bundle.js"></script>

<script>
  (async () => {
    try {
      const handle = window.sageion_os.mount({
        appId: "your_app_id",
        apiKey: "YOUR_API_KEY",
        region: "US",
        match: "/",
      });

      // window.onAuthChanged is your own global, not an SDK method.
      window.onAuthChanged = (user) => {
        handle.updateUid(user ? String(user.id) : null);
      };
    } catch (err) {
      console.error("[Sageion] mount failed:", err);
    }
  })();
</script>`,
                language: "html",
              },
              {
                tag_type: "p",
                text: "**Gotcha:** if your Django app is full-page-reload (classic MPA), each navigation reloads the page and the mount re-runs. That is fine — [[mount()]] is built for this. Do not try to preserve [[handle]] across reloads; it is not possible and not needed.",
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
<script src="https://cdn.socket.io/4.1.2/socket.io.min.js"></script>
<script src="https://magicchat-core.github.io/prod-ssc-client-cdns/bundle.js"></script>

<script>
  (async () => {
    try {
      const handle = window.sageion_os.mount({
        appId: "your_app_id",
        apiKey: "YOUR_API_KEY",
        region: "US",
        match: "/",
      });

      window.onAuthChanged = (user) => {
        handle.updateUid(user ? String(user.id) : null);
      };
    } catch (err) {
      console.error("[Sageion] mount failed:", err);
    }
  })();
</script>`,
                language: "html",
              },
              {
                tag_type: "p",
                text: "**Gotcha:** if your Rails app uses Turbolinks or Turbo Drive, page navigations do not do a full reload — the SDK's route watcher will handle that. In that case [[mount()]] runs once at initial page load and never again, which is exactly right.",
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
<script src="https://cdn.socket.io/4.1.2/socket.io.min.js"></script>
<script src="https://magicchat-core.github.io/prod-ssc-client-cdns/bundle.js"></script>

<script>
  (async () => {
    try {
      const handle = window.sageion_os.mount({
        appId: "your_app_id",
        apiKey: "YOUR_API_KEY",
        region: "US",
        match: "/",
      });

      window.onAuthChanged = (user) => {
        handle.updateUid(user ? String(user.id) : null);
      };
    } catch (err) {
      console.error("[Sageion] mount failed:", err);
    }
  })();
</script>`,
                language: "html",
              },
              {
                tag_type: "p",
                text: "**Gotcha:** if you use Livewire or Inertia, page changes are client-side and the SDK's route watcher handles them. The mount still happens once at initial page load. Do not call [[mount()]] from a Livewire component or Inertia page — it belongs in the layout, once.",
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
        text: "If something looks wrong, first open your browser console — the SDK logs a step-by-step trace you can follow. These are the most frequent issues users hit during integration:",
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
            text: "**Fix:** Double-check both values against your app's settings, then click Reset Settings in the popup and reload.",
          },
        ],
      },
      {
        tag_type: "accordion",
        title: "❌ An error popup mentions the current domain is not authorized",
        children: [
          {
            tag_type: "p",
            text: "**Cause:** Your hostname is not in this app's allowed domains.",
          },
          {
            tag_type: "p",
            text: "**Fix:** Ask your Sageion admin to add the domain, then reload.",
          },
        ],
      },
      {
        tag_type: "accordion",
        title: "❌ An error popup mentions initialize ran before setUp could finish",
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
            text: "**Cause:** [[mount()]] threw an error and the widget was never created, or the scripts never loaded, or your route matcher does not match the current path.",
          },
          {
            tag_type: "p",
            text: "**Fix:** Check the console for errors. Confirm both script tags are present. Confirm your [[match]] value matches [[window.location.pathname]] (remember: [[\"/\"]] matches everything).",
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
        title: "❌ The widget briefly shows anonymous then flickers to authenticated",
        children: [
          {
            tag_type: "p",
            text: "**Cause:** You called [[handle.updateUid()]] with [[null]] before auth resolved, then with the real uid after.",
          },
          {
            tag_type: "p",
            text: "**Fix:** Gate [[handle.updateUid()]] on your auth layer's [[loading === false]] state. Only call it once the current user is known.",
          },
        ],
      },
      {
        tag_type: "accordion",
        title: "❌ mount() called while another config is active",
        children: [
          {
            tag_type: "p",
            text: "**Cause:** You called [[mount()]] more than once on the same page load. The SDK warns about this because only one app can be mounted per page load — the last call wins.",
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
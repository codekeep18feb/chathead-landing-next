// How to get an account, as the first thing on the page for people who skim (LAND-120): both docs pages use it.
// The order is the product's own (AuthHandler register_interest with automatic approval): form, email link, password.
const SIGN_UP = [
  {
    title: "Sign up with your company email",
    text: "Gmail, Yahoo and similar addresses are not accepted.",
    button: { text: "Open the sign-up page", href: "https://admin.sageion.com/signup" },
  },
  {
    title: "Open the email we send you and click the link",
    text: "Nothing there? Look in your spam folder.",
  },
  {
    title: "Choose a workspace ID and a password",
    text: "Now your account exists, and you can sign in.",
  },
];

export const signUpSteps = (kind) =>
  kind === "onprem"
    ? {
        tag_type: "first_steps",
        selector_uid: "op_licence",
        title: "Do this first: get your free licence key",
        text: "The installer can't download anything without it.",
        items: [
          ...SIGN_UP,
          {
            title: "Open Try on-prem and press Copy key",
            text: "The key starts with SGL1 and is free for 30 days. The installer asks for it.",
            button: { text: "Open Try on-prem", href: "https://admin.sageion.com/try_onprem" },
          },
        ],
        skip: "Already have an account that you own? Go straight to step 4.",
      }
    : {
        tag_type: "first_steps",
        title: "Do this first: get your account",
        text: "It takes 3 steps and no card.",
        items: SIGN_UP,
        skip: "Already have an account?",
        skipLink: { text: "Sign in", href: "https://admin.sageion.com/login" },
      };

// The switch at the top of both docs pages: Sageion Cloud (/documentation/) or your own server
// (/documentation/on-prem/). Each page holds only its own setup steps, so nobody has to sort them out.
export const hostingSwitch = (current) => ({
  tag_type: "hosting_switch",
  current,
  items: [
    { key: "cloud", title: "Sageion Cloud", text: "We run it. Nothing to install: you sign up and connect your app.", href: "/documentation/" },
    { key: "onprem", title: "Your own server", text: "You install it on Linux, or try it on Windows, and it runs on your network.", href: "/documentation/on-prem/" },
  ],
});

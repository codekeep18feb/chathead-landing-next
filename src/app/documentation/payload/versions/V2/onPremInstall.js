// Running Sageion on the customer's own server. Facts are from the install's README and install.sh
// (lambda_runtime/onprem/bundle); the commands here were run on a real install.
const code = (text) => ({ tag_type: "code_with_copy", language: "bash", code: text });
const p = (text) => ({ tag_type: "p", text });

export const onPremInstall = [
  {
    tag_type: "h2",
    text: "Run Sageion on Your Own Server",
    summary: "Install it, sign up as the owner, back it up and update it.",
    selector_uid: "v2_on_prem",
  },
  p("Everything runs on one Linux server with Docker. You get your own admin panel at your own address, and your accounts, apps and chats are kept on that server, separate from Sageion Cloud."),

  { tag_type: "h3", text: "What you need", selector_uid: "v2_on_prem_needs" },
  {
    tag_type: "ul",
    items: [
      { text: "A Linux server (amd64 or arm64) with **Docker 24+**, **Compose 2.24+** and `openssl`." },
      { text: "At least **4 CPU cores, 8 GB of memory and 30 GB of disk**. The local AI model needs another 2.5 GB of disk and is happier with more memory." },
      { text: "The address people will open: a domain that points at the server, or the server's IP." },
      { text: "A **licence key**. In Sageion Cloud, the account owner opens **Try on-prem** and gets one that is free for 30 days." },
      { text: "**Download access** to the images: an access token and the version to install. Ask us through the contact page." },
      { text: "An **SMTP account** for email. The first owner confirms their address through an emailed link." },
    ],
  },

  { tag_type: "h3", text: "Install it", selector_uid: "v2_on_prem_install" },
  {
    tag_type: "steps",
    items: [
      {
        title: "Download the setup files",
        content: [
          p("Paste your access token when Docker asks for a password. Replace `<version>` with the version we gave you."),
          code(`docker login -u sageion
mkdir sageion && cd sageion
docker run --rm -v "$PWD:/out" sageion/sageion-onprem:bundle-<version>`),
        ],
      },
      {
        title: "Run the installer",
        content: [
          p("It asks for your address and AI model, then creates the passwords, keys and certificate. The settings are saved in `.env`."),
          code(`./install.sh`),
          p("Choose **local** to run the AI on this server, so guests' questions stay on it. With **openai** or **mistral** those questions go to that provider, using your key."),
        ],
      },
      {
        title: "Set up email",
        content: [
          p("Fill in `SMTPSERVER`, `SMTPPORT`, `SMTPUSERNAME`, `SMTPPASSWORD` and `SAGEION_MAIL_FROM` in `.env`. Only trying it out? Keep every email on the server instead, and read it at `http://localhost:8025` on that machine:"),
          code(`./install.sh test-mail on`),
          p("Run `./install.sh test-mail off` before real use."),
        ],
      },
      {
        title: "Start it",
        content: [
          code(`docker compose up -d
docker compose ps`),
          p("Give it a minute or two. It's ready when the services say **healthy**."),
        ],
      },
      {
        title: "Sign up as the owner",
        content: [
          p("Open `https://<your address>`, sign up and paste your licence key. That first account becomes the **install owner**: it manages the licence, the AI models and who else may sign up. Accounts from Sageion Cloud don't exist here, so this is a new sign-up."),
        ],
      },
    ],
  },
  {
    tag_type: "callout",
    type: "info",
    title: "The browser warns about the certificate?",
    children: [
      p("With an IP or a private name, the installer makes its own certificate. Install `tls/ca.pem` as a trusted root on the computers that open the admin panel or a page with the widget. To use your own certificate, put `fullchain.pem` and `privkey.pem` in `tls/` before you run the installer. For a public domain, set `SAGEION_ACME_EMAIL` in `.env` to get one from Let's Encrypt."),
    ],
  },

  { tag_type: "h3", text: "Change the licence", selector_uid: "v2_on_prem_licence" },
  p("Moving from a trial to a full licence doesn't need a new install, and you keep everything you set up. Sign in as the install owner, open **Install & Licence** (`/admin/install`) and upload the new key. Other accounts can't change it."),

  { tag_type: "h3", text: "Change a setting", selector_uid: "v2_on_prem_settings" },
  p("The install owner picks AI models, cloud connectors and the sign-up policy in **Install & Licence**. The rest is in `.env`; after changing it, run:"),
  code(`docker compose up -d`),
  {
    tag_type: "ul",
    items: [
      { text: "`SAGEION_NO_EGRESS`: `on` (the default with the local model): AI steps stay on your network unless the install owner lets one out. `strict`: no AI step and no cloud connector can leave." },
      { text: "`SAGEION_EGRESS_HOSTS`: Your own APIs at a public address that skills may call while `SAGEION_NO_EGRESS` is `on`, for example `crm.example.com`." },
      { text: "`SAGEION_OUTBOUND_ALLOW_CIDRS`: Your own APIs at a private address, for example `192.168.1.50/32`. Skills can't call private addresses until you list them." },
    ],
  },
  p("If your policy says no data may leave, block outbound internet at your network firewall too."),

  { tag_type: "h3", text: "Back it up", selector_uid: "v2_on_prem_backup" },
  p("The data is in Docker volumes. Stop the install, copy the volumes and settings, and start it again. Run this in the install's folder; if that folder isn't called `sageion`, use its name after `project=`."),
  code(`mkdir -p backup && chmod 700 backup
docker compose stop
for v in $(docker volume ls -q --filter label=com.docker.compose.project=sageion); do
  docker run --rm -v "$v:/data:ro" -v "$PWD/backup:/backup" alpine tar czf "/backup/$v.tgz" -C /data .
done
cp -r .env tls backup/
docker compose start`),
  {
    tag_type: "callout",
    type: "warning",
    title: "Keep the backup somewhere safe, off this server",
    children: [
      p("It holds your data and `.env`, with every password. `SAGEION_SECRETS_KEY` in that file unlocks the saved connector tokens and signing keys, so a restored database can't read them without it."),
    ],
  },

  { tag_type: "h3", text: "Update to a new version", selector_uid: "v2_on_prem_update" },
  p("Take a backup first. Your settings, certificates and data stay. Replace `<version>` in both places."),
  code(`docker run --rm -v "$PWD:/out" sageion/sageion-onprem:bundle-<version>
sed -i 's/^SAGEION_VERSION=.*/SAGEION_VERSION=<version>/' .env
./install.sh -y
docker compose pull && docker compose up -d --remove-orphans`),

  { tag_type: "h3", text: "If something isn't right", selector_uid: "v2_on_prem_help" },
  {
    tag_type: "table",
    headers: ["What you see", "What to do"],
    rows: [
      ["A service isn't healthy", "Run `docker compose ps` to find it, then `docker compose logs <service>` to read why."],
      ["The confirmation email doesn't come", "Check the `SMTP` settings in `.env`, then run `docker compose up -d`. With test mail on, look at `http://localhost:8025`."],
      ["A skill can't reach your API", "List its address in `SAGEION_EGRESS_HOSTS` (public) or `SAGEION_OUTBOUND_ALLOW_CIDRS` (private). Never use `localhost`: use the machine's network address."],
      ["AI answers are slow", "The local model runs on the processor, which is fine for a trial but slow for busy chats. For production, use a model server with a GPU or your own provider key."],
      ["The certificate is about to expire", "`./install.sh check-cert` warns you 21 days ahead; run it daily from cron. Renew a Let's Encrypt one with `./install.sh renew-cert`."],
    ],
  },
  p("The `README.md` in the install's folder covers the rest: your own Postgres, your own model server and air-gapped servers."),
];

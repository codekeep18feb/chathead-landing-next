// /documentation/on-prem/: the whole path for someone running Sageion on their own server. What is the
// same in Sageion Cloud (building skills, the widget's methods) stays in /documentation/ and is linked.
// Facts are from the install's README and install.sh (lambda_runtime/onprem/bundle); commands were run
// on a real install.
import { hostingSwitch } from "../hostingSwitch.js";
import { signUpSteps } from "../signUpSteps.js";

// The public package that holds the setup files, on Docker Hub (RUN-42).
const INSTALLER = "sageion/sageion-installer";

const code = (text, language = "bash") => ({ tag_type: "code_with_copy", language, code: text });
const p = (text, link_parts) => ({ tag_type: "p", text, ...(link_parts ? { link_parts } : {}) });
const h2 = (text, summary, selector_uid) => ({ tag_type: "h2", text, summary, selector_uid });
const h3 = (text, selector_uid) => ({ tag_type: "h3", text, selector_uid });
const ul = (...items) => ({ tag_type: "ul", items: items.map((text) => ({ text })) });
const note = (type, title, ...children) => ({ tag_type: "callout", type, title, children });

export const onPrem = [
  { tag_type: "h1", text: "Sageion on your own server" },
  p("Install the whole platform on one Linux server with Docker, or try it on a Windows computer first. You get your own admin panel at your own address, and your accounts, apps and chats are kept on that server."),
  hostingSwitch("onprem"),
  signUpSteps("onprem"),

  h2("What's different from Sageion Cloud", "The setup differs. Building your agent doesn't.", "op_differences"),
  {
    tag_type: "table",
    headers: ["", "Sageion Cloud", "Your own server"],
    rows: [
      ["**To begin**", "Sign up", "Sign up, copy your free licence key, then install"],
      ["**Admin panel**", "admin.sageion.com", "Your own address"],
      ["**Accounts**", "Your Sageion account", "New accounts that exist only on your server"],
      ["**Apps and skills**", "Built in the cloud", "Built on your server, or brought over from the cloud with a setup file"],
      ["**Chat widget**", "Loaded from Sageion", "Loaded from your server"],
      ["**Results from your back end**", "Sent to Sageion", "Sent to your server"],
      ["**Your APIs**", "Need a public address", "Can be private, once you allow them"],
      ["**AI**", "Included", "A local model, your own model server or your provider key"],
      ["**Email, backups and updates**", "We do it", "You do it"],
    ],
  },
  p("Skills, API Configs, chains and the widget's methods work the same in both places. Follow this page to get set up, then use the shared guide to build your agent.", [{ text: "shared guide", link: "/documentation/#v2_ai_chat" }]),

  h2("1. Before you start", "A server, an address and a licence.", "op_needs"),
  ul(
    "A Linux server (amd64 or arm64), with **Docker 24+**, **Compose 2.24+**, `openssl` and `curl`. A Windows computer is fine for building and testing: its own steps are just below.",
    "At least **4 CPU cores, 8 GB of memory and 30 GB of disk**. The local AI model needs another 2.5 GB of disk and is happier with more memory.",
    "The address people will open: a domain that points at the server, or the server's IP.",
    "A **licence key**, free for 30 days. The steps are at the top of this page. Without it the software can't be downloaded.",
    "An **SMTP account** for email. Only trying it out? You don't need one: answer `test` when the installer asks about email."
  ),

  h3("On a Windows computer? Do this first", "op_windows"),
  p("Sageion runs inside Ubuntu, which Windows can run for you. Prepare that once, and the install steps below are the same for everyone. On Linux, skip to section 2."),
  {
    tag_type: "steps",
    items: [
      {
        title: "Install Ubuntu",
        content: [
          p("Open PowerShell as administrator, run this and restart the computer. Then open **Ubuntu** from the Start menu and choose a user name and password. You need Windows 11, or Windows 10 version 2004 or newer."),
          code(`wsl --install`),
        ],
      },
      {
        title: "Install Docker Desktop",
        content: [
          p("In its settings, turn on **General → Use WSL 2 based engine**, turn on Ubuntu under **Resources → WSL Integration**, and click **Apply**."),
          note("warning", "Docker must be the one inside Ubuntu",
            p("Open a new Ubuntu window and run this. It must print `linux`:"),
            code(`docker version --format '{{.Client.Os}}'`),
            p("It prints `windows`? Then the install will fail. Turn on Ubuntu under **Resources → WSL Integration**, click **Apply**, open a new Ubuntu window and check again. Ubuntu isn't in that list? First run `wsl --set-version Ubuntu 2` in PowerShell.")
          ),
          p("Docker Desktop needs a paid plan in companies with more than 250 employees or $10 million in yearly revenue."),
        ],
      },
      {
        title: "16 GB of memory or less? Give Ubuntu more",
        content: [
          p("It gets half of the computer's memory, too little for the local AI model. Create the file `C:\\Users\\<you>\\.wslconfig` with these lines, run `wsl --shutdown` in PowerShell and start Docker Desktop again."),
          code(`[wsl2]
memory=12GB`),
        ],
      },
      {
        title: "Go on with section 2, in the Ubuntu window",
        content: [
          ul(
            "Type every command in **Ubuntu**, not in PowerShell.",
            "Run `cd ~` first, so Sageion goes into your home folder (`~/sageion`). Don't install under `/mnt/c`, `/mnt/d` or any other `/mnt/` drive: it is slow there, and your passwords and keys are not protected.",
            "When it asks for your address, give the computer's own IP: run `ipconfig` in PowerShell and take the IPv4 address of your Wi-Fi or network cable.",
            "Ports 80 and 443 must be free, so stop IIS or another web server first."
          ),
        ],
      },
      {
        title: "After the install: trust the certificate",
        content: [
          p("Then your browser opens Sageion without a warning. Run the first line in Ubuntu, in the install's folder, and the second in PowerShell. Restart the browser."),
          code(`cp tls/ca.pem /mnt/c/Users/Public/sageion-ca.crt`),
          code(`certutil -user -addstore Root C:\\Users\\Public\\sageion-ca.crt`),
          note("danger", "Copy tls/ca.pem, never tls/ca.key",
            p("`ca.key` is the secret key of your certificates. Keep it in the install's folder. Copied it by mistake? Delete that copy.")
          ),
        ],
      },
    ],
  },
  h3("If you see this on Windows", "op_windows_errors"),
  {
    tag_type: "table",
    headers: ["What you see", "What it means, and what to do"],
    rows: [
      ["`COMPOSE_FILE environment variable is invalid`, `GetFileAttributesEx` or `could not be found in this WSL 2 distro`", "Ubuntu doesn't have its own Docker yet. Turn on Ubuntu in Docker Desktop under **Resources → WSL Integration**, open a new Ubuntu window and run `./install.sh` again."],
      ["`permission denied while trying to connect to the docker API`", "Your Ubuntu user may not use Docker yet. Run `sudo usermod -aG docker $USER` and open a new Ubuntu window. Still refused? Run `wsl --shutdown` in PowerShell, then open Docker Desktop and Ubuntu again."],
      ["`pull access denied for sageion/sageion-onprem`", "The licence was not asked for, or not entered. You don't need a Docker account. Check that Docker prints `linux` (see above), run `./install.sh` again and paste your licence key when it asks."],
    ],
  },
  note("info", "Good to know on Windows",
    ul(
      "Use it to build and test. For real users, install on a Linux server, which stays on.",
      "After a restart, open Docker Desktop: Sageion starts with it.",
      "These steps follow Docker's and Microsoft's own guides; we haven't run them ourselves yet. If one doesn't work, tell us what you ran and what it said."
    ),
    p("Write to us", [{ text: "Write to us", link: "/contact_us/" }])
  ),

  h2("2. Install Sageion", "Five steps, from an empty folder to your own admin panel. On Windows, run them in the Ubuntu window.", "op_install"),
  {
    tag_type: "steps",
    items: [
      {
        title: "Get the setup files",
        content: [
          p("This puts the installer and its settings in a new folder."),
          code(`mkdir sageion && cd sageion
docker run --rm --pull always -v "$PWD:/out" ${INSTALLER}`),
        ],
      },
      {
        title: "Run the installer",
        content: [
          code(`./install.sh`),
          p("It asks for four things:"),
          ul(
            "**Your address:** the domain or IP people will open.",
            "**The AI model:** choose **local** to run the AI on this server, so your users' questions stay on it. With **openai** or **mistral** those questions go to that provider, using your key.",
            "**Your licence key:** it starts with `SGL1`. No key yet? Get it with the steps at the top of this page. With **local**, the 2.5 GB model downloads before this question.",
            "**Email, at the very end:** type `test` if you're trying Sageion out, or `yes` to use your own SMTP account. Don't skip it: you need an emailed link to sign up."
          ),
          p("With **local**, nothing leaves your network by default. The installer also creates the passwords, keys and certificate. After the licence it downloads the software, about 10 GB the first time. Your settings are saved in `.env`."),
        ],
      },
      {
        title: "Set up email",
        content: [
          p("Your install sends its emails (sign-up links, password resets, invites) through your own SMTP account. Answered `yes` or `test` at the end of the installer? Then this step is done. To set up your SMTP account later, or change it:"),
          code(`./install.sh email`),
          p("It asks for the server, port, user name, password and sender, sends a test email, and saves them only if that worked. Use the port with STARTTLS, normally **587**; port 465 doesn't work. Gmail needs an app password."),
          p("Only trying it out? This does the same as answering `test`: every email stays on the server and reaches nobody. Read it at `http://localhost:8025` on that machine, also the link to sign up. Before real use, run `./install.sh email`."),
          code(`./install.sh test-mail on`),
          p("Changed the email settings on a running install? Run `docker compose up -d` again."),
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
  note("info", "The browser warns about the certificate?",
    p("With an IP or a private name, the installer makes its own certificate. Install `tls/ca.pem` as a trusted root on the computers that open the admin panel or a page with the widget."),
    p("To use your own certificate, put `fullchain.pem` and `privkey.pem` in `tls/` before you run the installer. For a public domain, set `SAGEION_ACME_EMAIL` in `.env` to get one from Let's Encrypt.")
  ),
  note("info", "What the installer sends to Sageion",
    p("Your licence key, to `licence-issuer2.sageion.com`. It gets back a download login that ends within 12 hours. This happens when you install or update; a running install doesn't need it.")
  ),
  note("info", "No internet on the server?",
    p("Make an offline package on a Linux machine that has internet, Docker and about 15 GB free. It asks for your licence key; add `--arch arm64` for an ARM server."),
    code(`mkdir sageion-pack && cd sageion-pack
docker run --rm --pull always -v "$PWD:/out" ${INSTALLER}
./install.sh offline-package`),
    p("You get a folder of about 6.5 GB with every image, the local AI model and the install files. Copy it to the server, then run there:"),
    code(`./load.sh /opt/sageion
cd /opt/sageion && ./install.sh
docker compose up -d`),
    p("Plain `docker save` and `docker load` aren't enough: the database images are pinned by digest, which Docker doesn't bring along.")
  ),

  h2("3. Put the assistant in your app", "The widget comes from your server, not from ours.", "op_widget"),
  p("In your new admin panel, click **Create App**. Open the app's **Credentials** page and copy the code shown there: it already has your address and keys. It looks like this:"),
  code(`<link rel="stylesheet" href="https://<your address>/vendor/fontawesome/css/all.min.css">
<script src="https://<your address>/vendor/ssc/bundle.js"></script>
<script>
  sageion_os.mount({ appId: "APP-...", apiKey: "YOUR_CLIENT_SECRET", region: "US", match: "/" });
</script>`, "html"),
  p("Click **Go Live** when the agent is ready: a draft app never shows the chat. To allow only your own sites, list them under **Allowed websites**, together with your admin panel's address. The widget's methods are the same as in the cloud: see Client Integration.", [{ text: "Client Integration", link: "/documentation/#v2_client_integration" }]),
  h3("Can your users reach the server?", "op_reach"),
  p("Your site can be hosted anywhere. The chat runs in each visitor's browser, and that browser talks straight to your Sageion server."),
  {
    tag_type: "table",
    headers: ["Who uses your site", "What the server needs"],
    rows: [
      ["Your staff, in the office or on VPN", "A private address is enough."],
      ["Anyone on the internet", "An HTTPS address the internet can reach, with a trusted certificate. Keep the admin panel for your office or VPN with a rule in your proxy or firewall."],
    ],
  },
  note("warning", "Sign your users' ids from the start",
    p("A new install sends live messages only to visitors it can identify. For a signed-in user, your server signs the id and the page passes it as `userHash`; without it, that user gets no live messages. Guests need nothing. The steps are under Client Integration.", [{ text: "Client Integration", link: "/documentation/#v2_client_integration" }])
  ),

  h2("4. Connect your back end", "What is different on your own server.", "op_backend"),
  h3("Let skills call your APIs", "op_apis"),
  p("Skills can't call private addresses until you list them in `.env`. Never use `localhost`: use the machine's network address."),
  ul(
    "`SAGEION_OUTBOUND_ALLOW_CIDRS`: Your APIs at a private address, for example `192.168.1.50/32`.",
    "`SAGEION_EGRESS_HOSTS`: Your APIs at a public address, for example `crm.example.com`. Needed while `SAGEION_NO_EGRESS` is `on`, the default with the local model."
  ),
  h3("Write your skills", "op_skills"),
  p("The local model answers your users, but it is too small to write skill drafts. Until the install owner gives **Suggestions** a model in **Install & Licence → AI models**, **Add custom skill** opens a form where you write the skill yourself: a name, what it does and at least three example questions. After that, everything works as in the cloud."),
  h3("Send results to your server", "op_callback"),
  p("When your back end continues a waiting chain with `@sageion/node`, point it at your install:"),
  code(`WEBHOOK_CALLBACK_URL=https://<your address>/svc/us.autobot2/webhook/callback
# only if the installer made its own certificate:
NODE_EXTRA_CA_CERTS=/path/to/tls/ca.pem`),
  p("Set `NODE_EXTRA_CA_CERTS` in the environment that starts Node, not in a file your app loads later. Everything else about the package is in Backend Integration.", [{ text: "Backend Integration", link: "/documentation/#v2_backend_integration" }]),

  h2("5. Look after your install", "Licence, settings, backups and updates.", "op_care"),
  h3("Change the licence", "op_licence"),
  p("Moving from a trial to a full licence doesn't need a new install, and you keep everything you set up. Sign in as the install owner, open **Install & Licence** (`/admin/install`) and upload the new key. Put the same key after `SAGEION_LICENCE=` in `.env`, so updates use it too."),
  h3("Change a setting", "op_settings"),
  p("The install owner picks AI models, cloud connectors and the sign-up policy in **Install & Licence**. The rest is in `.env`; after changing it, run:"),
  code(`docker compose up -d`),
  p("`SAGEION_NO_EGRESS` decides what may leave your network. With `on`, AI steps stay inside unless the install owner lets one out. With `strict`, no AI step and no cloud connector can leave. If your policy says no data may leave, block outbound internet at your network firewall too."),
  h3("Test another model", "op_model_tests"),
  p("Before you change the model that picks your skills, test it. **Install & Licence → Model tests** asks it your skills' own example questions and shows how often it picks the right skill, which mistakes it makes and how long it takes. No skill is started, and your users keep the current model."),
  p("The page lists open models with their size, memory, languages and licence, and whether each fits your server. You download the file from its publisher. Any other GGUF chat model, or a model on your own server, can be tested too. For a file, run this in the install's folder; the page shows both names:"),
  code(`curl -fL -o models/<file>.gguf <address>
./install.sh model-test <file>.gguf`),
  ul(
    "The test runs on a second model server, which is refused if it needs more memory than is free. Stop it with `./install.sh model-test off`.",
    "Each skill needs at least two example questions, because the one being asked is hidden from the model.",
    "Questions your admins corrected can be used as well, but only with a model inside your network: they are your users' own words.",
    "The results stay on your install."
  ),
  p("To use a file for your users afterwards, run `./install.sh local-llm <file>.gguf`, then `docker compose up -d`."),
  h3("Models in real use, and sharing the numbers", "op_model_use"),
  p("**Install & Licence → Models in real use** shows how the model you chose picks skills while people ask, in the admin's preview and in your live chat: skills started, unsure picks, failures, corrections and thumbs down. It also shows how fast each step is (pick a skill and read its details, write the answer, tidy it), with tokens per second when the model runs in llama.cpp. Only numbers are kept, never a question, an answer or a skill's name."),
  p("You can share them with Sageion to help others choose a model. It is up to you, and you see exactly what goes first:"),
  ul(
    "**Send now:** your browser sends the numbers once.",
    "**Send by itself:** your server sends them every week or month while you have it switched on. It is off by default, and nothing goes out after you switch it off.",
    "**Save as a file:** the only way on a fully closed install (`SAGEION_NO_EGRESS=strict`)."
  ),
  p("The numbers are sealed as they were measured, so a changed one is not accepted. Sageion reviews each result before publishing it, names nobody, and deletes it if you ask with its receipt code."),
  h3("Back it up", "op_backup"),
  p("The data is in Docker volumes. Stop the install, copy the volumes and settings, and start it again. Run this in the install's folder."),
  code(`mkdir -p backup && chmod 700 backup
docker compose stop
for v in $(docker volume ls -q --filter label=com.docker.compose.project=sageion); do
  docker run --rm -v "$v:/data:ro" -v "$PWD/backup:/backup" alpine tar czf "/backup/$v.tgz" -C /data .
done
cp -r .env tls backup/
docker compose start`),
  note("warning", "Keep the backup somewhere safe, off this server",
    p("It holds your data and `.env`, with every password. `SAGEION_SECRETS_KEY` in that file unlocks the saved connector tokens and signing keys, so a restored database can't read them without it.")
  ),
  h3("Update to a new version", "op_update"),
  p("Take a backup first. Your settings, certificates and data stay. In the install's folder, run:"),
  code(`docker run --rm --pull always -v "$PWD:/out" ${INSTALLER}
sed -i "s/^SAGEION_VERSION=.*/$(grep '^SAGEION_VERSION=' .env.example)/" .env
./install.sh -y
docker compose up -d --remove-orphans`),
  p("The installer uses the licence saved in `.env`. A licence that has ended can't download updates."),

  h2("If something isn't right", "The usual causes, and what to do.", "op_help"),
  {
    tag_type: "table",
    headers: ["What you see", "What to do"],
    rows: [
      ["The installer says images could not be downloaded", "Usually it was started without a licence. Sign in to the admin panel, open **Try on-prem** and copy your licence. Then run `SAGEION_LICENCE=SGL1... ./install.sh -y` in the same folder, with your licence in it. You don't need a Docker account."],
      ["The installer doesn't accept the licence", "Copy all of it, from `SGL1` to the end. If it has ended, ask us for a new one."],
      ["A service isn't healthy", "Run `docker compose ps` to find it, then `docker compose logs <service>` to read why."],
      ["Links in emails have the wrong port", "Links carry `HTTPS_PORT` from `.env` when it isn't 443. Behind your own proxy, set `SAGEION_LINK_PORT` to the port people really open, for example `443`, then run `docker compose up -d`."],
      ["The confirmation email doesn't come", "Check the `SMTP` settings in `.env`, then run `docker compose up -d`. With test mail on, look at `http://localhost:8025`."],
      ["The chat doesn't appear on your site", "Check that the visitor's browser can open `https://<your address>` without a warning, that the app is live, and that the site is listed if you filled in **Allowed websites**."],
      ["A skill can't reach your API", "List its address in `SAGEION_EGRESS_HOSTS` (public) or `SAGEION_OUTBOUND_ALLOW_CIDRS` (private)."],
      ["AI answers are slow", "The local model runs on the processor, which is fine for a trial but slow for busy chats. For production, use a model server with a GPU or your own provider key."],
      ["The certificate is about to expire", "`./install.sh check-cert` warns you 21 days ahead; run it daily from cron. Renew a Let's Encrypt one with `./install.sh renew-cert`."],
    ],
  },
  p("The `README.md` in the install's folder covers the rest: your own Postgres, your own model server and air-gapped servers."),

  h2("Next: build your agent", "From here on, both kinds of setup are the same.", "op_next"),
  p("Your server is ready. The shared guide shows how to connect APIs, build skills and design answers. Where it says admin.sageion.com, open your own address instead.", [{ text: "shared guide", link: "/documentation/#v2_first_skill" }]),
];

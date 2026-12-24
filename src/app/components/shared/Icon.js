import * as React from "react";
import {
  FaBookOpen, FaChartBar, FaCheck, FaClone, FaCloud, FaCode, FaCommentSms, FaComments, FaDiagramProject, FaDownload,
  FaEnvelope, FaFileCode, FaFileImport, FaGithub, FaGoogle, FaGoogleDrive, FaKey, FaLayerGroup, FaLink, FaMicrosoft,
  FaPaintbrush, FaPlay, FaPlug, FaReply, FaRobot, FaRocket, FaServer, FaSlack, FaStripeS, FaTags, FaTelegram,
  FaTerminal, FaUser, FaUserShield, FaWhatsapp, FaXmark,
} from "react-icons/fa6";

/* The Font Awesome icons the site uses, drawn inline: no icon font or its stylesheet to download (LAND-62).
   Data files keep the Font Awesome class ("fa-solid fa-cloud"); add a new icon here before using it. */
const ICONS = {
  "book-open": FaBookOpen, "chart-bar": FaChartBar, check: FaCheck, clone: FaClone, cloud: FaCloud, code: FaCode,
  sms: FaCommentSms, comments: FaComments, "diagram-project": FaDiagramProject, download: FaDownload,
  envelope: FaEnvelope, "file-code": FaFileCode, "file-import": FaFileImport, github: FaGithub, google: FaGoogle,
  "google-drive": FaGoogleDrive, key: FaKey, "layer-group": FaLayerGroup, link: FaLink, microsoft: FaMicrosoft,
  "paint-brush": FaPaintbrush, play: FaPlay, plug: FaPlug, reply: FaReply, robot: FaRobot, rocket: FaRocket,
  server: FaServer, slack: FaSlack, "stripe-s": FaStripeS, tags: FaTags, telegram: FaTelegram, terminal: FaTerminal,
  user: FaUser, "user-shield": FaUserShield, whatsapp: FaWhatsapp, xmark: FaXmark,
};

export default function Icon({ icon = "", className, style }) {
  const name = icon.split(/\s+/).map((c) => c.replace(/^fa-/, "")).find((c) => ICONS[c]);
  if (!name) {
    if (icon) throw new Error(`Icon "${icon}" is not in shared/Icon.js`);
    return null;
  }
  const Svg = ICONS[name];
  return <i className={className} style={style} aria-hidden="true"><Svg style={{ verticalAlign: "-0.125em" }} /></i>;
}

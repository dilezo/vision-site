(() => {
  "use strict";

  const I18N = {
    en: {
      "nav.questions": "Blind Spots",
      "nav.report": "The Report",
      "nav.modules": "15 Modules",
      "nav.github": "GitHub ↗",
      "hero.kicker": "OPEN-SOURCE MIT · ZERO AGENT · 100% LOCAL · LINUX / WINDOWS / MACOS",
      "hero.headline":
        "You manage a server and don't even know if it's post-quantum ready. Your PC might not be secure, and you have no idea how to check.",
      "hero.sub":
        "No 4 GB agent. No SaaS account. No open ports. Run one command on Windows, Linux, or macOS and get the exact state of your machine in 10 seconds, with copy-paste fixes instead of vague advice.",
      "qs.tab.win": "Windows (PowerShell)",
      "qs.tab.unix": "Linux & macOS",
      "qs.meta": "1 command · installs Python & scanners [y/N] · launches audit",
      "qs.copy": "Copy",
      "qs.copied": "Copied ✓",
      "qs.note":
        "Checks if Python 3 is present (offers to install it via winget / apt / dnf / pacman / brew), asks [y/N] before installing optional scanners (Trivy, Gitleaks, Lynis…), then runs all 15 checks and opens your static HTML report.",
      "qs.drawer.title": "For sysadmins & CI: manual CLI flags (--format, --check, --diff, --tools)",
      "qs.drawer.all": "Non-interactive CLI + JSON + HTML with drift diff",
      "qs.drawer.check": "Audit a single module (crypto, network, hardening, ai…)",
      "qs.drawer.tools": "Inspect installed vs missing optional scanners on this OS",
      "qs.drawer.install": "Trigger interactive [y/N] installer standalone",
      "report.eyebrow": "THE OUTPUT",
      "report.title": "One static HTML file. Action Required vs. Visibility.",
      "report.btn.png": "HTML Report",
      "report.btn.gif": "15s Live Run",
      "report.btn.zoom": "Full Screen ↗",
      "report.cap.png":
        "Separates actionable alerts (with exact remediation commands) from continuous SHA-256 baseline visibility and MITRE ATT&CK / D3FEND tags.",
      "report.cap.gif":
        "One launch command detects your OS & session, offers missing scanners [y/N], computes --diff, and opens the report.",
      "q.eyebrow": "REALITY CHECK",
      "q.title": "Four questions every admin hates answering.",
      "q.aside":
        "Click any row to see what Vision checks natively, without sending a single byte outside your machine.",
      "q.1.title":
        "Attackers harvest encrypted traffic today to decrypt it tomorrow. Are your OpenSSH and TLS endpoints CLASSICAL or ML-KEM hybrid?",
      "q.1.body":
        "Vision classifies your OpenSSH client/server and TLS 1.3 targets as CLASSICAL, HYBRID, or HYBRID ENFORCED (X25519MLKEM768 / sntrup761), detects unencrypted ~/.ssh or PEM private keys on disk, checks Windows Schannel / Linux crypto-policies, and inventories Cert:\\LocalMachine\\Root for unexpected MITM Root CAs.",
      "q.2.title":
        "You installed Ollama, MCP servers, and AI skills locally. Which ones are listening on 0.0.0.0 or leaking tokens in plain .env files?",
      "q.2.body":
        "Vision flags inference ports (11434, 1234, 8188) bound to all interfaces, audits Cursor/Claude/Antigravity/Gemini MCP JSON configs for hardcoded tokens, scans SKILL.md rules for hidden Unicode smuggling or pipe-to-shell RCE, and detects plaintext .env files in repos (never logging secret values) while recommending SOPS + age or dotenvx.",
      "q.3.title":
        "AppArmor, SELinux, or Defender says \"Enabled\". How many exposed daemons are actually unconfined, or rules left in Audit mode?",
      "q.3.body":
        "A green global switch hides real exposure. On Linux, Vision reads /proc/<pid>/attr/current and ps -eZ to flag nginx, sshd, postgres, or redis running unconfined even when AppArmor/SELinux is on. On Windows, it inspects Defender ASR rules one GUID at a time (Block vs Audit vs missing), Exploit Protection (Get-ProcessMitigation -System), WDAC, auditpol, and SMB/LLMNR/NTLM.",
      "q.4.title":
        "If a WMI subscription, docker.sock mount, browser extension, or outbound shell appeared yesterday, how would you know?",
      "q.4.body":
        "Vision computes deterministic SHA-256 baselines across Run keys, services, WMI root\\subscription, crons, authorized_keys, listening/outbound sockets, VPN tunnels, and browser extensions. With --diff, any drift is flagged immediately alongside 24h critical event logs, WFP/EDRSilencer checks, and built-in offline JSON Sigma rules.",
      "mod.eyebrow": "COMPLETE SCOPE",
      "mod.title": "15 read-only modules. Plainly documented.",
      "mod.f.all": "All (15)",
      "mod.f.net": "Network",
      "mod.f.crypto": "Crypto & PQC",
      "mod.f.ai": "AI & AppSec",
      "mod.f.hard": "OS & Hardening",
      "mod.f.run": "Runtime & Persistence",
      "close.title": "Stop guessing what your machine is exposing.",
      "close.sub":
        "Read-only. Pure Python 3 standard library. MIT Licensed. Includes a 9-domain SME Audit Guide for teams.",
      "close.cta1": "Run in 1 Command ↑",
      "close.cta2": "View Source on GitHub ↗",
      "footer.left": "VISION v0.5.0 · MIT License · dilezo",
      "footer.cmds": "Commands Reference",
      "footer.smb": "SME Audit Guide",
    },
    fr: {
      "nav.questions": "Angles morts",
      "nav.report": "Le Rapport",
      "nav.modules": "15 Modules",
      "nav.github": "GitHub ↗",
      "hero.kicker": "OPEN-SOURCE MIT · ZÉRO AGENT · 100 % LOCAL · LINUX / WINDOWS / MACOS",
      "hero.headline":
        "Tu administres un serveur et tu ne sais même pas s'il est prêt pour le post-quantique. Ton PC n'est peut-être pas sécure, et tu ne sais même pas comment vérifier.",
      "hero.sub":
        "Pas d'agent de 4 Go. Pas de compte SaaS. Aucun port ouvert. Lance une seule commande sur Windows, Linux ou macOS et vois l'état réel de ta machine en 10 secondes, avec les commandes exactes pour corriger plutôt que des conseils flous.",
      "qs.tab.win": "Windows (PowerShell)",
      "qs.tab.unix": "Linux & macOS",
      "qs.meta": "1 commande · installe Python & scanners [y/N] · lance l'audit",
      "qs.copy": "Copier",
      "qs.copied": "Copié ✓",
      "qs.note":
        "Vérifie Python 3 (propose de l'installer via winget / apt / dnf / pacman / brew), te propose [y/N] d'installer les scanners manquants (Trivy, Gitleaks, Lynis…), puis lance les 15 contrôles et ouvre ton rapport HTML statique.",
      "qs.drawer.title": "Pour les techs & la CI : options CLI manuelles (--format, --check, --diff, --tools)",
      "qs.drawer.all": "Sortie Console + JSON + HTML non interactive avec --diff",
      "qs.drawer.check": "Auditer un seul module (crypto, network, hardening, ai…)",
      "qs.drawer.tools": "Lister les scanners optionnels installés ou manquants",
      "qs.drawer.install": "Lancer uniquement l'installateur interactif [y/N]",
      "report.eyebrow": "LE RÉSULTAT",
      "report.title": "Un seul fichier HTML statique. Action Required vs. Visibility.",
      "report.btn.png": "Rapport HTML",
      "report.btn.gif": "Démo Live 15s",
      "report.btn.zoom": "Plein écran ↗",
      "report.cap.png":
        "Sépare les alertes actionnables (avec commandes de correction exactes) de la visibilité continue (baselines SHA-256 et tags MITRE ATT&CK / D3FEND).",
      "report.cap.gif":
        "Une seule commande détecte l'OS et la session, propose les scanners manquants [y/N], calcule le --diff et ouvre le rapport.",
      "q.eyebrow": "VÉRITÉ TERRAIN",
      "q.title": "Quatre questions auxquelles personne n'aime répondre.",
      "q.aside":
        "Clique sur une question pour voir ce que Vision vérifie nativement, sans envoyer un seul octet à l'extérieur.",
      "q.1.title":
        "On collecte aujourd'hui ton trafic chiffré pour le déchiffrer demain. Ton OpenSSH et ton TLS sont-ils CLASSICAL ou hybrides ML-KEM ?",
      "q.1.body":
        "Vision classe tes cibles OpenSSH et TLS 1.3 en CLASSICAL, HYBRID ou HYBRID ENFORCED (X25519MLKEM768 / sntrup761), détecte les clés privées ~/.ssh ou PEM sans passphrase, vérifie Schannel / crypto-policies et audite Cert:\\LocalMachine\\Root contre les Root CA MITM inattendues.",
      "q.2.title":
        "Tu as installé Ollama, des serveurs MCP et des skills IA en local. Lesquels écoutent sur 0.0.0.0 ou laissent fuiter des tokens dans des .env en clair ?",
      "q.2.body":
        "Vision repère les ports d'inférence (11434, 1234, 8188) ouverts sur 0.0.0.0, audite les JSON MCP de Cursor/Claude/Antigravity/Gemini, scanne les SKILL.md (Unicode caché, curl | sh, prompt injection) et détecte les .env en clair sans jamais logger les secrets (en recommandant SOPS + age ou dotenvx).",
      "q.3.title":
        "AppArmor, SELinux ou Defender affiche « Activé ». Combien de services tournent encore unconfined ou en mode Audit sans rien bloquer ?",
      "q.3.body":
        "Un voyant vert global cache souvent de vrais trous. Sous Linux, Vision lit /proc/<pid>/attr/current et ps -eZ pour révéler nginx, sshd, postgres ou redis tournant unconfined malgré AppArmor/SELinux actif. Sous Windows, il vérifie chaque règle ASR (Block vs Audit vs manquante), Exploit Protection, WDAC, auditpol et SMB/LLMNR/NTLM.",
      "q.4.title":
        "Si un abonnement WMI, un montage docker.sock, une extension navigateur ou un reverse-shell sortant est apparu hier, comment le sais-tu ?",
      "q.4.body":
        "Vision calcule des empreintes SHA-256 déterministes sur les Run keys, services, WMI root\\subscription, crons, authorized_keys, ports en écoute et sortants, VPN et extensions. Avec --diff, toute dérive remonte immédiatement, en plus des journaux critiques 24h, contrôles WFP/EDRSilencer et règles Sigma JSON hors-ligne.",
      "mod.eyebrow": "COUVERTURE COMPLÈTE",
      "mod.title": "15 modules en lecture seule. Zéro boîte noire.",
      "mod.f.all": "Tous (15)",
      "mod.f.net": "Réseau",
      "mod.f.crypto": "Crypto & PQC",
      "mod.f.ai": "IA & AppSec",
      "mod.f.hard": "OS & Durcissement",
      "mod.f.run": "Runtime & Persistance",
      "close.title": "Arrête de supposer que ta machine est verrouillée.",
      "close.sub":
        "Lecture seule. Python 3 stdlib pur. Licence MIT. Guide d'audit PME/ETI (9 domaines complémentaires) inclus.",
      "close.cta1": "Lancer en 1 commande ↑",
      "close.cta2": "Voir le code sur GitHub ↗",
      "footer.left": "VISION v0.5.0 · Licence MIT · dilezo",
      "footer.cmds": "Référence Commandes",
      "footer.smb": "Guide Audit PME",
    },
  };

  const ONE_COMMANDS = {
    windows: "git clone https://github.com/dilezo/vision.git; cd vision; .\\launch.ps1",
    unix: "git clone https://github.com/dilezo/vision.git && cd vision && sh launch.sh",
  };

  const MODULES = [
    { name: "network", cat: "network", os: "LNX · WIN · MAC", enTitle: "Zero-Trust Network & Egress", frTitle: "Réseau Zero-Trust & Flux Sortants", enDesc: "Listening sockets, Block/Allow firewall precedence, outbound shells/C2 ports, VPNs, Wi-Fi/Bluetooth hygiene.", frDesc: "Ports en écoute, priorité Block/Allow pare-feu, shells/C2 sortants, tunnels VPN et hygiène Wi-Fi/Bluetooth." },
    { name: "crypto", cat: "crypto", os: "LNX · WIN · MAC", enTitle: "PQC, TLS, SSH & Root CAs", frTitle: "PQC, TLS, SSH & Root CAs", enDesc: "OpenSSH/TLS 1.3 ML-KEM classification, unencrypted SSH/PEM keys, Schannel/crypto-policies, GPG, Windows Root CAs.", frDesc: "Classification ML-KEM OpenSSH/TLS 1.3, clés privées en clair, Schannel/crypto-policies, GPG et Root CA Windows." },
    { name: "ai", cat: "ai", os: "LNX · WIN · MAC", enTitle: "Local AI, MCP & Agent Skills", frTitle: "IA Locale, MCP & Skills", enDesc: "Exposed inference ports (Ollama, LM Studio, ComfyUI), MCP env secrets, poisoned SKILL.md rules, optional external scanners.", frDesc: "Ports IA exposés (Ollama, LM Studio, ComfyUI), tokens MCP en clair, SKILL.md piégés et scanners optionnels." },
    { name: "appsec", cat: "ai", os: "LNX · WIN · MAC", enTitle: "Plaintext .env, SCA, Secrets & SAST", frTitle: ".env Natif, SCA, Secrets & SAST", enDesc: "Native plaintext .env audit (vs SOPS/dotenvx, 0600, Git tracking), plus opt-in OSV-Scanner, Trivy, Gitleaks, Hadolint, Semgrep.", frDesc: "Audit natif .env en clair vs SOPS/dotenvx (0600, Git) + wrappers opt-in OSV-Scanner, Trivy, Gitleaks, Hadolint, Semgrep." },
    { name: "hardening", cat: "hardening", os: "LNX · WIN · MAC", enTitle: "OS, Boot & Real MAC Depth", frTitle: "OS, Boot & Couverture MAC réelle", enDesc: "Secure Boot, TPM, BitLocker/LUKS/FileVault, unconfined AppArmor/SELinux daemons, ASR per-rule, Exploit Protection, Posture DLP.", frDesc: "Secure Boot, TPM, chiffrement disque, daemons unconfined AppArmor/SELinux, ASR règle par règle, Exploit Protection, DLP." },
    { name: "persistence", cat: "runtime", os: "LNX · WIN · MAC", enTitle: "Startup, WMI & Privilege Drift", frTitle: "Persistance, WMI & Privilèges", enDesc: "Authenticode/codesign checks, Run keys, unquoted services, WMI root\\subscription, ld.so.preload, crons, opt-in autorunsc.", frDesc: "Signatures Authenticode/codesign, Run keys, WMI root\\subscription, ld.so.preload, crons et autorunsc opt-in." },
    { name: "runtime", cat: "runtime", os: "LNX · WIN · MAC", enTitle: "24h Events, Sigma & Sysmon", frTitle: "Événements 24h, Sigma & Sysmon", enDesc: "24h critical logs, WFP/EDRSilencer detection, reverse-shell cmdlines, offline JSON Sigma rules, passive Sysmon, rkhunter/chkrootkit.", frDesc: "Journaux critiques 24h, WFP/EDRSilencer, cmdlines suspectes, règles Sigma JSON, Sysmon passif et rkhunter/chkrootkit." },
    { name: "cve", cat: "ai", os: "LNX · WIN · MAC", enTitle: "CVEs, CISA KEV & CERT-FR", frTitle: "CVE, CISA KEV & CERT-FR", enDesc: "Trivy container & rootfs CVE scans with exact Compose/project targets plus opt-in CISA KEV & ANSSI CERT-FR correlation.", frDesc: "Scans Trivy avec cible exacte projet/conteneur + corrélation opt-in CISA KEV et ANSSI CERT-FR." },
    { name: "containers", cat: "network", os: "LNX · WIN · MAC", enTitle: "Docker Exposure & Bench", frTitle: "Conteneurs Docker & Bench", enDesc: "Detects 0.0.0.0 UFW bypasses, --privileged containers, docker.sock mounts, dangerous CapAdd, unconfined seccomp, and root users.", frDesc: "Contournements UFW (0.0.0.0), --privileged, montages docker.sock, CapAdd à risque, seccomp désactivé et users root." },
    { name: "browsers", cat: "hardening", os: "LNX · WIN · MAC", enTitle: "Extensions, Forced Policies & Proxies", frTitle: "Extensions, Stratégies & Proxys", enDesc: "SHA-256 browser extension baselines, high-risk permissions, forced GPO/plist policies, active PAC proxies, offline blocklists.", frDesc: "Baselines d'extensions Chrome/Edge/Firefox, permissions à risque, politiques forcées et proxys PAC." },
    { name: "updates", cat: "hardening", os: "LNX · WIN · MAC", enTitle: "OS, Firmware (LVFS) & Reboots", frTitle: "Mises à jour OS, Firmware & Reboots", enDesc: "Pending apt/dnf/apk/pacman security patches, fwupdmgr UEFI/TPM firmware, HotFix/winget, macOS updates, and pending reboots.", frDesc: "Patchs sécurité OS, firmware LVFS (fwupdmgr), HotFix/winget, mises à jour macOS et reboots en attente." },
    { name: "backups", cat: "runtime", os: "LNX · WIN · MAC", enTitle: "Local Dirs, Restic & BorgBackup", frTitle: "Sauvegardes, Restic & BorgBackup", enDesc: "Newest non-empty file checks plus read-only snapshot freshness across local Restic and BorgBackup repositories.", frDesc: "Fraîcheur des dossiers de backup locaux et des snapshots Restic et BorgBackup." },
    { name: "databases", cat: "ai", os: "LNX · WIN · MAC", enTitle: "Local DBs, EOL & Exposure", frTitle: "Bases de données, EOL & Bindings", enDesc: "Credential-free inventory of Postgres, MySQL/MariaDB, Redis, MongoDB, SQL Server (EOL versions, 0.0.0.0 bindings, weak configs).", frDesc: "Inventaire sans identifiants des moteurs BDD locaux/Docker, versions EOL, exposition 0.0.0.0 et configs faibles." },
    { name: "system", cat: "hardening", os: "LNX · WIN · MAC", enTitle: "OS Lifecycle, Disks & NTP", frTitle: "Cycle de vie OS, Disques & NTP", enDesc: "End-of-Life OS & Python checks, volume saturation warnings, and NTP clock synchronization.", frDesc: "Contrôle fin de vie OS/Python, saturation des disques et synchronisation horaire NTP." },
    { name: "storage", cat: "hardening", os: "LNX · WIN · MAC", enTitle: "RAM, Inodes, OOM & SMART/RAID", frTitle: "RAM, Inodes, OOM & SMART/RAID", enDesc: "Memory pressure, root inodes, 24h kernel OOM Killer events, mdadm/ZFS array health, and physical SMART disk checks.", frDesc: "Pression mémoire, inodes, événements OOM Killer 24h, santé RAID/ZFS et état matériel S.M.A.R.T." },
  ];

  let currentLang = (() => {
    try {
      const saved = localStorage.getItem("vision_site_lang");
      if (saved === "fr" || saved === "en") return saved;
    } catch (_) {}
    return "en";
  })();

  let currentFilter = "all";
  let currentMedia = "png";

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("vision_site_lang", lang);
    } catch (_) {}

    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-lang-opt]").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-lang-opt") === lang);
    });

    const capEl = document.getElementById("report-cap-text");
    if (capEl) {
      capEl.textContent = dict[currentMedia === "gif" ? "report.cap.gif" : "report.cap.png"];
    }
    renderModules();
  }

  function renderModules() {
    const table = document.getElementById("module-table");
    if (!table) return;
    table.innerHTML = "";
    MODULES.forEach((m, idx) => {
      const row = document.createElement("div");
      const hidden = currentFilter !== "all" && m.cat !== currentFilter;
      row.className = `mod-row${hidden ? " is-hidden" : ""}`;

      const num = document.createElement("span");
      num.className = "mod-idx";
      num.textContent = String(idx + 1).padStart(2, "0");

      const id = document.createElement("span");
      id.className = "mod-id";
      id.textContent = m.name;

      const title = document.createElement("span");
      title.className = "mod-title";
      title.textContent = currentLang === "fr" ? m.frTitle : m.enTitle;

      const desc = document.createElement("span");
      desc.className = "mod-desc";
      desc.textContent = currentLang === "fr" ? m.frDesc : m.enDesc;

      const os = document.createElement("span");
      os.className = "mod-os";
      os.textContent = m.os;

      row.append(num, id, title, desc, os);
      table.appendChild(row);
    });
  }

  // OS single-command tabs
  document.querySelectorAll(".os-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const osKey = btn.getAttribute("data-os") || "windows";
      document.querySelectorAll(".os-tab").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      const cmdEl = document.getElementById("one-cmd");
      if (cmdEl) cmdEl.textContent = ONE_COMMANDS[osKey] || ONE_COMMANDS.windows;
    });
  });

  // Copy button
  document.getElementById("copy-one-cmd")?.addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    const cmd = document.getElementById("one-cmd")?.textContent || "";
    try {
      await navigator.clipboard.writeText(cmd);
    } catch (_) {}
    btn.textContent = I18N[currentLang]["qs.copied"];
    btn.classList.add("copied");
    setTimeout(() => {
      btn.textContent = I18N[currentLang]["qs.copy"];
      btn.classList.remove("copied");
    }, 1500);
  });

  // Language switch
  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    applyLang(currentLang === "en" ? "fr" : "en");
  });

  // Report PNG / GIF toggle
  document.querySelectorAll(".switch-btn[data-media]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-media") || "png";
      currentMedia = mode;
      document.querySelectorAll(".switch-btn[data-media]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      const img = document.getElementById("report-img");
      if (img) {
        img.style.opacity = "0";
        setTimeout(() => {
          img.src = mode === "gif" ? "assets/demo.gif" : "assets/dashboard.png";
          img.style.opacity = "1";
        }, 120);
      }
      applyLang(currentLang);
    });
  });

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  function openLightbox() {
    const srcImg = document.getElementById("report-img");
    if (!lightbox || !lightboxImg || !srcImg) return;
    lightboxImg.src = srcImg.src;
    lightboxImg.alt = srcImg.alt;
    lightbox.hidden = false;
  }
  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
  }
  document.getElementById("open-lightbox")?.addEventListener("click", openLightbox);
  document.getElementById("report-frame")?.addEventListener("click", openLightbox);
  document.getElementById("close-lightbox")?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // Module filters
  document.querySelectorAll(".filter-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.getAttribute("data-filter") || "all";
      document.querySelectorAll(".filter-tab").forEach((b) => b.classList.toggle("active", b === btn));
      renderModules();
    });
  });

  // Top scroll progress bar
  const bar = document.getElementById("progress-bar");
  function updateProgress() {
    if (!bar) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
    bar.style.width = `${pct.toFixed(1)}%`;
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Scroll reveal
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  applyLang(currentLang);
})();

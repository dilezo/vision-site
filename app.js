(() => {
  "use strict";

  const I18N = {
    en: {
      "nav.questions": "BLIND SPOTS",
      "nav.report": "THE REPORT",
      "nav.modules": "15 MODULES",
      "nav.guides": "GUIDES",
      "nav.github": "GITHUB",
      "hero.kicker": "> FREE AND OPEN SOURCE / NOTHING LEAVES YOUR MACHINE / LINUX, WINDOWS, MACOS",
      "hero.headline":
        "Your machine has open doors you've never seen. Vision finds them.",
      "hero.sub":
        "One command on Windows, Linux, or macOS. In under a minute, see the real state of your PC or server, with the exact command to fix each issue. Free, open source, and no data ever leaves your machine.",
      "qs.tab.win": "WINDOWS",
      "qs.tab.unix": "LINUX / MACOS",
      "qs.meta": "1 command, optional scanners [y/N], full audit",
      "qs.copy": "COPY",
      "qs.copied": "COPIED",
      "qs.note":
        "Checks if Python 3 is present (offers to install it via winget, apt, dnf, pacman or brew), asks before installing any optional open source scanner (Trivy, Gitleaks...), then runs all 15 checks and opens your static HTML report.",
      "qs.drawer.title": "For admins and CI: manual CLI flags",
      "qs.drawer.all": "Non-interactive CLI + JSON + HTML with drift diff",
      "qs.drawer.check": "Audit a single module (crypto, network, hardening, ai...)",
      "qs.drawer.tools": "Inspect installed vs missing optional scanners on this OS",
      "qs.drawer.install": "Trigger the interactive [y/N] installer standalone",
      "report.eyebrow": "THE OUTPUT",
      "report.title": "One report, two lists: what to fix now, and what to keep an eye on.",
      "report.btn.png": "HTML REPORT",
      "report.btn.gif": "15S LIVE RUN",
      "report.btn.zoom": "FULL SCREEN",
      "report.cap.png":
        "Separates actionable alerts (with exact remediation commands) from continuous SHA-256 baseline visibility and MITRE ATT&CK / D3FEND tags.",
      "report.cap.gif":
        "One launch command detects your OS & session, offers missing scanners [y/N], computes --diff, and opens the report.",
      "q.eyebrow": "REALITY CHECK",
      "q.title": "Four blind spots on almost every machine.",
      "q.aside":
        "Each question in plain words. Open it to see exactly what Vision checks, without sending a single byte outside your machine.",
      "q.1.title":
        "Your encrypted connections can be recorded today and broken tomorrow by a quantum computer. Are yours protected?",
      "q.1.body":
        "Vision classifies your OpenSSH client/server and TLS 1.3 targets as CLASSICAL, HYBRID, or HYBRID ENFORCED (X25519MLKEM768 / sntrup761), detects unencrypted ~/.ssh or PEM private keys on disk, checks Windows Schannel / Linux crypto-policies, and inventories Cert:\\LocalMachine\\Root for unexpected MITM Root CAs.",
      "q.2.title":
        "Your local AI tools (Ollama, MCP servers, skills) can open your machine to the network or leave your keys lying around. Do you know which ones?",
      "q.2.body":
        "Vision flags inference ports (11434, 1234, 8188) bound to all interfaces, audits Cursor/Claude/Antigravity/Gemini MCP JSON configs for hardcoded tokens, scans SKILL.md rules for hidden Unicode smuggling or pipe-to-shell RCE, and detects plaintext .env files in repos (never logging secret values) while recommending SOPS + age or dotenvx.",
      "q.3.title":
        "Your antivirus or security module says \"Enabled\". Is it really blocking anything?",
      "q.3.body":
        "A green global switch hides real exposure. On Linux, Vision reads /proc/<pid>/attr/current and ps -eZ to flag nginx, sshd, postgres, or redis running unconfined even when AppArmor/SELinux is on. On Windows, it inspects Defender ASR rules one GUID at a time (Block vs Audit vs missing), Exploit Protection (Get-ProcessMitigation -System), WDAC, auditpol, and SMB/LLMNR/NTLM.",
      "q.4.title":
        "If a program had slipped into your machine's startup yesterday, would you notice?",
      "q.4.body":
        "Vision computes deterministic SHA-256 baselines across Run keys, services, WMI root\\subscription, crons, authorized_keys, listening/outbound sockets, VPN tunnels, and browser extensions. With --diff, any drift is flagged immediately alongside 24h critical event logs, WFP/EDRSilencer checks, and built-in offline JSON Sigma rules.",
      "mod.eyebrow": "COMPLETE SCOPE",
      "mod.title": "15 read-only modules. Plainly documented.",
      "mod.f.all": "ALL (15)",
      "mod.f.net": "NETWORK",
      "mod.f.crypto": "CRYPTO & PQC",
      "mod.f.ai": "AI & APPSEC",
      "mod.f.hard": "OS & HARDENING",
      "mod.f.run": "RUNTIME & PERSISTENCE",
      "nav.tools": "21 TOOLS",
      "tools.eyebrow": "TOOLBOX",
      "tools.title": "21 open source tools. Installed only if you want them.",
      "tools.aside": "Vision itself only needs Python's standard library. These community-proven scanners add depth when they are present, and Vision asks before installing any of them.",
      "tools.f.all": "ALL",
      "tools.f.w": "WINDOWS",
      "tools.f.l": "LINUX",
      "tools.f.m": "MACOS",
      "tools.extra": "ALSO CHECKED IF PRESENT",
      "tools.native": "NATIVE COMMANDS, NOTHING TO INSTALL",
      "tools.common": "ALL THREE",
      "close.title": "Stop guessing what your machine is exposing.",
      "close.sub":
        "Free, read-only, nothing leaves your machine. Pure Python, zero dependencies. Works with 21 well-known open source tools, installed only if you want them. Includes a 9-domain audit guide for teams.",
      "close.cta1": "RUN IN 1 COMMAND",
      "close.cta2": "VIEW SOURCE ON GITHUB",
      "footer.left": "VISION v0.5.0 / MIT LICENSE / DILEZO & OZELID",
      "footer.cmds": "Commands reference",
      "footer.smb": "SME audit guide",
      "footer.guides": "Guides & comparisons",
    },
    fr: {
      "nav.questions": "ANGLES MORTS",
      "nav.report": "LE RAPPORT",
      "nav.modules": "15 MODULES",
      "nav.guides": "GUIDES",
      "nav.github": "GITHUB",
      "hero.kicker": "> GRATUIT ET OPEN SOURCE / RIEN NE QUITTE TA MACHINE / LINUX, WINDOWS, MACOS",
      "hero.headline":
        "Ta machine a des failles ouvertes que tu n'as jamais vues. Vision les trouve.",
      "hero.sub":
        "Une commande sur Windows, Linux ou macOS. En moins d'une minute, tu vois l'état réel de ton PC ou de ton serveur, avec la commande exacte pour corriger chaque problème. Gratuit, open source, et aucune donnée n'est envoyée sur Internet.",
      "qs.tab.win": "WINDOWS",
      "qs.tab.unix": "LINUX / MACOS",
      "qs.meta": "1 commande, scanners optionnels [y/N], audit complet",
      "qs.copy": "COPIER",
      "qs.copied": "COPIÉ",
      "qs.note":
        "Vérifie que Python 3 est présent (propose de l'installer via winget, apt, dnf, pacman ou brew), te demande avant d'installer les scanners open source optionnels (Trivy, Gitleaks...), puis lance les 15 contrôles et ouvre ton rapport HTML statique.",
      "qs.drawer.title": "Pour les admins et la CI : options CLI manuelles",
      "qs.drawer.all": "CLI non interactive, sortie JSON + HTML avec comparaison --diff",
      "qs.drawer.check": "Auditer un seul module (crypto, network, hardening, ai...)",
      "qs.drawer.tools": "Lister les scanners optionnels installés ou manquants sur ce système",
      "qs.drawer.install": "Lancer seul l'installateur interactif [y/N]",
      "report.eyebrow": "LE RÉSULTAT",
      "report.title": "Un seul rapport, deux listes : ce qu'il faut corriger maintenant, et ce qu'il faut surveiller.",
      "report.btn.png": "RAPPORT HTML",
      "report.btn.gif": "DÉMO EN DIRECT 15 S",
      "report.btn.zoom": "PLEIN ÉCRAN",
      "report.cap.png":
        "Sépare les alertes à traiter (avec les commandes exactes pour corriger) de la surveillance continue (empreintes SHA-256 et tags MITRE ATT&CK / D3FEND).",
      "report.cap.gif":
        "Une seule commande détecte ton système et ta session, propose les scanners manquants [y/N], calcule le --diff et ouvre le rapport.",
      "q.eyebrow": "VÉRITÉ TERRAIN",
      "q.title": "Quatre angles morts sur presque toutes les machines.",
      "q.aside":
        "Chaque question en mots simples. Ouvre-la pour voir exactement ce que Vision vérifie, sans envoyer un seul octet à l'extérieur.",
      "q.1.title":
        "Tes connexions chiffrées peuvent être enregistrées aujourd'hui et cassées demain par un ordinateur quantique. Les tiennes sont-elles protégées ?",
      "q.1.body":
        "Vision classe tes cibles OpenSSH et TLS 1.3 en CLASSICAL, HYBRID ou HYBRID ENFORCED (X25519MLKEM768 / sntrup761), détecte les clés privées ~/.ssh ou PEM sans passphrase, vérifie Schannel / crypto-policies et audite Cert:\\LocalMachine\\Root contre les Root CA MITM inattendues.",
      "q.2.title":
        "Tes outils d'IA locaux (Ollama, serveurs MCP, skills) peuvent ouvrir ta machine au réseau ou laisser traîner tes clés. Tu sais lesquels ?",
      "q.2.body":
        "Vision repère les ports d'inférence (11434, 1234, 8188) ouverts sur 0.0.0.0, audite les JSON MCP de Cursor/Claude/Antigravity/Gemini, scanne les SKILL.md (Unicode caché, curl | sh, prompt injection) et détecte les .env en clair sans jamais logger les secrets (en recommandant SOPS + age ou dotenvx).",
      "q.3.title":
        "Ton antivirus ou ton module de sécurité affiche « Activé ». Bloque-t-il vraiment quelque chose ?",
      "q.3.body":
        "Un voyant vert global cache souvent de vrais trous. Sous Linux, Vision lit /proc/<pid>/attr/current et ps -eZ pour révéler nginx, sshd, postgres ou redis tournant unconfined malgré AppArmor/SELinux actif. Sous Windows, il vérifie chaque règle ASR (Block vs Audit vs manquante), Exploit Protection, WDAC, auditpol et SMB/LLMNR/NTLM.",
      "q.4.title":
        "Si un programme s'était glissé hier dans le démarrage de ta machine, tu t'en rendrais compte ?",
      "q.4.body":
        "Vision calcule des empreintes SHA-256 déterministes sur les Run keys, services, WMI root\\subscription, crons, authorized_keys, ports en écoute et sortants, VPN et extensions. Avec --diff, toute dérive remonte immédiatement, en plus des journaux critiques 24h, contrôles WFP/EDRSilencer et règles Sigma JSON hors-ligne.",
      "mod.eyebrow": "COUVERTURE COMPLÈTE",
      "mod.title": "15 modules en lecture seule. Chaque contrôle documenté.",
      "mod.f.all": "TOUS (15)",
      "mod.f.net": "RÉSEAU",
      "mod.f.crypto": "CRYPTO & PQC",
      "mod.f.ai": "IA & APPSEC",
      "mod.f.hard": "OS & DURCISSEMENT",
      "mod.f.run": "EXÉCUTION & PERSISTANCE",
      "nav.tools": "21 OUTILS",
      "tools.eyebrow": "BOÎTE À OUTILS",
      "tools.title": "21 outils open source. Installés seulement si tu le veux.",
      "tools.aside": "Vision n'a besoin que de la bibliothèque standard de Python. Ces scanners éprouvés par la communauté ajoutent de la profondeur quand ils sont là, et Vision te demande avant d'en installer un.",
      "tools.f.all": "TOUS",
      "tools.f.w": "WINDOWS",
      "tools.f.l": "LINUX",
      "tools.f.m": "MACOS",
      "tools.extra": "AUSSI VÉRIFIÉS S'ILS SONT PRÉSENTS",
      "tools.native": "COMMANDES NATIVES, RIEN À INSTALLER",
      "tools.common": "LES TROIS",
      "close.title": "Arrête de deviner ce que ta machine expose.",
      "close.sub":
        "Gratuit, en lecture seule, rien ne sort de ta machine. Python pur, sans aucune dépendance. Compatible avec 21 outils open source reconnus, installés seulement si tu le veux. Guide d'audit en 9 domaines inclus pour les équipes.",
      "close.cta1": "LANCER EN 1 COMMANDE",
      "close.cta2": "VOIR LE CODE SUR GITHUB",
      "footer.left": "VISION v0.5.0 / LICENCE MIT / DILEZO & OZELID",
      "footer.cmds": "Référence des commandes",
      "footer.smb": "Guide d'audit pour les équipes",
      "footer.guides": "Guides & comparatifs",
    },
  };

  const ONE_COMMANDS = {
    windows: "git clone https://github.com/dilezo/vision.git; cd vision; .\\launch.ps1",
    unix: "git clone https://github.com/dilezo/vision.git && cd vision && sh launch.sh",
  };

  // Optional external tools (catalog of vision_core/installer.py). url: GitHub repo, or the official site when there is none. os: w = Windows, l = Linux, m = macOS
  const TOOLS = [
    { name: "Trivy", url: "https://github.com/aquasecurity/trivy", mod: "cve", os: "wlm", en: "CVE and misconfiguration scanning", fr: "Recherche de CVE et de mauvaises configurations" },
    { name: "Lynis", url: "https://github.com/CISOfy/lynis", mod: "hardening", os: "lm", en: "System hardening audit (off by default)", fr: "Audit de durcissement du système (désactivé par défaut)" },
    { name: "Gitleaks", url: "https://github.com/gitleaks/gitleaks", mod: "appsec", os: "wlm", en: "Secrets committed to git repositories", fr: "Secrets présents dans les dépôts git" },
    { name: "OSV-Scanner", url: "https://github.com/google/osv-scanner", mod: "appsec", os: "wlm", en: "Vulnerable dependencies", fr: "Dépendances vulnérables" },
    { name: "Semgrep", url: "https://github.com/semgrep/semgrep", mod: "appsec", os: "wlm", en: "Static code analysis", fr: "Analyse statique du code" },
    { name: "Hadolint", url: "https://github.com/hadolint/hadolint", mod: "appsec", os: "wlm", en: "Dockerfile checks", fr: "Contrôle des Dockerfile" },
    { name: "ssh-audit", url: "https://github.com/jtesta/ssh-audit", mod: "crypto", os: "wlm", en: "SSH algorithms", fr: "Algorithmes SSH" },
    { name: "smartmontools", url: "https://github.com/smartmontools/smartmontools", mod: "storage", os: "wlm", en: "Disk health (SMART)", fr: "Santé des disques (SMART)" },
    { name: "Sysmon", url: "https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon", mod: "runtime", os: "wl", en: "Process telemetry", fr: "Télémétrie des processus" },
    { name: "HardeningKitty", url: "https://github.com/scipag/HardeningKitty", mod: "hardening", os: "w", en: "Windows hardening (CIS / Microsoft)", fr: "Durcissement Windows (CIS / Microsoft)" },
    { name: "OpenSCAP", url: "https://github.com/OpenSCAP/openscap", mod: "hardening", os: "l", en: "SCAP compliance", fr: "Conformité SCAP" },
    { name: "Autoruns", url: "https://learn.microsoft.com/en-us/sysinternals/downloads/autoruns", mod: "persistence", os: "w", en: "Programs launched at startup", fr: "Programmes lancés au démarrage" },
    { name: "SkillSpector", url: "https://github.com/NVIDIA/skillspector", mod: "ai", os: "wlm", en: "AI agent skills review", fr: "Contrôle des skills d'agents IA" },
    { name: "Snyk Agent Scan", url: "https://github.com/snyk/agent-scan", mod: "ai", os: "wlm", en: "MCP and AI agent configs", fr: "Configs MCP et agents IA" },
    { name: "Docker", url: "https://github.com/docker/cli", mod: "containers", os: "wlm", en: "Exposed containers", fr: "Conteneurs exposés" },
    { name: "Restic", url: "https://github.com/restic/restic", mod: "backups", os: "wlm", en: "Backups", fr: "Sauvegardes" },
    { name: "BorgBackup", url: "https://github.com/borgbackup/borg", mod: "backups", os: "lm", en: "Backups", fr: "Sauvegardes" },
    { name: "PingCastle", url: "https://github.com/netwrix/pingcastle", mod: "hardening", os: "w", en: "Active Directory audit", fr: "Audit Active Directory" },
    { name: "rkhunter", url: "https://rkhunter.sourceforge.net/", mod: "runtime", os: "l", en: "Rootkit detection", fr: "Détection de rootkits" },
    { name: "chkrootkit", url: "https://www.chkrootkit.org/", mod: "runtime", os: "l", en: "Rootkit detection", fr: "Détection de rootkits" },
    { name: "FreeIPA / Samba AD", url: "https://github.com/freeipa/freeipa-healthcheck", mod: "hardening", os: "l", en: "Active Directory audit on Linux", fr: "Audit d'annuaire AD sous Linux" },
  ];
  // Third-party security tools Vision checks when present (never installs them)
  const EXTRA_TOOLS = [
    { name: "ClamAV", os: "wlm" }, { name: "CrowdSec", os: "wlm" }, { name: "Tailscale", os: "wlm" },
    { name: "WireGuard", os: "wlm" }, { name: "Fail2ban", os: "l" }, { name: "fwupd", os: "l" }, { name: "winget", os: "w" },
  ];
  // Commands that ship with the OS: nothing to install
  const NATIVE = {
    w: "PowerShell, netsh, netstat, ipconfig, net, sc, schtasks, tasklist, auditpol, bcdedit, manage-bde, dsregcmd, w32tm, rasdial",
    l: "systemctl, journalctl, ss, ip, nft, ufw, firewall-cmd, sysctl, lsblk, dmesg, mokutil, aa-status, getenforce, getsebool, semanage, apt-get, dnf, pacman, apk, needs-restarting, timedatectl, chronyc, nmcli, realm, crontab, zpool",
    m: "launchctl, softwareupdate, spctl, csrutil, fdesetup, defaults, dscl, diskutil, scutil, sw_vers, vm_stat, ifconfig, brew",
    all: "openssl, ssh, sshd, git, gpg, lsof, ps",
  };
  const OS_LABEL = { w: "WIN", l: "LNX", m: "MAC" };
  const osText = (os) => ["l", "w", "m"].filter((k) => os.includes(k)).map((k) => OS_LABEL[k]).join(" / ");

  const MODULES = [
    { name: "network", cat: "network", os: "LNX / WIN / MAC", enTitle: "Zero-Trust Network & Egress", frTitle: "Réseau Zero-Trust & flux sortants", enDesc: "Listening sockets, Block/Allow firewall precedence, outbound shells/C2 ports, VPNs, Wi-Fi/Bluetooth hygiene.", frDesc: "Ports en écoute, priorité Block/Allow pare-feu, shells/C2 sortants, tunnels VPN et hygiène Wi-Fi/Bluetooth." },
    { name: "crypto", cat: "crypto", os: "LNX / WIN / MAC", enTitle: "PQC, TLS, SSH & Root CAs", frTitle: "PQC, TLS, SSH & Root CAs", enDesc: "OpenSSH/TLS 1.3 ML-KEM classification, unencrypted SSH/PEM keys, Schannel/crypto-policies, GPG, Windows Root CAs.", frDesc: "Classification ML-KEM OpenSSH/TLS 1.3, clés privées en clair, Schannel/crypto-policies, GPG et Root CA Windows." },
    { name: "ai", cat: "ai", os: "LNX / WIN / MAC", enTitle: "Local AI, MCP & Agent Skills", frTitle: "IA locale, MCP & skills", enDesc: "Exposed inference ports (Ollama, LM Studio, ComfyUI), MCP env secrets, poisoned SKILL.md rules, optional external scanners.", frDesc: "Ports IA exposés (Ollama, LM Studio, ComfyUI), tokens MCP en clair, SKILL.md piégés et scanners optionnels." },
    { name: "appsec", cat: "ai", os: "LNX / WIN / MAC", enTitle: "Plaintext .env, SCA, Secrets & SAST", frTitle: ".env en clair, SCA, secrets & SAST", enDesc: "Native plaintext .env audit (vs SOPS/dotenvx, 0600, Git tracking), plus opt-in OSV-Scanner, Trivy, Gitleaks, Hadolint, Semgrep.", frDesc: "Audit natif .env en clair vs SOPS/dotenvx (0600, Git) + wrappers opt-in OSV-Scanner, Trivy, Gitleaks, Hadolint, Semgrep." },
    { name: "hardening", cat: "hardening", os: "LNX / WIN / MAC", enTitle: "OS, Boot & Real MAC Depth", frTitle: "OS, démarrage & couverture MAC réelle", enDesc: "Secure Boot, TPM, BitLocker/LUKS/FileVault, unconfined AppArmor/SELinux daemons, ASR per-rule, Exploit Protection, Posture DLP.", frDesc: "Secure Boot, TPM, chiffrement disque, daemons unconfined AppArmor/SELinux, ASR règle par règle, Exploit Protection, DLP." },
    { name: "persistence", cat: "runtime", os: "LNX / WIN / MAC", enTitle: "Startup, WMI & Privilege Drift", frTitle: "Persistance, WMI & privilèges", enDesc: "Authenticode/codesign checks, Run keys, unquoted services, WMI root\\subscription, ld.so.preload, crons, opt-in autorunsc.", frDesc: "Signatures Authenticode/codesign, Run keys, WMI root\\subscription, ld.so.preload, crons et autorunsc opt-in." },
    { name: "runtime", cat: "runtime", os: "LNX / WIN / MAC", enTitle: "24h Events, Sigma & Sysmon", frTitle: "Événements 24 h, Sigma & Sysmon", enDesc: "24h critical logs, WFP/EDRSilencer detection, reverse-shell cmdlines, offline JSON Sigma rules, passive Sysmon, rkhunter/chkrootkit.", frDesc: "Journaux critiques 24h, WFP/EDRSilencer, lignes de commande suspectes, règles Sigma JSON, Sysmon passif et rkhunter/chkrootkit." },
    { name: "cve", cat: "ai", os: "LNX / WIN / MAC", enTitle: "CVEs, CISA KEV & CERT-FR", frTitle: "CVE, CISA KEV & CERT-FR", enDesc: "Trivy container & rootfs CVE scans with exact Compose/project targets plus opt-in CISA KEV & ANSSI CERT-FR correlation.", frDesc: "Scans Trivy avec cible exacte projet/conteneur + corrélation opt-in CISA KEV et ANSSI CERT-FR." },
    { name: "containers", cat: "network", os: "LNX / WIN / MAC", enTitle: "Docker Exposure & Bench", frTitle: "Conteneurs Docker & Bench", enDesc: "Detects 0.0.0.0 UFW bypasses, --privileged containers, docker.sock mounts, dangerous CapAdd, unconfined seccomp, and root users.", frDesc: "Contournements UFW (0.0.0.0), --privileged, montages docker.sock, CapAdd à risque, seccomp désactivé et users root." },
    { name: "browsers", cat: "hardening", os: "LNX / WIN / MAC", enTitle: "Extensions, Forced Policies & Proxies", frTitle: "Extensions, stratégies & proxys", enDesc: "SHA-256 browser extension baselines, high-risk permissions, forced GPO/plist policies, active PAC proxies, offline blocklists.", frDesc: "Baselines d'extensions Chrome/Edge/Firefox, permissions à risque, politiques forcées et proxys PAC." },
    { name: "updates", cat: "hardening", os: "LNX / WIN / MAC", enTitle: "OS, Firmware (LVFS) & Reboots", frTitle: "Mises à jour OS, firmware & redémarrages", enDesc: "Pending apt/dnf/apk/pacman security patches, fwupdmgr UEFI/TPM firmware, HotFix/winget, macOS updates, and pending reboots.", frDesc: "Correctifs de sécurité OS, firmware LVFS (fwupdmgr), HotFix/winget, mises à jour macOS et redémarrages en attente." },
    { name: "backups", cat: "runtime", os: "LNX / WIN / MAC", enTitle: "Local Dirs, Restic & BorgBackup", frTitle: "Sauvegardes, Restic & BorgBackup", enDesc: "Newest non-empty file checks plus read-only snapshot freshness across local Restic and BorgBackup repositories.", frDesc: "Fraîcheur des dossiers de backup locaux et des snapshots Restic et BorgBackup." },
    { name: "databases", cat: "ai", os: "LNX / WIN / MAC", enTitle: "Local DBs, EOL & Exposure", frTitle: "Bases de données, fin de vie & exposition", enDesc: "Credential-free inventory of Postgres, MySQL/MariaDB, Redis, MongoDB, SQL Server (EOL versions, 0.0.0.0 bindings, weak configs).", frDesc: "Inventaire sans identifiants des moteurs BDD locaux/Docker, versions EOL, exposition 0.0.0.0 et configs faibles." },
    { name: "system", cat: "hardening", os: "LNX / WIN / MAC", enTitle: "OS Lifecycle, Disks & NTP", frTitle: "Cycle de vie OS, disques & NTP", enDesc: "End-of-Life OS & Python checks, volume saturation warnings, and NTP clock synchronization.", frDesc: "Contrôle fin de vie OS/Python, saturation des disques et synchronisation horaire NTP." },
    { name: "storage", cat: "hardening", os: "LNX / WIN / MAC", enTitle: "RAM, Inodes, OOM & SMART/RAID", frTitle: "RAM, Inodes, OOM & SMART/RAID", enDesc: "Memory pressure, root inodes, 24h kernel OOM Killer events, mdadm/ZFS array health, and physical SMART disk checks.", frDesc: "Pression mémoire, inodes, événements OOM Killer 24h, santé RAID/ZFS et état matériel S.M.A.R.T." },
  ];

  let currentLang = (() => {
    try {
      const saved = localStorage.getItem("vision_site_lang");
      if (saved === "fr" || saved === "en") return saved;
    } catch (_) {}
    return "en";
  })();

  let currentFilter = "all";
  let currentPlatform = "all";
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
    renderTools();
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

  function renderTools() {
    const table = document.getElementById("tool-table");
    if (!table) return;
    const dict = I18N[currentLang];
    const match = (os) => currentPlatform === "all" || os.includes(currentPlatform);
    document.querySelectorAll(".tool-tab").forEach((btn) => {
      const key = btn.getAttribute("data-platform");
      const count = key === "all" ? TOOLS.length : TOOLS.filter((t) => t.os.includes(key)).length;
      btn.textContent = `${dict["tools.f." + key]} (${count})`;
      btn.classList.toggle("active", key === currentPlatform);
    });
    table.innerHTML = "";
    let n = 0;
    TOOLS.forEach((t) => {
      if (!match(t.os)) return;
      n += 1;
      const row = document.createElement("div");
      row.className = "mod-row";
      const cells = [
        ["mod-idx", String(n).padStart(2, "0")],
        ["mod-id", t.mod],
        ["mod-title", t.name],
        ["mod-desc", currentLang === "fr" ? t.fr : t.en],
        ["mod-os", osText(t.os)],
      ];
      cells.forEach(([cls, text]) => {
        const el = document.createElement("span");
        el.className = cls;
        if (cls === "mod-title" && t.url) {
          const a = document.createElement("a");
          a.href = t.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = text;
          el.appendChild(a);
        } else {
          el.textContent = text;
        }
        row.appendChild(el);
      });
      table.appendChild(row);
    });

    const notes = document.getElementById("tool-notes");
    if (!notes) return;
    notes.innerHTML = "";
    const addNote = (label, lines) => {
      const row = document.createElement("div");
      row.className = "tool-note";
      const l = document.createElement("span");
      l.className = "tool-note-label";
      l.textContent = label;
      const body = document.createElement("div");
      body.className = "tool-note-body";
      lines.forEach(([tag, text]) => {
        const line = document.createElement("p");
        if (tag) {
          const t = document.createElement("span");
          t.className = "tool-note-tag";
          t.textContent = tag;
          line.appendChild(t);
        }
        line.appendChild(document.createTextNode(text));
        body.appendChild(line);
      });
      row.append(l, body);
      notes.appendChild(row);
    };
    const extras = EXTRA_TOOLS.filter((t) => match(t.os));
    if (currentPlatform === "all") {
      addNote(dict["tools.extra"], [[dict["tools.common"], EXTRA_TOOLS.filter((t) => t.os === "wlm").map((t) => t.name).join(", ")],
        ...["w", "l", "m"].map((k) => [dict["tools.f." + k], EXTRA_TOOLS.filter((t) => t.os === k).map((t) => t.name).join(", ")]).filter(([, v]) => v)]);
      addNote(dict["tools.native"], [["w", "l", "m"].map((k) => [dict["tools.f." + k], NATIVE[k]]), [[dict["tools.common"], NATIVE.all]]].flat());
    } else {
      addNote(dict["tools.extra"], [["", extras.map((t) => t.name).join(", ")]]);
      addNote(dict["tools.native"], [["", NATIVE[currentPlatform] + ", " + NATIVE.all]]);
    }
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
      const promptEl = document.getElementById("cmd-prompt");
      if (promptEl) promptEl.textContent = osKey === "unix" ? "$ " : "PS> ";
    });
  });

  // Theme test: the site is red; hovering COPY turns everything blue, leaving turns it red again.
  // Once COPY has been clicked, it stays blue.
  // Keep the hero eye where it sits with the CLI drawer closed, so opening the drawer moves nothing.
  const heroCopy = document.querySelector(".hero-copy");
  const heroVisual = document.querySelector(".hero-visual");
  const cliDrawer = document.querySelector(".drawer");
  const heroEl = document.querySelector(".hero");
  const heroGrid = document.querySelector(".hero-grid");
  const pinEye = () => {
    if (!heroCopy || !heroVisual || cliDrawer?.open) return;
    const offset = Math.max(0, (heroCopy.offsetHeight - heroVisual.offsetHeight) / 2);
    heroVisual.style.setProperty("--eye-top", Math.round(offset) + "px");
    // the hero is centered vertically: freeze that top offset so the drawer opens downward only
    if (heroEl && heroGrid) {
      heroEl.classList.remove("is-pinned");
      const top = heroGrid.getBoundingClientRect().top - heroEl.getBoundingClientRect().top;
      heroEl.style.setProperty("--hero-top", top + "px");
      heroEl.classList.add("is-pinned");
    }
  };
  pinEye();
  if (heroCopy) new ResizeObserver(pinEye).observe(heroCopy);
  window.addEventListener("resize", pinEye);

  const copyBtn = document.getElementById("copy-one-cmd");
  let themeLocked = false;
  const setBlue = (on) => document.documentElement.classList.toggle("theme-blue", on);
  copyBtn?.addEventListener("pointerenter", () => setBlue(true));
  copyBtn?.addEventListener("pointerleave", () => setBlue(themeLocked));
  copyBtn?.addEventListener("focus", () => setBlue(true));
  copyBtn?.addEventListener("blur", () => setBlue(themeLocked));
  copyBtn?.addEventListener("click", () => {
    themeLocked = true;
    setBlue(true);
    // the command is copied: the eye stops watching the visitor (see fx.js)
    document.documentElement.classList.add("copied");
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
  document.querySelectorAll(".seg-btn[data-media]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-media") || "png";
      currentMedia = mode;
      document.querySelectorAll(".seg-btn[data-media]").forEach((b) => {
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
  const modTabs = document.querySelectorAll("#modules .filter-tab");
  modTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.getAttribute("data-filter") || "all";
      modTabs.forEach((b) => b.classList.toggle("active", b === btn));
      renderModules();
    });
  });

  // Tool filters, by platform
  document.querySelectorAll(".tool-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentPlatform = btn.getAttribute("data-platform") || "all";
      renderTools();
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

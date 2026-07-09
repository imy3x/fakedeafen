<h1 align="center">FakeDeafen</h1>

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=111111&height=200&section=header&text=FakeDeafen&fontSize=60&fontColor=ffffff" width="100%" alt="FakeDeafen Header">
</p>

<p align="center">
  <img src="https://readme-typing-svg.herokuapp.com/?font=Righteous&size=24&color=888888&center=true&vCenter=true&width=600&height=50&duration=3000&lines=Fake+Mute+And+Deafen+States;Keep+Your+Local+Audio+Intact;Appear+Video+On+While+Camera+Is+Off" alt="Typing"/>
</p>

<p align="center">
  <a href="https://github.com/itskonv1/fakedeafen/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/License-GPL--3.0-black?style=for-the-badge" alt="License: GPL-3.0">
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/Compatibility-Vencord%20%7C%20Equicord-lightgrey?style=for-the-badge" alt="Compatibility">
  </a>
</p>

<p align="center">
    <b>Pretend you're muted, deafened, or on camera while your local voice state stays completely untouched. Perfect for listening to every bit of drama without anyone knowing.</b>
</p>

> [!TIP]
> Perfect for pretending you're AFK while staying completely in the loop.

---

<h2 align="center">
  <img src="https://img.icons8.com/?size=100&id=YSWCDCSF4H3N&format=png&color=888888ff" width="22"> Features
</h2>

```text
FakeDeafen Features:
• Fake Mute    : Appear muted while still talking normally
• Fake Deafen  : Appear deafened while still hearing everything
• Fake Video   : Show your camera as enabled without streaming video
• Auto Mute    : Automatically fake mute when fake deafen is enabled
• Native Patch : Patches Discord's voice state payload directly
```

---

<h2 align="center">
  <img src="https://img.icons8.com/?size=100&id=YSWCDCSF4H3N&format=png&color=888888ff" width="22"> Installation
</h2>

### Method 1: One-Command Setup (Full Equicord & Plugin Installation)

If you do not have Equicord installed yet, this single command handles the entire setup (clones Equicord, sets up this plugin, installs dependencies, builds, and injects):

**Linux / macOS:**
```bash
curl -sSL https://raw.githubusercontent.com/itskonv1/fakedeafen/main/install.sh | bash
```

**Windows :**
```cmd
powershell -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/itskonv1/fakedeafen/main/install.ps1 | iex"
```

> [!IMPORTANT]
> Make sure to completely restart Discord (close it from system tray or task manager, then reopen) once the script completes.

---

### Method 2: Manual Installation

If you already have a Vencord or Equicord repository clone:

1. Clone this repository into your `src/userplugins` directory:
   ```bash
   git clone https://github.com/itskonv1/fakedeafen.git src/userplugins/fakedeafen
   ```
2. Install dependencies, build, and inject:
   ```bash
   pnpm install --frozen-lockfile
   pnpm build
   pnpm inject
   ```
3. Restart Discord completely, open settings, and toggle **FakeDeafen** under the **UserPlugins** section.

---

<h2 align="center">
  <img src="https://img.icons8.com/?size=100&id=YSWCDCSF4H3N&format=png&color=888888ff" width="22"> Settings Configuration
</h2>

You can customize the plugin's behavior under Settings → Plugins → UserPlugins:

```text
Plugin Settings:
• Auto Mute : Automatically fake mute whenever Fake Deafen is enabled
```

---

<br>

<p align="center">
  Developed by <b>@kon</b>.
  <br><br>
  Found a bug? Have an idea? Feel free to open an issue or submit a pull request, contributions are always welcome :)
</p>

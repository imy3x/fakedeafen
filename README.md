<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:0d0e12,45:2b2f38,80:8d94a0,100:d8dce3&height=210&section=header&text=FakeDeafen&fontSize=58&fontColor=ffffff&fontAlignY=38&desc=look%20deaf%20in%20vc%20while%20hearing%20all%20the%20tea&descSize=16&descAlignY=62&animation=fadeIn" width="100%" alt="FakeDeafen Banner" />

  <p>
    <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=18&duration=2600&pause=1000&color=D4D8DF&center=true&vCenter=true&width=580&height=36&lines=pretend+ur+deaf+and+hear+all+the+drama;shows+on+ur+own+screen+too+not+just+theirs;zero+mic+blip+zero+awkward+silence;runs+clean+on+equicord+and+vencord" alt="FakeDeafen Tagline" />
  </p>

  <p>
    <a href="https://github.com/itskonv1/fakedeafen/blob/main/LICENSE">
      <img src="https://img.shields.io/badge/License-GPL%203-1a1c22?style=for-the-badge&logo=gnu&logoColor=d8dce3&labelColor=0e0f13" alt="GPL 3 License" />
    </a>
    <img src="https://img.shields.io/badge/Works%20On-Equicord%20%7C%20Vencord-9aa1ad?style=for-the-badge&logo=discord&logoColor=ffffff&labelColor=1a1c22" alt="Equicord and Vencord" />
    <img src="https://img.shields.io/badge/TypeScript-Strict-c4cad4?style=for-the-badge&logo=typescript&logoColor=1a1c22&labelColor=1a1c22" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Audio%20Cutout-0ms-d8dce3?style=for-the-badge&labelColor=1a1c22" alt="Zero Audio Cutout" />
  </p>
</div>

<br />

<h2 align="center">
  <img src="https://img.icons8.com/fluency-systems-filled/48/d8dce3/headphones.png" width="24" align="absmiddle" alt="Features" />
  &nbsp;What This Thing Does
</h2>

<p align="center">
  most fake deafen plugins mute ur real mic for a split second just to force a packet which cuts ur voice mid sentence and leaves ur own screen looking normal while everyone else sees u deaf
  <br /><br />
  this one pushes straight through discord gateway and patches local voice state too so ur own sidebar and call tile match what everyone else sees while ur mic and headphones stay wide open
</p>

<br />

| | Toggle | Where To Click | What Happens |
| :---: | :--- | :--- | :--- |
| <img src="https://img.icons8.com/fluency-systems-filled/48/d8dce3/no-microphone.png" width="22" alt="Fake Mute" /> | **Fake Mute** | Mute arrow menu | shows the muted mic icon to everyone and on ur own screen while u can still talk whenever u feel like it |
| <img src="https://img.icons8.com/fluency-systems-filled/48/d8dce3/mute.png" width="22" alt="Fake Deafen" /> | **Fake Deafen** | Deafen arrow menu | makes u look totally afk in vc while u hear every single word they say about u |
| <img src="https://img.icons8.com/fluency-systems-filled/48/d8dce3/video-call.png" width="22" alt="Fake Video" /> | **Fake Video** | Camera arrow menu | shows ur cam icon on in vc while ur real webcam stays completely off |
| <img src="https://img.icons8.com/fluency-systems-filled/48/d8dce3/synchronize.png" width="22" alt="Direct Push" /> | **Direct Push** | Automatic | sends opcode 4 straight through discord socket with zero mic cutout and zero sound hacks |

<br />

<h2 align="center">
  <img src="https://img.icons8.com/fluency-systems-filled/48/d8dce3/workflow.png" width="24" align="absmiddle" alt="How It Works" />
  &nbsp;How It Works
</h2>

```mermaid
flowchart LR
    A[Audio or Video Menu] --> B[Voice State Controller]
    B --> C[Gateway Socket Opcode 4]
    C --> D[Everyone Sees Fake Icons]
    C --> E[Local VoiceStateStore Patch]
    E --> F[Ur Sidebar and Call Tile Match]
    B -. stays live .-> G[Real Mic and Headphones]
```

> [!TIP]
> ur bottom left mute and deafen buttons keep showing ur real mic and speaker state on purpose so u never forget ur mic is still hot while the vc list and call tile show ur fake icons

<br />

<h2 align="center">
  <img src="https://img.icons8.com/fluency-systems-filled/48/d8dce3/download.png" width="24" align="absmiddle" alt="Install" />
  &nbsp;How To Install
</h2>

<p align="center">
  clone this into ur equicord or vencord userplugins folder then build and inject
</p>

```bash
git clone https://github.com/itskonv1/fakedeafen.git src/userplugins/fakedeafen
pnpm install --frozen-lockfile
pnpm build
pnpm inject
```

<p align="center">
  <b>1)</b> close discord fully from system tray and open it back up<br />
  <b>2)</b> go to user settings then plugins search for <b>FakeDeafen</b> and flip it on<br />
  <b>3)</b> restart discord once so both voice patches hook in on startup
</p>

<br />

<h2 align="center">
  <img src="https://img.icons8.com/fluency-systems-filled/48/d8dce3/settings.png" width="24" align="absmiddle" alt="Settings" />
  &nbsp;Settings
</h2>

| Option | Default | What It Does |
| :--- | :---: | :--- |
| **Auto Mute** | `On` | turns fake mute on automatically whenever u turn on fake deafen |
| **Reset On Disconnect** | `Off` | clears all fake flags the second u hop out of a voice channel |
| **Show Toasts** | `Off` | pops a quick little toast whenever u toggle a fake state |

<br />

<h2 align="center">
  <img src="https://img.icons8.com/fluency-systems-filled/48/d8dce3/folder-invoices.png" width="24" align="absmiddle" alt="Files" />
  &nbsp;Project Files
</h2>

```text
fakedeafen/
├── index.tsx        plugin entry context menus and discord patches
├── voiceState.ts    gateway socket push fake flags and local store overrides
├── settings.ts      plugin settings and live auto mute hook
├── types.ts         shared typescript types and override helpers
└── README.md
```

<br />

<div align="center">
  <p>
    made by <b>@kon</b>
    <br />
    if discord breaks a patch after an update just open an issue or drop a pr
  </p>
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:d8dce3,20:8d94a0,55:2b2f38,100:0d0e12&height=110&section=footer" width="100%" alt="FakeDeafen Footer" />
</div>

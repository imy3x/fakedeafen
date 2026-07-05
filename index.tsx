/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import definePlugin from "@utils/types";
import { Menu } from "@webpack/common";

import { VoiceStateService } from "./service";
import { settings } from "./settings";
import { applyOverrides, createDefaultFlags, type FakeVoiceFlags, type VoiceStateKey, type VoiceStatePayload } from "./types";

let service: VoiceStateService | null = null;
let flags: FakeVoiceFlags = createDefaultFlags();

function handleToggle(key: VoiceStateKey): void {
    flags[key] = !flags[key];
    service?.triggerUpdate();
}

export default definePlugin({
    name: "FakeDeafen",
    description: "Pretend ur deaf while secretly listening to every bit of drama",
    authors: [{ id: 1128391811136770128n, name: "@kon" }],
    tags: ["Voice", "Privacy"],

    settings,

    contextMenus: {
        "audio-device-context"(children, data) {
            if (data?.renderInputDevices) {
                children.push(
                    <Menu.MenuSeparator />,
                    <Menu.MenuCheckboxItem
                        id="fake-mute"
                        label="Fake Mute"
                        checked={flags.selfMute}
                        action={() => handleToggle("selfMute")}
                    />
                );
            }

            if (data?.renderOutputDevices) {
                children.push(
                    <Menu.MenuSeparator />,
                    <Menu.MenuCheckboxItem
                        id="fake-deafen"
                        label="Fake Deafen"
                        checked={flags.selfDeaf}
                        action={() => handleToggle("selfDeaf")}
                    />
                );
            }
        },

        "video-device-context"(children) {
            children.push(
                <Menu.MenuSeparator />,
                <Menu.MenuCheckboxItem
                    id="fake-video"
                    label="Fake Video"
                    checked={flags.selfVideo}
                    action={() => handleToggle("selfVideo")}
                />
            );
        }
    },

    modifyVoiceState(voiceState: VoiceStatePayload): VoiceStatePayload {
        return applyOverrides(voiceState, flags, settings.store.autoMute);
    },

    patches: [
        {
            find: "voiceServerPing(){",
            replacement: [
                {
                    match: /voiceStateUpdate\((\w+)\){(.{0,10})guildId:/,
                    replace: "voiceStateUpdate($1){$1=$self.modifyVoiceState($1);$2guildId:"
                }
            ]
        }
    ],

    start() {
        flags = createDefaultFlags();
        service = new VoiceStateService();
    },

    stop() {
        if (service) {
            service.dispose();
            service = null;
        }
        flags = createDefaultFlags();
    }
});

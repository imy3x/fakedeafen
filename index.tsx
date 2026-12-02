/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import definePlugin from "@utils/types";
import { Menu } from "@webpack/common";
import type { ReactElement } from "react";

import { setAutoMuteChangeHandler, settings } from "./settings";
import type { AudioDeviceContextData } from "./types";
import {
    getFakeVoiceFlags,
    handleAutoMuteSettingChange,
    modifyGatewayVoiceState,
    modifyLocalVoiceState,
    resetFakeVoiceState,
    toggleFakeFlag,
} from "./voiceState";

export default definePlugin({
    name: "FakeDeafen",
    description: "Appear muted, deafened, or on camera in voice channels while keeping your local audio and mic untouched.",
    authors: [{ id: 1116331098801180722n, name: "Y3X" }],
    tags: ["Voice", "Privacy"],

    settings,

    contextMenus: {
        "audio-device-context"(children, data: AudioDeviceContextData | undefined) {
            const flags = getFakeVoiceFlags();
            const items: ReactElement[] = [];

            if (data?.renderInputDevices) {
                items.push(
                    <Menu.MenuCheckboxItem
                        key="vc-fake-mute"
                        id="vc-fake-mute"
                        label="Fake Mute"
                        checked={flags.selfMute}
                        action={() => toggleFakeFlag("selfMute")}
                    />
                );
            }

            if (data?.renderOutputDevices) {
                items.push(
                    <Menu.MenuCheckboxItem
                        key="vc-fake-deafen"
                        id="vc-fake-deafen"
                        label="Fake Deafen"
                        checked={flags.selfDeaf}
                        action={() => toggleFakeFlag("selfDeaf")}
                    />
                );
            }

            if (items.length > 0) {
                children.push(
                    <Menu.MenuSeparator key="vc-fake-audio-sep" />,
                    ...items
                );
            }
        },

        "video-device-context"(children) {
            const flags = getFakeVoiceFlags();
            children.push(
                <Menu.MenuSeparator key="vc-fake-video-sep" />,
                <Menu.MenuCheckboxItem
                    key="vc-fake-video"
                    id="vc-fake-video"
                    label="Fake Video"
                    checked={flags.selfVideo}
                    action={() => toggleFakeFlag("selfVideo")}
                />
            );
        },
    },

    modifyVoiceState: modifyGatewayVoiceState,
    modifyLocalVoiceState,

    patches: [
        {
            find: "voiceServerPing(){",
            replacement: {
                match: /voiceStateUpdate\((\i)\)\{(.{0,10})guildId:/,
                replace: "voiceStateUpdate($1){$1=$self.modifyVoiceState($1);$2guildId:",
            },
        },
        {
            find: "isSelfMutedTemporarily(),selfDeaf:",
            replacement: {
                match: /(\i)\.merge\(\{selfMute:(\i),selfDeaf:(\i)\}\)/g,
                replace: "$1.merge($self.modifyLocalVoiceState({selfMute:$2,selfDeaf:$3}))",
            },
        },
    ],

    start() {
        resetFakeVoiceState(false);
        setAutoMuteChangeHandler(handleAutoMuteSettingChange);
    },

    stop() {
        setAutoMuteChangeHandler(null);
        resetFakeVoiceState(true);
    },
});

/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "@api/Settings";
import { OptionType } from "@utils/types";

let autoMuteChangeHandler: (() => void) | null = null;

export function setAutoMuteChangeHandler(handler: (() => void) | null): void {
    autoMuteChangeHandler = handler;
}

export const settings = definePluginSettings({
    autoMute: {
        description: "Automatically enable Fake Mute whenever Fake Deafen is active",
        type: OptionType.BOOLEAN,
        default: true,
        onChange() {
            autoMuteChangeHandler?.();
        },
    },
    resetOnDisconnect: {
        description: "Reset Fake Mute, Fake Deafen, and Fake Video when leaving a voice channel",
        type: OptionType.BOOLEAN,
        default: false,
    },
    showToasts: {
        description: "Show a quick toast notification when toggling a fake voice state",
        type: OptionType.BOOLEAN,
        default: false,
    },
});

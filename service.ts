/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { sleep } from "@utils/misc";
import { findByPropsLazy } from "@webpack";

const MediaEngineActions = findByPropsLazy("toggleSelfMute");
const NotificationSettingsStore = findByPropsLazy("getDisableAllSounds", "getState");

export class VoiceStateService {
    private updating = false;
    private aborted = false;

    public async triggerUpdate(): Promise<void> {
        if (this.aborted || this.updating) return;
        this.updating = true;

        const state = NotificationSettingsStore.getState();
        const oldDisabled = state?.disabledSounds ? [...state.disabledSounds] : [];

        if (state?.disabledSounds) {
            const sounds = new Set(state.disabledSounds);
            if (!sounds.has("mute")) state.disabledSounds.push("mute");
            if (!sounds.has("unmute")) state.disabledSounds.push("unmute");
        }

        try {
            await sleep(50);
            if (this.aborted) return;

            await MediaEngineActions.toggleSelfMute();

            await sleep(100);
            if (this.aborted) return;

            await MediaEngineActions.toggleSelfMute();
        } catch (error) {
            console.error("[FakeDeafen] Voice state update failed:", error);
        } finally {
            if (state && state.disabledSounds) {
                state.disabledSounds = oldDisabled;
            }
            this.updating = false;
        }
    }

    public dispose(): void {
        this.aborted = true;
        this.updating = false;
    }
}

/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { Logger } from "@utils/Logger";
import { findByPropsLazy } from "@webpack";
import { ChannelStore, MediaEngineStore, SelectedChannelStore, showToast } from "@webpack/common";

import { settings } from "./settings";
import {
    applyLocalAudioOverrides,
    applyVoiceOverrides,
    createDefaultFlags,
    type FakeVoiceFlagKey,
    type FakeVoiceFlags,
    FLAG_LABELS,
    type GatewayModuleLike,
    type LocalAudioFlags,
    type VoiceExtraPayload,
    type VoiceStatePayload,
} from "./types";

const logger = new Logger("FakeDeafen");
const GatewayModule = findByPropsLazy("getSocket") as GatewayModuleLike;

let flags: FakeVoiceFlags = createDefaultFlags();
let lastExtraPayload: VoiceExtraPayload = {};

export function getFakeVoiceFlags(): Readonly<FakeVoiceFlags> {
    return flags;
}

export function hasAnyFakeFlag(): boolean {
    return flags.selfMute || flags.selfDeaf || flags.selfVideo;
}

export function resetFakeVoiceState(restoreServerState: boolean = false): void {
    const wasActive = hasAnyFakeFlag();
    flags = createDefaultFlags();
    lastExtraPayload = {};

    if (restoreServerState && wasActive) {
        pushVoiceStateUpdate();
    }
}

export function pushVoiceStateUpdate(): void {
    const channelId = SelectedChannelStore?.getVoiceChannelId?.();
    if (!channelId) {
        return;
    }

    const socket = GatewayModule?.getSocket?.();
    if (!socket) {
        logger.warn("Gateway socket is unavailable; could not push voice state update.");
        return;
    }

    const channel = ChannelStore?.getChannel?.(channelId);
    const guildId = channel?.guild_id ?? null;
    const basePayload: VoiceStatePayload = {
        ...lastExtraPayload,
        guildId,
        channelId,
        selfMute: MediaEngineStore?.isSelfMute?.() ?? false,
        selfDeaf: MediaEngineStore?.isSelfDeaf?.() ?? false,
        selfVideo: MediaEngineStore?.isVideoEnabled?.() ?? false,
    };

    try {
        if (typeof socket.voiceStateUpdate === "function") {
            socket.voiceStateUpdate(basePayload);
            return;
        }

        if (typeof socket.send === "function") {
            const overridden = applyVoiceOverrides(basePayload, flags, settings.plain.autoMute);
            socket.send(4, {
                guild_id: overridden.guildId ?? null,
                channel_id: overridden.channelId ?? null,
                self_mute: Boolean(overridden.selfMute),
                self_deaf: Boolean(overridden.selfDeaf),
                self_video: Boolean(overridden.selfVideo),
                preferred_region: overridden.preferredRegion,
                preferred_regions: overridden.preferredRegions,
                flags: overridden.flags ?? 0,
            });
        }
    } catch (error) {
        logger.error("Failed to send voice state update", error);
    }
}

export function toggleFakeFlag(key: FakeVoiceFlagKey): void {
    flags[key] = !flags[key];
    pushVoiceStateUpdate();

    if (settings.plain.showToasts) {
        showToast({
            text: `${FLAG_LABELS[key]} ${flags[key] ? "enabled" : "disabled"}.`,
        });
    }
}

export function handleAutoMuteSettingChange(): void {
    if (flags.selfDeaf) {
        pushVoiceStateUpdate();
    }
}

export function modifyGatewayVoiceState(voiceState: VoiceStatePayload): VoiceStatePayload {
    if (!voiceState?.channelId) {
        if (settings.plain.resetOnDisconnect && hasAnyFakeFlag()) {
            flags = createDefaultFlags();
        }
        return voiceState;
    }

    lastExtraPayload = {
        preferredRegion: voiceState.preferredRegion,
        preferredRegions: voiceState.preferredRegions,
        flags: voiceState.flags,
    };

    return applyVoiceOverrides(voiceState, flags, settings.plain.autoMute);
}

export function modifyLocalVoiceState(localState: LocalAudioFlags): LocalAudioFlags {
    return applyLocalAudioOverrides(localState, flags, settings.plain.autoMute);
}

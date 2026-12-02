/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

export type FakeVoiceFlagKey = "selfMute" | "selfDeaf" | "selfVideo";

export interface FakeVoiceFlags {
    selfMute: boolean;
    selfDeaf: boolean;
    selfVideo: boolean;
}

export interface VoiceStatePayload {
    guildId?: string | null;
    channelId?: string | null;
    selfMute?: boolean;
    selfDeaf?: boolean;
    selfVideo?: boolean;
    preferredRegion?: string;
    preferredRegions?: string[];
    flags?: number;
    [key: string]: unknown;
}

export type VoiceExtraPayload = Pick<VoiceStatePayload, "preferredRegion" | "preferredRegions" | "flags">;

export interface LocalAudioFlags {
    selfMute: boolean;
    selfDeaf: boolean;
}

export interface AudioDeviceContextData {
    renderInputDevices?: boolean;
    renderOutputDevices?: boolean;
}

export interface GatewaySocketLike {
    voiceStateUpdate?(payload: VoiceStatePayload): void;
    send?(op: number, data: Record<string, unknown>): void;
}

export interface GatewayModuleLike {
    getSocket?(): GatewaySocketLike | undefined;
}

export const FLAG_LABELS: Record<FakeVoiceFlagKey, string> = {
    selfMute: "Fake Mute",
    selfDeaf: "Fake Deafen",
    selfVideo: "Fake Video",
};

export function createDefaultFlags(): FakeVoiceFlags {
    return {
        selfMute: false,
        selfDeaf: false,
        selfVideo: false,
    };
}

export function applyVoiceOverrides(
    original: VoiceStatePayload,
    flags: Readonly<FakeVoiceFlags>,
    autoMute: boolean,
): VoiceStatePayload {
    const next = { ...original };
    if (flags.selfMute) {
        next.selfMute = true;
    }
    if (flags.selfDeaf) {
        next.selfDeaf = true;
        if (autoMute) {
            next.selfMute = true;
        }
    }
    if (flags.selfVideo) {
        next.selfVideo = true;
    }
    return next;
}

export function applyLocalAudioOverrides(
    original: LocalAudioFlags,
    flags: Readonly<FakeVoiceFlags>,
    autoMute: boolean,
): LocalAudioFlags {
    let { selfMute, selfDeaf } = original;
    if (flags.selfMute) {
        selfMute = true;
    }
    if (flags.selfDeaf) {
        selfDeaf = true;
        if (autoMute) {
            selfMute = true;
        }
    }
    return { selfMute, selfDeaf };
}

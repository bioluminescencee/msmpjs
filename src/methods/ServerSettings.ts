import {Client} from "../Client.js";

/**
 * Provides methods for managing server settings
 */
export class ServerSettings {
    server: Client;
    constructor(server: Client) {
        this.server = server;
    }
    /**
     * Get whether automatic world saving is enabled on the server 
     * @returns enabled
     */
    async getAutosave() {
        return <boolean>(await this.server.callMethod('minecraft:serversettings/autosave'));
    }
    /**
     * Enable or disable automatic world saving on the server 
     * @param enable 
     * @returns enabled
     */
    async setAutosave(enable: boolean) {
        return <boolean>(await this.server.callMethod('minecraft:serversettings/autosave/set', [enable]));
    }
    /**
     * Get the current difficulty level of the server 
     * @returns difficulty
     */
    async getDifficulty() {
        return <string>(await this.server.callMethod('minecraft:serversettings/difficulty'));
    }
    /**
     * Set the difficulty level of the server 
     * @param difficulty 
     * @returns difficulty
     */
    async setDifficulty(difficulty: string) {
        return <boolean>(await this.server.callMethod('minecraft:serversettings/difficulty/set', [difficulty])); 
    }
    /**
     * Get whether allowlist enforcement is enabled (kicks players immediately when removed from allowlist) 
     * @returns enforced
     */
    async getEnforceAllowlist() {
        return <boolean>(await this.server.callMethod('minecraft:serversettings/enforce_allowlist'));
    }

    /**
     * Enable or disable allowlist enforcement (when enabled, players are kicked immediately upon removal from allowlist) 
     * @param enforce 
     * @returns enforced
     */
    async setEnforceAllowlist(enforce: boolean) {
        return <boolean>(await this.server.callMethod('minecraft:serversettings/enforce_allowlist/set', [enforce]));
    }
    /**
     * Get whether the allowlist is enabled on the server 
     * @returns used
     */
    async getUseAllowlist() {
        return <boolean>(await this.server.callMethod('minecraft:serversettings/use_allowlist'));
    }
    /**
     * Enable or disable the allowlist on the server (controls whether only allowlisted players can join) 
     * @param use 
     * @returns used
     */
    async setUseAllowlist(use: boolean) {
        return <boolean>(await this.server.callMethod('minecraft:serversettings/use_allowlist/set', [use]));
    }
    /**
     * Get the maximum number of players allowed to connect to the server 
     * @returns max
     */
    async getMaxPlayers() {
        return <number>(await this.server.callMethod('minecraft:serversettings/max_players'));
    }
    /**
     * Set the maximum number of players allowed to connect to the server 
     * @param max 
     * @returns max
     */
    async setMaxPlayers(max: number) {
        return <number>(await this.server.callMethod('minecraft:serversettings/max_players/set', [max]));
    }
    /**
     * Get the number of seconds before the game is automatically paused when no players are online 
     * @returns seconds
     */
    async getPauseWhenEmptySeconds() {
        return <number>(await this.server.callMethod('minecraft:serversettings/pause_when_empty_seconds'));
    }
    /**
     * Set the number of seconds before the game is automatically paused when no players are online 
     * @param seconds 
     * @returns seconds
     */
    async setPauseWhenEmptySeconds(seconds: number) {
        return <number>(await this.server.callMethod('minecraft:serversettings/pause_when_empty_seconds/set', [seconds]));
    }
    /**
     * Get the number of seconds before idle players are automatically kicked from the server 
     * @returns seconds
     */
    async getPlayerIdleTimeout() {
        return <number>(await this.server.callMethod('minecraft:serversettings/player_idle_timeout'));
    }
    /**
     * Set the number of seconds before idle players are automatically kicked from the server 
     * @param seconds 
     * @returns seconds
     */
    async setPlayerIdleTimeout(seconds: number) {
        return <number>(await this.server.callMethod('minecraft:serversettings/player_idle_timeout/set', [seconds]));
    }
    /**
     * Get whether flight is allowed for players in Survival mode 
     * @returns allowed
     */
    async getAllowFlight() {
        return <boolean>(await this.server.callMethod('minecraft:serversettings/allow_flight'));
    }
    /**
     * Set whether flight is allowed for players in Survival mode 
     * @param allowed 
     * @returns allowed
     */
    async setAllowFlight(allowed: boolean) {
        return <boolean>(await this.server.callMethod('minecraft:serversettings/allow_flight/set', [allowed]));
    }
    /**
     * Get the server's message of the day displayed to players 
     * @returns message
     * */
    async getMotd() {
        return <string>(await this.server.callMethod('minecraft:serversettings/motd'));
    }
    /**
     * Set the server's message of the day displayed to players 
     * @param message 
     * @returns message
     */
    async setMotd(message: string) {
        return <string>(await this.server.callMethod('minecraft:serversettings/motd/set', [message]));
    }
    /**
     * Get the spawn protection radius in blocks (only operators can edit within this area) 
     * @returns radius
     */
    async getSpawnProtectionRadius() {
        return <number>(await this.server.callMethod('minecraft:serversettings/spawn_protection_radius'));
    }
    /**
     * Set the spawn protection radius in blocks (only operators can edit within this area) 
     * @param radius 
     * @returns radius
     */
    async setSpawnProtectionRadius(radius: number) {
        return <number>(await this.server.callMethod('minecraft:serversettings/spawn_protection_radius/set', [radius]));
    }
    /**
     * Get whether players are forced to use the server's default game mode 
     * @returns forced
     */
    async getForceGameMode() {
        return <boolean>(await this.server.callMethod('minecraft:serversettings/force_game_mode'));
    }
    /**
     * Set whether players are forced to use the server's default game mode 
     * @param force 
     * @returns forced
     */
    async setForceGameMode(force: boolean) {
        return <boolean>(await this.server.callMethod('minecraft:serversettings/force_game_mode/set', [force]));
    }
    /**
     * Get the server's default game mode 
     * @returns mode
     */
    async getGameMode() {
        return <string>(await this.server.callMethod('minecraft:serversettings/game_mode'));
    }
    /**
     * Set the server's default game mode 
     * @param mode 
     * @returns mode
     */
    async setGameMode(mode: string) {
        return <string>(await this.server.callMethod('minecraft:serversettings/game_mode/set', [mode]));
    }
    /**
     * Get the server's view distance in chunks 
     * @returns distance
     */
    async getViewDistance() {
        return <number>(await this.server.callMethod('minecraft:serversettings/view_distance'));
    }
    /**
     * Set the server's view distance in chunks 
     * @param distance 
     * @returns distance
     */
    async setViewDistance(distance: number) {
        return <number>(await this.server.callMethod('minecraft:serversettings/view_distance/set', [distance]));
    }
    /**
     * Get the server's simulation distance in chunks 
     * @returns distance
     */
    async getSimulationDistance() {
        return <number>(await this.server.callMethod('minecraft:serversettings/simulation_distance'));
    }
    /**
     * Set the server's simulation distance in chunks 
     * @param distance 
     * @returns distance
     */
    async setSimulationDistance(distance: number) {
        return <number>(await this.server.callMethod('minecraft:serversettings/simulation_distance/set', [distance]));
    }
    /**
     * Get whether the server accepts player transfers from other servers 
     * @returns accepted
     */
    async getAcceptTransfers() {
        return <boolean>(await this.server.callMethod('minecraft:serversettings/accept_transfers'));
    }
    /**
     * Set whether the server accepts player transfers from other servers 
     * @param accept 
     * @returns accepted
     */
    async setAcceptTransfers(accept: boolean) {
        return <boolean>(await this.server.callMethod('minecraft:serversettings/accept_transfers/set', [accept]));
    }
    /**
     * Get the interval in seconds between server status heartbeats 
     * @returns seconds
     */
    async getStatusHeartbeatInterval() {
        return <number>(await this.server.callMethod('minecraft:serversettings/status_heartbeat_interval'));
    }
    /**
     * Set the interval in seconds between server status heartbeats 
     * @param seconds 
     * @returns seconds
     */
    async setStatusHeartbeatInterval(seconds: number) {
        return <number>(await this.server.callMethod('minecraft:serversettings/status_heartbeat_interval/set', [seconds]));
    }
    /**
     * Get the permission level required for operator commands 
     * @returns level
     */
    async getOperatorUserPermissionLevel() {
        return <number>(await this.server.callMethod('minecraft:serversettings/operator_user_permission_level'));
    }
    /**
     * Set the permission level required for operator commands 
     * @param level 
     * @returns level
     */
    async setOperatorUserPermissionLevel(level: number) {
        return <number>(await this.server.callMethod('minecraft:serversettings/operator_user_permission_level/set', [level]));
    }
    /**
     * Get whether the server hides online player information from status queries 
     * @returns hidden
     */
    async getHideOnlinePlayers() {
        return <boolean>(await this.server.callMethod('minecraft:serversettings/hide_online_players'));
    }
    /**
     * Set whether the server hides online player information from status queries 
     * @param hide 
     * @returns hidden
     */
    async setHideOnlinePlayers(hide: boolean) {
        return <boolean>(await this.server.callMethod('minecraft:serversettings/hide_online_players/set', [hide]));
    }
    /**
     * Get whether the server responds to connection status requests 
     * @returns enabled
     */
    async getStatusReplies() {
        return <boolean>(await this.server.callMethod('minecraft:serversettings/status_replies'));
    }
    /**
     * Set whether the server responds to connection status requests 
     * @param enable 
     * @returns enabled
     */
    async setStatusReplies(enable: boolean) {
        return <boolean>(await this.server.callMethod('minecraft:serversettings/status_replies/set', [enable]));
    }
    /**
     * Get the entity broadcast range as a percentage 
     * @returns percentage
     */
    async getEntityBroadcastRange() {
        return <number>(await this.server.callMethod('minecraft:serversettings/entity_broadcast_range'));
    }
    /**
     * Set the entity broadcast range as a percentage 
     * @param percentage 
     * @returns percentage
     */
    async setEntityBroadcastRange(percentage: number) {
        return <number>(await this.server.callMethod('minecraft:serversettings/entity_broadcast_range/set', [percentage]));
    }
}
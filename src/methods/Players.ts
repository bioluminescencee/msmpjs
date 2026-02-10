import {KickPlayer} from "../minecraft/KickPlayer.js";
import {Player} from "../minecraft/Player.js";
import {Client} from "../Client.js";

/**
 * Provides methods for managing connected players
 */
export class Players {
    server: Client;
    constructor(server: Client) {
        this.server = server;
    }
    /**
     * Get all connected players
     * @returns An array of all connected players
     */
    async getConnectedPlayers() {
        let res = <Player[]>(await this.server.callMethod('minecraft:players'));
        return res;
    }
    /**
     * Kicks the specified players from the server.
     * @param players Any number of KickPlayers to kick
     * @returns An array of all kicked players
     */
    async kickPlayers(...players: KickPlayer[]) {
        let res = <Player[]>(await this.server.callMethod('minecraft:players/kick', [players]));
        return res;
    }
}
import {Player} from "../minecraft/Player.js";
import { Client } from "../Client.js";

/**
 * Provides methods for managing the allowlist
 */
export class Allowlist {
    server: Client;
    constructor(server: Client) {
        this.server = server;
    }
    /**
     * Set the allowlist to the specified player names.
     * @param names An array of player names to set the allowlist to
     * @returns An updated array of players on the allowlist
     */
    async setPlayers(names: string[]) {
        let res = <Player[]>(await this.server.callMethod('minecraft:allowlist/set', [names.map(n => { return { name: n } })]));
        return res;
    }
    /**
     * Add the specified player names to the allowlist.
     * @param names Any number of player names to add to the allowlist
     * @returns An updated array of players on the allowlist
     */
    async addPlayers(...names: string[]) {
        let res = <Player[]>(await this.server.callMethod('minecraft:allowlist/add', [names.map(n => { return { name: n } })]));
        return res;
    }
    /**
     * Removes the specified player names from the allowlist.
     * @param names Any number of players to remove from the allowlist
     * @returns An updated array of players on the allowlist
     */
    async removePlayers(...names: string[]) {
        let res = <Player[]>(await this.server.callMethod('minecraft:allowlist/remove', [names.map(n => { return { name: n } })]));
        return res;
    }
    /**
     * Clears the allowlist
     * @returns An updated array of players on the allowlist
     */
    async clearPlayers() {
        let res = <Player[]>(await this.server.callMethod('minecraft:allowlist/clear'));
        return res;
    }
    /**
     * Gets the allowlist
     * @returns An updated array of players on the allowlist
     */
    async getPlayers() {
        let res = <Player[]>(await this.server.callMethod('minecraft:allowlist'));
        return res;
    }

}
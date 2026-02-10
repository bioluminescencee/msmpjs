import {UserBan} from "../minecraft/UserBan.js";
import {Client} from "../Client.js";

/**
 * Provides methods for managing the ban list
 */
export class Bans {
    server: Client;
    constructor(server: Client) {
        this.server = server;
    }
    /**
     * Gets the ban list
     * @returns An updated ban list
     */
    async getBans() {
        let res = <UserBan[]>(await this.server.callMethod('minecraft:bans'));
        return res;
    }
    /**
     * Sets the ban list to the specified bans.
     * @param bans An array of bans to set the ban list to
     * @returns An updated ban list
     */
    async setBans(bans: UserBan[]) {
        let res = <UserBan[]>(await this.server.callMethod('minecraft:bans/set', [bans]));
        return res;
    }
    /**
     * Adds the specified bans to the ban list.
     * @param bans Any number of bans to add to the ban list
     * @returns An updated ban list
     */
    async addBans(...bans: UserBan[]) {
        let res = <UserBan[]>(await this.server.callMethod('minecraft:bans/add', [bans]));
        return res;
    }
    /**
     * Removes the specified player names from the ban list.
     * @param names Any number of player names to remove from the ban list
     * @returns An updated ban list
     */
    async removePlayers(...names: string[]) {
        let res = <UserBan[]>(await this.server.callMethod('minecraft:bans/remove', [names.map(n => { return { name: n } })]));
        return res;
    }
    /**
     * Clears the ban list
     * @returns An updated ban list
     */
    async clearPlayers() {
        let res = <UserBan[]>(await this.server.callMethod('minecraft:bans/clear'));
        return res;
    }
}
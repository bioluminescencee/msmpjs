import {Operator} from "../minecraft/Operator.js";
import {Player} from "../minecraft/Player.js";
import {Client} from "../Client.js";

/**
 * Provides methods for managing the operator list
 */
export class Operators {
    server: Client;
    constructor(server: Client) {
        this.server = server;
    }
    /**
     * Gets all oped players
     * @returns An updated list of operators
     */
    async getPlayers() {
        let res = <Operator[]>(await this.server.callMethod('minecraft:operators'));
        return res;
    }
    /**
     * Sets all oped players
     * @param players An array of operators to set the operators list to
     * @returns An updated list of operators
     */
    async setPlayers(players: Operator[]) {
        let res = <Operator[]>(await this.server.callMethod('minecraft:operators/set', [players]));
        return res;
    }
    /**
     * Adds the specified operators to the operators list.
     * @param players Any number of operators to add to the operators list
     * @returns An updated list of operators
     */
    async addPlayers(...players: Operator[]) {
        let res = <Operator[]>(await this.server.callMethod('minecraft:operators/add', [players]));
        return res;
    }
    /**
     * Removes the specified operators from the operators list.
     * @param players Any number of players to remove from the operators list
     * @returns An updated list of operators
     */
    async removePlayers(...players: Player[]) {
        let res = <Operator[]>(await this.server.callMethod('minecraft:operators/remove', [players]));
        return res;
    }
    /**
     * Clears the operators list
     * @returns An updated list of operators
     */
    async clearPlayers() {
        let res = <Operator[]>(await this.server.callMethod('minecraft:operators/clear'));
        return res;
    }
}
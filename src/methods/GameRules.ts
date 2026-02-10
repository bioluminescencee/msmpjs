import {TypedGameRule} from "../minecraft/TypedGameRule.js";
import {Client} from "../Client.js";

/**
 * Provides methods for managing game rules
 */
export class GameRules {
    server: Client;
    constructor(server: Client) {
        this.server = server;
    }
    /**
     * Gets the available game rule keys and their current values 
     * @returns An array of game rules with their keys, values, and types
     */
    async getGameRules() {
        let res = <TypedGameRule[]>(await this.server.callMethod('minecraft:gamerules'));
        return res;
    }
    /**
     * Updates a game rule value
     * @param key The key of the game rule
     * @param value The value for the game rule
     * @returns The updated game rule
     */
    async setGameRule(key: string, value: string) {
        let res = <TypedGameRule>(await this.server.callMethod('minecraft:gamerules/set', [{ value, key }]));
        return res;
    }
}
import {ServerState} from "../minecraft/ServerState.js";
import {SystemMessage} from "../minecraft/SystemMessage.js";
import {Client} from "../Client.js";

/**
 * Provides methods for managing general server functions.
 */
export class ServerMethods {
    server: Client;
    constructor(server: Client) {
        this.server = server;
    }
    /**
     * Gets the server status
     * @returns The server state
     */
    async getStatus() {
        let res = <ServerState>(await this.server.callMethod('minecraft:server'));
        return res;
    }
    /**
     * Saves the server state
     * @param flush Whether to save flush, ie. save all players and chunks immediately
     * @returns saving
     */
    async saveState(flush: boolean) {
        let res = <boolean>(await this.server.callMethod('minecraft:server/save', [flush]));
        return res;
    }
    /**
     * Stops the server
     * @returns stopping
     */
    async stopServer() {
        let res = <boolean>(await this.server.callMethod('minecraft:server/stop'));
        return res;
    }
    /**
     * Sends a system message
     * @param message The system message to send
     * @returns sent
     */
    async sendSystemMessage(message: SystemMessage) {
        let res = <boolean>(await this.server.callMethod('minecraft:server/system_message', [message]));
        return res;
    }
}
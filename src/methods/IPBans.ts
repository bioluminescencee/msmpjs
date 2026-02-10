import {IncomingIPBan} from "../minecraft/IncomingIPBan.js";
import {IPBan} from "../minecraft/IPBan.js";
import {Client} from "../Client.js";

/**
 * Provides methods for managing IP bans
 */
export class IPBans {
    server: Client;
    constructor(server: Client) {
        this.server = server;
    }
    /**
     * Gets the ip bans
     * @returns An updated array of ip bans
     */
    async getIPs() {
        let res = <IPBan[]>(await this.server.callMethod('minecraft:ip_bans'));
        return res;
    }
    /**
     * Sets the ip bans
     * @param ips An array of ip bans to set the ip ban list to
     * @returns An updated array of ip bans
     */
    async setIPs(ips: IPBan[]) {
        let res = <IPBan[]>(await this.server.callMethod('minecraft:ip_bans/set', [ips]));
        return res;
    }
    /**
     * Adds the specified ip bans to the ip ban list.
     * @param ips Any number of ip bans to add to the ip ban list
     * @returns An updated array of ip bans
     */
    async addIP(...ips: IncomingIPBan[]) {
        let res = <IPBan[]>(await this.server.callMethod('minecraft:ip_bans/add', [ips]));
        return res;
    }
    /**
     * Removes the specified ips from the ip ban list.
     * @param ips Any number of ip strings to remove from the ip ban list
     * @returns An updated array of ip bans
     */
    async removeIP(...ips: string[]) {
        let res = <IPBan[]>(await this.server.callMethod('minecraft:ip_bans/remove', [ips]));
        return res;
    }
    /**
     * Clears the ip ban list
     * @returns An updated array of ip bans
     */
    async clearIPs() {
        let res = <IPBan[]>(await this.server.callMethod('minecraft:ip_bans/clear'));
        return res;
    }
}
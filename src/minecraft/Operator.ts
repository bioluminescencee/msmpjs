import { Player } from "./Player.js";

export interface Operator {
    permissionLevel: number;
    bypassesPlayerLimit: boolean;
    player: Player;
}
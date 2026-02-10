import {Player} from "./Player.js";

export interface UserBan {
    reason: string;
    expires: string;
    source: string;
    player: Player;
}
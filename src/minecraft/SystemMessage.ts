import {Message} from "./Message.js";
import {Player} from "./Player.js";

export interface SystemMessage {
    receivingPlayers: Player[];
    overlay: boolean;
    message: Message;
}
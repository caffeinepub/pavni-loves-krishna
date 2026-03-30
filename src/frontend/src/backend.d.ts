import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Message {
    author: string;
    message: string;
    timestamp: bigint;
}
export interface backendInterface {
    /**
     * / Add a new love message.
     */
    addMessage(author: string, message: string): Promise<bigint>;
    /**
     * / Retrieve all love messages.
     */
    getAllMessages(): Promise<Array<Message>>;
    /**
     * / Get a specific message by id.
     */
    getMessage(id: bigint): Promise<Message>;
    /**
     * / Get total number of messages.
     */
    getMessageCount(): Promise<bigint>;
}

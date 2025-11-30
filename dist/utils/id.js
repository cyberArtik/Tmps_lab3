"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.uuid = uuid;
function uuid() {
    return Math.random().toString(36).slice(2, 10);
}

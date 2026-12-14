/*
 * Copyright (c) 2026-present Ailrid.
 * Licensed under the Apache License, Version 2.0.
 * Project: Virid WebSocket
 */
import { EventMessage } from "@virid/core";

export abstract class FromWebSocketMessage extends EventMessage {
  public __virid_source: string = "websocket";
  public __virid_message_type: string = "";
  public abstract __virid_websocket_url: string;
}

export abstract class ToWebSocketMessage extends EventMessage {
  public abstract __virid_websocket_url: string;
  public abstract __virid_message_type: string;
}

export class ConnectWebSocketMessage extends EventMessage {
  constructor(public url: string) {
    super();
  }
}

export class DisconnectWebSocketMessage extends EventMessage {
  constructor(public url: string) {
    super();
  }
}

export class WebSocketOpenedMessage extends EventMessage {
  constructor(public url: string) {
    super();
  }
}

export enum WebSocketCloseCode {
  ManualClose,
  HeartbeatTimeout,
  NetworkError,
}

export class WebSocketClosedMessage extends EventMessage {
  constructor(
    public url: string,
    public code: WebSocketCloseCode,
    public reason: string,
  ) {
    super();
  }
}

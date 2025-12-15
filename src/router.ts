// MCP Server Router
export class Router {
  private routes: Map<string, Handler>;
  
  constructor() {
    this.routes = new Map();
  }
  
  public addRoute(path: string, handler: Handler): void {
    this.routes.set(path, handler);
  }
  
  public getHandler(path: string): Handler | undefined {
    return this.routes.get(path);
  }
}

export interface Handler {
  handle(request: Request, env: Env, ctx: ExecutionContext): Promise<Response>;
}

interface Env {
  MCP_DB: D1Database;
  MCP_CACHE: KVNamespace;
  MCP_SECRET: string;
}

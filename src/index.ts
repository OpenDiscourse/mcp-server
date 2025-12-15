// MCP Server - Cloudflare Workers Implementation
// Main entry point for the MCP (Minecraft Classic Protocol) server

import { MCPServer } from './mcp-server';
import { Router } from './router';
import { AuthHandler } from './auth';
import { GameHandler } from './game';
import { ChatHandler } from './chat';

// Initialize MCP Server
export const mcpServer = new MCPServer();

// Set up routes
const router = new Router();
router.addRoute('/auth', new AuthHandler());
router.addRoute('/game', new GameHandler());
router.addRoute('/chat', new ChatHandler());

// Cloudflare Workers entry point
export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    try {
      const url = new URL(request.url);
      const handler = router.getHandler(url.pathname);
      
      if (handler) {
        return await handler.handle(request, env, ctx);
      }
      
      return new Response('MCP Server - Route not found', { status: 404 });
    } catch (error) {
      console.error('MCP Server Error:', error);
      return new Response('Internal Server Error', { status: 500 });
    }
  }
};

interface Env {
  // Cloudflare Workers environment variables
  MCP_DB: D1Database;
  MCP_CACHE: KVNamespace;
  MCP_SECRET: string;
}

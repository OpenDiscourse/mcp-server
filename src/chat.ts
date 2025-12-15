// MCP Server Chat Handler
export class ChatHandler implements Handler {
  async handle(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    try {
      const url = new URL(request.url);
      const authHeader = request.headers.get('Authorization');
      
      // Basic authentication check
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return new Response(JSON.stringify({ error: 'Unauthorized' }), {
          status: 401,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      
      const token = authHeader.split(' ')[1];
      
      // Handle different chat endpoints
      if (url.pathname === '/chat/messages' && request.method === 'GET') {
        return this.handleGetMessages(request, env, ctx, token);
      } else if (url.pathname === '/chat/send' && request.method === 'POST') {
        return this.handleSendMessage(request, env, ctx, token);
      } else if (url.pathname === '/chat/history' && request.method === 'GET') {
        return this.handleGetHistory(request, env, ctx, token);
      }
      
      return new Response(JSON.stringify({ error: 'Endpoint not found or method not allowed' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' }
      });
    } catch (error) {
      console.error('Chat Error:', error);
      return new Response(JSON.stringify({ error: 'Internal server error' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  }
  
  private async handleGetMessages(request: Request, env: Env, ctx: ExecutionContext, token: string): Promise<Response> {
    // Mock get messages response
    return new Response(JSON.stringify({
      messages: [
        { id: 'msg1', sender: 'player1', content: 'Hello world!', timestamp: new Date().toISOString() },
        { id: 'msg2', sender: 'player2', content: 'Welcome to MCP server!', timestamp: new Date().toISOString() }
      ]
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  }
  
  private async handleSendMessage(request: Request, env: Env, ctx: ExecutionContext, token: string): Promise<Response> {
    const body = await request.json();
    const { message } = body;
    
    if (!message) {
      return new Response(JSON.stringify({ error: 'Message content required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }
    
    // Mock send message response
    return new Response(JSON.stringify({
      success: true,
      messageId: 'msg-' + Math.random().toString(36).substring(2, 11),
      timestamp: new Date().toISOString()
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  }
  
  private async handleGetHistory(request: Request, env: Env, ctx: ExecutionContext, token: string): Promise<Response> {
    // Mock get history response
    return new Response(JSON.stringify({
      history: [
        { id: 'hist1', sender: 'admin', content: 'Server started', timestamp: new Date(Date.now() - 86400000).toISOString() },
        { id: 'hist2', sender: 'system', content: 'Maintenance completed', timestamp: new Date(Date.now() - 3600000).toISOString() }
      ]
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

interface Handler {
  handle(request: Request, env: Env, ctx: ExecutionContext): Promise<Response>;
}

interface Env {
  MCP_DB: D1Database;
  MCP_CACHE: KVNamespace;
  MCP_SECRET: string;
}

// MCP Server Main Tests
import { mcpServer } from '../src/index';
import { MCPServer } from '../src/mcp-server';
import { Router } from '../src/router';

describe('MCP Server Core', () => {
  test('MCPServer should initialize correctly', () => {
    const server = new MCPServer();
    const info = server.getServerInfo();
    
    expect(info.version).toBe('1.0.0');
    expect(info.maxPlayers).toBe(100);
    expect(info.onlinePlayers).toBe(0);
  });
  
  test('MCPServer should handle player count correctly', () => {
    const server = new MCPServer();
    
    server.incrementPlayers();
    let info = server.getServerInfo();
    expect(info.onlinePlayers).toBe(1);
    
    server.incrementPlayers();
    info = server.getServerInfo();
    expect(info.onlinePlayers).toBe(2);
    
    server.decrementPlayers();
    info = server.getServerInfo();
    expect(info.onlinePlayers).toBe(1);
  });
  
  test('Router should manage routes correctly', () => {
    const router = new Router();
    const mockHandler = {
      handle: async () => new Response('test')
    };
    
    router.addRoute('/test', mockHandler);
    const retrievedHandler = router.getHandler('/test');
    
    expect(retrievedHandler).toBe(mockHandler);
  });
  
  test('Router should return undefined for unknown routes', () => {
    const router = new Router();
    const retrievedHandler = router.getHandler('/unknown');
    
    expect(retrievedHandler).toBeUndefined();
  });
});

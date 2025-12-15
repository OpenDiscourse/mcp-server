// MCP Server Game Handler Tests
import { GameHandler } from '../src/game';

describe('GameHandler', () => {
  let handler: GameHandler;
  
  beforeEach(() => {
    handler = new GameHandler();
  });
  
  test('should return 401 for missing authorization', async () => {
    const mockRequest = {
      method: 'GET',
      url: 'http://test.com/game/status',
      headers: new Headers()
    } as unknown as Request;
    
    const mockEnv = {} as any;
    const mockCtx = {} as any;
    
    const response = await handler.handle(mockRequest, mockEnv, mockCtx);
    expect(response.status).toBe(401);
  });
  
  test('should return game status for valid authorization', async () => {
    const mockRequest = {
      method: 'GET',
      url: 'http://test.com/game/status',
      headers: new Headers({ 'Authorization': 'Bearer valid-token' })
    } as unknown as Request;
    
    const mockEnv = {} as any;
    const mockCtx = {} as any;
    
    const response = await handler.handle(mockRequest, mockEnv, mockCtx);
    expect(response.status).toBe(200);
    
    const data = await response.json();
    expect(data.status).toBe('online');
    expect(data.players).toBeGreaterThan(0);
  });
  
  test('should handle game join requests', async () => {
    const mockRequest = {
      method: 'POST',
      url: 'http://test.com/game/join',
      headers: new Headers({ 'Authorization': 'Bearer valid-token' }),
      json: async () => ({})
    } as unknown as Request;
    
    const mockEnv = {} as any;
    const mockCtx = {} as any;
    
    const response = await handler.handle(mockRequest, mockEnv, mockCtx);
    expect(response.status).toBe(200);
    
    const data = await response.json();
    expect(data.success).toBe(true);
    expect(data.message).toContain('Joined game successfully');
  });
  
  test('should return 404 for unknown endpoints', async () => {
    const mockRequest = {
      method: 'GET',
      url: 'http://test.com/game/unknown',
      headers: new Headers({ 'Authorization': 'Bearer valid-token' })
    } as unknown as Request;
    
    const mockEnv = {} as any;
    const mockCtx = {} as any;
    
    const response = await handler.handle(mockRequest, mockEnv, mockCtx);
    expect(response.status).toBe(404);
  });
});

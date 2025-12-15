// MCP Server Authentication Tests
import { AuthHandler } from '../src/auth';

describe('AuthHandler', () => {
  let handler: AuthHandler;
  
  beforeEach(() => {
    handler = new AuthHandler();
  });
  
  test('should return 400 for missing credentials', async () => {
    const mockRequest = {
      method: 'POST',
      json: async () => ({ username: 'test' }),
      headers: new Headers()
    } as unknown as Request;
    
    const mockEnv = {} as any;
    const mockCtx = {} as any;
    
    const response = await handler.handle(mockRequest, mockEnv, mockCtx);
    expect(response.status).toBe(400);
    
    const data = await response.json();
    expect(data.error).toBe('Username and password required');
  });
  
  test('should return JWT token for valid credentials', async () => {
    const mockRequest = {
      method: 'POST',
      json: async () => ({ username: 'testuser', password: 'testpass' }),
      headers: new Headers()
    } as unknown as Request;
    
    const mockEnv = {} as any;
    const mockCtx = {} as any;
    
    const response = await handler.handle(mockRequest, mockEnv, mockCtx);
    expect(response.status).toBe(200);
    
    const data = await response.json();
    expect(data.token).toContain('mock-jwt-token-for-testuser');
    expect(data.expiresIn).toBe(3600);
  });
  
  test('should return 405 for non-POST methods', async () => {
    const mockRequest = {
      method: 'GET',
      json: async () => ({}),
      headers: new Headers()
    } as unknown as Request;
    
    const mockEnv = {} as any;
    const mockCtx = {} as any;
    
    const response = await handler.handle(mockRequest, mockEnv, mockCtx);
    expect(response.status).toBe(405);
  });
});

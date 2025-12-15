// MCP Server Chat Handler Tests
import { ChatHandler } from '../src/chat';

describe('ChatHandler', () => {
  let handler: ChatHandler;
  
  beforeEach(() => {
    handler = new ChatHandler();
  });
  
  test('should return 401 for missing authorization', async () => {
    const mockRequest = {
      method: 'GET',
      url: 'http://test.com/chat/messages',
      headers: new Headers()
    } as unknown as Request;
    
    const mockEnv = {} as any;
    const mockCtx = {} as any;
    
    const response = await handler.handle(mockRequest, mockEnv, mockCtx);
    expect(response.status).toBe(401);
  });
  
  test('should return messages for valid authorization', async () => {
    const mockRequest = {
      method: 'GET',
      url: 'http://test.com/chat/messages',
      headers: new Headers({ 'Authorization': 'Bearer valid-token' })
    } as unknown as Request;
    
    const mockEnv = {} as any;
    const mockCtx = {} as any;
    
    const response = await handler.handle(mockRequest, mockEnv, mockCtx);
    expect(response.status).toBe(200);
    
    const data = await response.json();
    expect(Array.isArray(data.messages)).toBe(true);
    expect(data.messages.length).toBeGreaterThan(0);
  });
  
  test('should handle message sending', async () => {
    const mockRequest = {
      method: 'POST',
      url: 'http://test.com/chat/send',
      headers: new Headers({ 'Authorization': 'Bearer valid-token' }),
      json: async () => ({ message: 'Hello world!' })
    } as unknown as Request;
    
    const mockEnv = {} as any;
    const mockCtx = {} as any;
    
    const response = await handler.handle(mockRequest, mockEnv, mockCtx);
    expect(response.status).toBe(200);
    
    const data = await response.json();
    expect(data.success).toBe(true);
    expect(data.messageId).toBeDefined();
  });
  
  test('should return 400 for empty messages', async () => {
    const mockRequest = {
      method: 'POST',
      url: 'http://test.com/chat/send',
      headers: new Headers({ 'Authorization': 'Bearer valid-token' }),
      json: async () => ({ message: '' })
    } as unknown as Request;
    
    const mockEnv = {} as any;
    const mockCtx = {} as any;
    
    const response = await handler.handle(mockRequest, mockEnv, mockCtx);
    expect(response.status).toBe(400);
  });
  
  test('should return chat history', async () => {
    const mockRequest = {
      method: 'GET',
      url: 'http://test.com/chat/history',
      headers: new Headers({ 'Authorization': 'Bearer valid-token' })
    } as unknown as Request;
    
    const mockEnv = {} as any;
    const mockCtx = {} as any;
    
    const response = await handler.handle(mockRequest, mockEnv, mockCtx);
    expect(response.status).toBe(200);
    
    const data = await response.json();
    expect(Array.isArray(data.history)).toBe(true);
  });
});

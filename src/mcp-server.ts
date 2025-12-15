// MCP Server Core Class
export class MCPServer {
  private version: string;
  private maxPlayers: number;
  private onlinePlayers: number;
  
  constructor() {
    this.version = '1.0.0';
    this.maxPlayers = 100;
    this.onlinePlayers = 0;
  }
  
  public getServerInfo(): { version: string; maxPlayers: number; onlinePlayers: number } {
    return {
      version: this.version,
      maxPlayers: this.maxPlayers,
      onlinePlayers: this.onlinePlayers
    };
  }
  
  public incrementPlayers(): void {
    if (this.onlinePlayers < this.maxPlayers) {
      this.onlinePlayers++;
    }
  }
  
  public decrementPlayers(): void {
    if (this.onlinePlayers > 0) {
      this.onlinePlayers--;
    }
  }
}

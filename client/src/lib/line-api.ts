interface LineMessage {
  type: 'text' | 'flex' | 'template';
  text?: string;
  altText?: string;
  contents?: any;
  template?: any;
}

interface LineNotification {
  to?: string; // User ID
  messages: LineMessage[];
}

interface LineBroadcast {
  messages: LineMessage[];
  notificationDisabled?: boolean;
}

interface LineProfile {
  userId: string;
  displayName: string;
  pictureUrl?: string;
  statusMessage?: string;
}

class LineMessagingClient {
  private channelAccessToken: string;
  private baseUrl = 'https://api.line.me/v2/bot';

  constructor(channelAccessToken: string) {
    this.channelAccessToken = channelAccessToken;
  }

  private async makeRequest(endpoint: string, method: 'GET' | 'POST' = 'POST', body?: any) {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.channelAccessToken}`,
        },
        body: body ? JSON.stringify(body) : undefined,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`LINE API error: ${response.status} ${response.statusText} - ${JSON.stringify(errorData)}`);
      }

      // Some LINE API endpoints return empty responses
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        return await response.json();
      }
      
      return { success: true };
    } catch (error) {
      console.error('LINE API request error:', error);
      throw error;
    }
  }

  async sendMessage(userId: string, messages: LineMessage[]): Promise<any> {
    return this.makeRequest('/message/push', 'POST', {
      to: userId,
      messages,
    });
  }

  async broadcastMessage(messages: LineMessage[], notificationDisabled: boolean = false): Promise<any> {
    return this.makeRequest('/message/broadcast', 'POST', {
      messages,
      notificationDisabled,
    });
  }

  async replyMessage(replyToken: string, messages: LineMessage[]): Promise<any> {
    return this.makeRequest('/message/reply', 'POST', {
      replyToken,
      messages,
    });
  }

  async getUserProfile(userId: string): Promise<LineProfile> {
    return this.makeRequest(`/profile/${userId}`, 'GET');
  }

  async getGroupMemberProfile(groupId: string, userId: string): Promise<LineProfile> {
    return this.makeRequest(`/group/${groupId}/member/${userId}`, 'GET');
  }

  async getRoomMemberProfile(roomId: string, userId: string): Promise<LineProfile> {
    return this.makeRequest(`/room/${roomId}/member/${userId}`, 'GET');
  }

  async leaveGroup(groupId: string): Promise<any> {
    return this.makeRequest(`/group/${groupId}/leave`, 'POST');
  }

  async leaveRoom(roomId: string): Promise<any> {
    return this.makeRequest(`/room/${roomId}/leave`, 'POST');
  }

  // Helper methods for common message types
  createTextMessage(text: string): LineMessage {
    return {
      type: 'text',
      text,
    };
  }

  createFlexMessage(altText: string, contents: any): LineMessage {
    return {
      type: 'flex',
      altText,
      contents,
    };
  }

  // Common notification templates for Thai business
  createCommentNotification(customerName: string, comment: string, platform: string): LineMessage {
    return this.createTextMessage(
      `💬 คอมเมนต์ใหม่จาก ${customerName}\n` +
      `แพลตฟอร์ม: ${platform}\n` +
      `ข้อความ: ${comment}\n\n` +
      `กดตอบกลับได้ที่แดชบอร์ด ThaiSocial Pro`
    );
  }

  createOrderNotification(customerName: string, orderDetails: string, amount: number): LineMessage {
    return this.createTextMessage(
      `🛒 ออเดอร์ใหม่จาก ${customerName}\n` +
      `รายการ: ${orderDetails}\n` +
      `ยอดรวม: ฿${amount.toLocaleString()}\n\n` +
      `ตรวจสอบรายละเอียดได้ที่แดชบอร์ด`
    );
  }

  createPostPublishedNotification(platform: string, content: string): LineMessage {
    return this.createTextMessage(
      `📢 โพสต์ใหม่ถูกเผยแพร่แล้ว\n` +
      `แพลตฟอร์ม: ${platform}\n` +
      `เนื้อหา: ${content.substring(0, 50)}${content.length > 50 ? '...' : ''}\n\n` +
      `ดูสถิติได้ที่แดชบอร์ด ThaiSocial Pro`
    );
  }

  createTeamInviteNotification(teamMemberName: string, role: string): LineMessage {
    return this.createTextMessage(
      `👥 สมาชิกทีมใหม่\n` +
      `ชื่อ: ${teamMemberName}\n` +
      `ตำแหน่ง: ${role}\n\n` +
      `เข้าสู่ระบบ ThaiSocial Pro เพื่อเริ่มทำงาน`
    );
  }
}

// Create singleton instance
const getLineClient = (): LineMessagingClient => {
  const channelAccessToken = import.meta.env.VITE_LINE_CHANNEL_ACCESS_TOKEN || 
                              import.meta.env.VITE_LINE_ACCESS_TOKEN || 
                              "demo_token";
  
  return new LineMessagingClient(channelAccessToken);
};

export { LineMessagingClient, getLineClient };
export type { LineMessage, LineNotification, LineBroadcast, LineProfile };

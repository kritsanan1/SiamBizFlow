interface AyrsharePost {
  post: string;
  platforms: string[];
  mediaUrls?: string[];
  scheduleDate?: string;
  shortenLinks?: boolean;
}

interface AyrshareResponse {
  id: string;
  status: string;
  postIds: Record<string, string>;
}

class AyrshareClient {
  private apiKey: string;
  private baseUrl = 'https://app.ayrshare.com/api';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async post(postData: AyrsharePost): Promise<AyrshareResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/post`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify(postData),
      });

      if (!response.ok) {
        throw new Error(`Ayrshare API error: ${response.status} ${response.statusText}`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Ayrshare post error:', error);
      throw error;
    }
  }

  async delete(postId: string): Promise<{ status: string }> {
    try {
      const response = await fetch(`${this.baseUrl}/delete`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({ id: postId }),
      });

      if (!response.ok) {
        throw new Error(`Ayrshare API error: ${response.status} ${response.statusText}`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Ayrshare delete error:', error);
      throw error;
    }
  }

  async getHistory(options?: { lastRecords?: number; lastDays?: number }): Promise<any[]> {
    try {
      const queryParams = new URLSearchParams();
      if (options?.lastRecords) {
        queryParams.append('lastRecords', options.lastRecords.toString());
      }
      if (options?.lastDays) {
        queryParams.append('lastDays', options.lastDays.toString());
      }

      const response = await fetch(`${this.baseUrl}/history?${queryParams}`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Ayrshare API error: ${response.status} ${response.statusText}`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Ayrshare history error:', error);
      throw error;
    }
  }

  async getComments(postId?: string): Promise<any[]> {
    try {
      const url = postId 
        ? `${this.baseUrl}/comments/${postId}`
        : `${this.baseUrl}/comments`;

      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Ayrshare API error: ${response.status} ${response.statusText}`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Ayrshare comments error:', error);
      throw error;
    }
  }

  async replyToComment(commentId: string, reply: string, platforms: string[]): Promise<any> {
    try {
      const response = await fetch(`${this.baseUrl}/comments/reply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          commentId,
          comment: reply,
          platforms,
        }),
      });

      if (!response.ok) {
        throw new Error(`Ayrshare API error: ${response.status} ${response.statusText}`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Ayrshare reply error:', error);
      throw error;
    }
  }

  async getAnalytics(postId?: string): Promise<any> {
    try {
      const url = postId 
        ? `${this.baseUrl}/analytics/post`
        : `${this.baseUrl}/analytics/social`;

      const body = postId ? { id: postId } : {};

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        throw new Error(`Ayrshare API error: ${response.status} ${response.statusText}`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Ayrshare analytics error:', error);
      throw error;
    }
  }

  async getUserProfile(): Promise<any> {
    try {
      const response = await fetch(`${this.baseUrl}/user`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Ayrshare API error: ${response.status} ${response.statusText}`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Ayrshare user profile error:', error);
      throw error;
    }
  }
}

// Create singleton instance
const getAyrshareClient = (): AyrshareClient => {
  const apiKey = import.meta.env.VITE_AYRSHARE_API_KEY || 
                 import.meta.env.VITE_SOCIAL_MEDIA_API_KEY || 
                 "demo_key";
  
  return new AyrshareClient(apiKey);
};

export { AyrshareClient, getAyrshareClient };
export type { AyrsharePost, AyrshareResponse };

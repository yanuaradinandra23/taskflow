
// Toggle this to 'false' to connect to the Node.js backend
// Toggle to 'true' to use browser LocalStorage (Offline Mode)
const USE_MOCK_API = true; 

const API_BASE_URL = 'http://localhost:5000/api';

// --- Real API Implementation ---
const realApi = {
  get: async <T>(endpoint: string): Promise<T> => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
    return response.json();
  },

  post: async <T>(endpoint: string, data: any): Promise<T> => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
    return response.json();
  },

  put: async <T>(endpoint: string, data: any): Promise<T> => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
    return response.json();
  },

  delete: async (endpoint: string): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
  }
};

// --- Mock API Implementation (LocalStorage) ---
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const mockApi = {
  get: async <T>(endpoint: string): Promise<T> => {
    await delay(200); // Simulate network latency

    if (endpoint === '/config') {
        return JSON.parse(localStorage.getItem('taskflow_config') || '{"disabledModules": []}') as T;
    }
    if (endpoint === '/todos') {
      return JSON.parse(localStorage.getItem('taskflow_todos') || '[]') as T;
    }
    if (endpoint === '/journal/today') {
      return JSON.parse(localStorage.getItem('taskflow_journal_today') || '{}') as T;
    }
    if (endpoint.startsWith('/pages/')) {
        const pageId = endpoint.split('/').pop();
        const content = localStorage.getItem(`taskflow_page_${pageId}`) || '';
        return { content } as any;
    }
    if (endpoint.startsWith('/chat/messages/')) {
        return JSON.parse(localStorage.getItem('taskflow_chat_messages') || '[]') as T;
    }
    
    // Generic GET for simple lists (goals, books, finance, projects, habits)
    const resource = endpoint.split('/')[1]; // e.g., 'goals' from '/goals'
    const key = `taskflow_${resource}`;
    return JSON.parse(localStorage.getItem(key) || '[]') as T;
  },

  post: async <T>(endpoint: string, data: any): Promise<T> => {
    await delay(200);

    if (endpoint === '/config') {
        localStorage.setItem('taskflow_config', JSON.stringify(data));
        return data as T;
    }

    // Mock Telegram Notification
    if (endpoint === '/notify/telegram') {
        console.log(`[Mock API] Sending Telegram to ${data.chatId}: ${data.message}`);
        // In a real app, this would hit the backend.
        return { success: true } as any;
    }

    if (endpoint === '/todos/batch') {
        const existing = JSON.parse(localStorage.getItem('taskflow_todos') || '[]');
        const updated = [...data.todos, ...existing];
        localStorage.setItem('taskflow_todos', JSON.stringify(updated));
        return {} as T;
    }
    
    if (endpoint === '/journal/today') {
        localStorage.setItem('taskflow_journal_today', JSON.stringify(data));
        return { success: true } as any;
    }

    if (endpoint.startsWith('/pages/')) {
        const pageId = endpoint.split('/').pop();
        localStorage.setItem(`taskflow_page_${pageId}`, data.content);
        return { success: true } as any;
    }

    if (endpoint === '/chat/messages') {
        const messages = JSON.parse(localStorage.getItem('taskflow_chat_messages') || '[]');
        messages.push(data);
        localStorage.setItem('taskflow_chat_messages', JSON.stringify(messages));
        return data as T;
    }

    // Generic POST
    const resource = endpoint.split('/')[1];
    const key = `taskflow_${resource}`;
    const list = JSON.parse(localStorage.getItem(key) || '[]');
    list.unshift(data); // Add to beginning
    localStorage.setItem(key, JSON.stringify(list));
    return data;
  },

  put: async <T>(endpoint: string, data: any): Promise<T> => {
    await delay(200);
    
    // Generic PUT: /resource/:id
    const parts = endpoint.split('/');
    const resource = parts[1];
    const id = parts[2];
    const key = `taskflow_${resource}`;
    
    const list = JSON.parse(localStorage.getItem(key) || '[]');
    const index = list.findIndex((item: any) => item.id === id);
    
    if (index !== -1) {
        list[index] = { ...list[index], ...data };
        localStorage.setItem(key, JSON.stringify(list));
        return list[index];
    }
    return data;
  },

  delete: async (endpoint: string): Promise<void> => {
    await delay(200);

    const parts = endpoint.split('/');
    const resource = parts[1];
    const id = parts[2];
    const key = `taskflow_${resource}`;

    let list = JSON.parse(localStorage.getItem(key) || '[]');
    list = list.filter((item: any) => item.id !== id);
    localStorage.setItem(key, JSON.stringify(list));
  }
};

export const api = USE_MOCK_API ? mockApi : realApi;

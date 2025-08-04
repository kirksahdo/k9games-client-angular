export interface AuthResponse {
  user: {
    id: number;
    documentId: string;
    username: string;
    email: string;
    provider: string;
    confirmed: boolean;
    blocked: boolean;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
  };
}

export interface RegisterRequest {
  email: string;
  username: string;
  password: string;
}

/**
 * Extended user types for BedrockPassport authentication
 */

export interface BedrockUser {
  id: string;
  email: string;
  name: string;
  displayName?: string;
  bio?: string;
  picture?: string;
  banner?: string;
  ethAddress?: string;
  provider: string;
  createdAt: string;
}
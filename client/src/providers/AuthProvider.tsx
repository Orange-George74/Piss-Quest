import React from 'react';
import { BedrockPassportProvider } from "@bedrock_org/passport";

interface AuthProviderProps {
  children: React.ReactNode;
}

/**
 * Wraps the application with the BedrockPassport provider for authentication
 */
const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  return (
    <BedrockPassportProvider
      baseUrl="https://api.bedrockpassport.com" // Base API URL - no need to change
      authCallbackUrl={`${window.location.origin}/auth/callback`} // Dynamic URL based on current domain
      tenantId="orange-abc123"  // Replace with your assigned tenant ID - you can request one at https://vibecodinglist.com/orange-id-integration
    >
      {children}
    </BedrockPassportProvider>
  );
};

export default AuthProvider;
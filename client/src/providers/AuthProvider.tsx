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
      tenantId="orange-yt89wbluy2"  // Your assigned Orange tenant ID
    >
      {children}
    </BedrockPassportProvider>
  );
};

export default AuthProvider;
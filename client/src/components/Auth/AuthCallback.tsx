import { useEffect } from 'react';
import { useBedrockPassport } from "@bedrock_org/passport";

/**
 * Auth callback component to handle redirects after authentication
 * This component processes the tokens from the auth provider
 */
function AuthCallback() {
  const { loginCallback } = useBedrockPassport();

  useEffect(() => {
    const login = async (token: string, refreshToken: string) => {
      const success = await loginCallback(token, refreshToken);
      if (success) {
        // Redirect to the main menu after successful login
        window.location.href = "/";
      }
    };

    // Get tokens from URL parameters
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const refreshToken = params.get("refreshToken");

    if (token && refreshToken) {
      login(token, refreshToken);
    }
  }, [loginCallback]);

  return (
    <div 
      style={{ 
        width: '100vw', 
        height: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        flexDirection: 'column',
        background: 'linear-gradient(to bottom, #1E3B70, #29539B)',
        color: 'white',
        fontSize: '24px',
        fontWeight: 'bold'
      }}
    >
      <div 
        style={{ 
          fontFamily: "'Comic Sans MS', cursive, sans-serif", 
          fontSize: '48px', 
          color: '#FFD700',
          marginBottom: '20px',
          textShadow: '3px 3px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000'
        }}
      >
        PISS QUEST
      </div>
      <div>Signing in...</div>
      <div 
        style={{ 
          width: '200px',
          height: '20px',
          background: 'rgba(0,0,0,0.3)',
          borderRadius: '10px',
          marginTop: '20px',
          overflow: 'hidden'
        }}
      >
        <div 
          style={{ 
            width: '60%', 
            height: '100%', 
            background: '#FFD700',
            borderRadius: '10px',
            animation: 'loading 1.5s infinite'
          }}
        />
      </div>
      <style>
        {`
          @keyframes loading {
            0% { width: 0%; }
            50% { width: 80%; }
            100% { width: 100%; }
          }
        `}
      </style>
    </div>
  );
}

export default AuthCallback;
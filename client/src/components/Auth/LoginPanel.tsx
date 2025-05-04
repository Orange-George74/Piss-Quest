import React, { useState } from 'react';
import { useBedrockPassport, LoginPanel as BedrockLoginPanel } from "@bedrock_org/passport";
import "@bedrock_org/passport/dist/style.css";
import { BedrockUser } from "../../types/bedrock";

interface LoginPanelProps {
  onClose: () => void;
}

/**
 * Custom Login Panel component that wraps the Bedrock Passport login panel
 */
const LoginPanel: React.FC<LoginPanelProps> = ({ onClose }) => {
  const { isLoggedIn, user, signOut } = useBedrockPassport();
  
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-sm">
      <div className="relative max-w-lg w-full">
        {/* Close button */}
        <button 
          onClick={onClose}
          className="absolute top-2 right-2 z-10 text-white bg-red-600 hover:bg-red-700 w-8 h-8 rounded-full flex items-center justify-center"
        >
          ✕
        </button>
        
        {isLoggedIn ? (
          // Show user profile if logged in
          <div className="bg-black/90 text-white p-8 rounded-lg border-2 border-yellow-500">
            <h2 className="text-2xl font-bold mb-4 text-yellow-300">Your Profile</h2>
            
            <div className="flex items-center mb-6">
              {user?.picture ? (
                <img 
                  src={user.picture} 
                  alt={user.name || 'User'} 
                  className="w-16 h-16 rounded-full mr-4 border-2 border-yellow-500"
                />
              ) : (
                <div className="w-16 h-16 rounded-full mr-4 bg-gray-700 flex items-center justify-center border-2 border-yellow-500">
                  <span className="text-2xl">{(user?.name?.[0] || '?').toUpperCase()}</span>
                </div>
              )}
              
              <div>
                <p className="text-xl font-bold">{user?.name || 'Anonymous'}</p>
                <p className="text-gray-400">{user?.email || ''}</p>
              </div>
            </div>
            
            <div className="mb-6">
              <p className="mb-2"><strong>Display Name:</strong> {user?.displayName || 'Not set'}</p>
              {user?.bio && <p className="mb-2"><strong>Bio:</strong> {user.bio}</p>}
              <p className="mb-2"><strong>Joined:</strong> {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}</p>
            </div>
            
            <button
              onClick={() => signOut()}
              className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded transition-colors"
            >
              Sign Out
            </button>
          </div>
        ) : (
          // Show login panel if not logged in
          <BedrockLoginPanel
            // Content options
            title="Sign in to Piss Quest"
            logo="https://irp.cdn-website.com/e81c109a/dms3rep/multi/orange-web3-logo-v2a-20241018.svg"
            logoAlt="Orange Web3"
            walletButtonText="Connect Wallet"
            showConnectWallet={false}
            separatorText="OR"

            // Feature toggles
            features={{
              enableWalletConnect: false,
              enableAppleLogin: true,
              enableGoogleLogin: true,
              enableEmailLogin: false,
            }}

            // Style options
            titleClass="text-xl font-bold"
            logoClass="ml-2 md:h-8 h-6"
            panelClass="container p-8 rounded-2xl max-w-[480px] bg-black/90 border-2 border-yellow-500"
            buttonClass="hover:border-yellow-500"
            separatorTextClass="bg-black text-gray-500"
            separatorClass="bg-black"
            linkRowClass="justify-center"
            headerClass="justify-center"
          />
        )}
      </div>
    </div>
  );
};

export default LoginPanel;
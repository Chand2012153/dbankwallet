import React, { createContext, useState, useCallback } from "react";
import { ethers } from "ethers";
import { toast } from "react-toastify";
import contractData from "../contracts/DecentralizedBank.json";
const abi = contractData.abi;

const DbankContext = createContext();

export const Dbankprovider = ({ children }) => {
  const [Balance, setBalance] = useState(0);
  const [contract, setContract] = useState(null);
  const [Account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [provider, setProvider] = useState(null);

  async function ConnectWallet() {
    if (!window.ethereum || !window.ethereum.isMetaMask) {
      toast.warning("MetaMask is not installed or not active.");
      return;
    }
  
    try {
      // Request account access
      await window.ethereum.request({ method: "eth_requestAccounts" });
  
      const provider = new ethers.BrowserProvider(window.ethereum);
      console.log("Provider initialized:", provider);
  
      const signer = await provider.getSigner();
      console.log("Signer initialized:", signer);
  
      const Address = await signer.getAddress();
      console.log("Connected Account:", Address);
  
      if (!Address) {
        throw new Error("Failed to retrieve account address from MetaMask.");
      }
  
      setAccount(Address);
  
      // Initialize the contract after connecting the wallet
      await InitializeContract(signer, Address);
    } catch (error) {
      console.error("Error in ConnectWallet:", error.message);
      toast.warning("Failed to connect wallet: " + error.message);
    }
  }
  // Initialize Contract with Robust Error Handling
  const InitializeContract = useCallback(async (signer, Address) => {
    try {
      // Validate inputs
      if (!signer || !Address) {
        console.warn("Signer or Address is undefined. Skipping contract initialization.");
        return null;
      }

      // Create the contract instance
      const contractInstance = new ethers.Contract(
        "0xA313e914A2eb7aa1225264cD1a390CdB9D57899A",
        abi,
        signer
      );

      // Fetch user deposits with error handling
      let balance = ethers.parseEther("0");
      try {
        balance = await contractInstance.userDeposits(Address);
      } catch (balanceError) {
        console.warn("Could not fetch user deposits:", balanceError.message);
      }

      // Set states
      setBalance(ethers.formatEther(balance));
      setContract(contractInstance);

      return contractInstance;
    } catch (error) {
      console.error("Error initializing contract:", error.message);
      toast.error("Failed to initialize contract: " + error.message);
      return null;
    }
  }, []);

  const value = {
    contract,
    ConnectWallet,
    InitializeContract,
    Balance,
    setBalance,
    Account,
    loading,
    provider,
  };

  return (
    <DbankContext.Provider value={value}>{children}</DbankContext.Provider>
  );
};

export default DbankContext;
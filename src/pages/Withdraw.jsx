import React, { useContext, useState } from "react";
import Layout from "../components/Layout";
import { ethers } from "ethers";
import DbankContext from "../components/DbankContext";
import { toast } from "react-toastify";

const Withdraw = () => {
  const {
    contract,
    Account,
    Balance,
    setBalance,
  } = useContext(DbankContext);

  // State to track withdrawal history
  const [withdrawalHistory, setWithdrawalHistory] = useState([]);

  // Handle Withdrawal
  async function handleWithdraw() {
    if (!Account) {
      toast.warning("Please connect your wallet first");
      return;
    }
    if (!contract) {
      toast.warning("Please check contract first");
      return;
    }

    try {
      console.log("Calling withdraw function...");
      const tx = await contract.withdraw();
      console.log("Withdrawal transaction sent:", tx.hash);

      // Wait for transaction confirmation
      const receipt = await tx.wait();
      console.log("Transaction confirmed");

      // Extract withdrawal details from the event logs
      const withdrawnEvent = receipt.logs.find((log) =>
        log.topics[0] === ethers.id("Withdrawn(address,uint256,uint256)")
      );

      if (!withdrawnEvent) {
        throw new Error("Withdrawn event not found in transaction logs.");
      }

      const decodedData = ethers.AbiCoder.defaultAbiCoder().decode(
        ["uint256", "uint256"],
        withdrawnEvent.data
      );

      const totalAmount = ethers.formatEther(decodedData[0]); // Total amount withdrawn
      const interestEarned = ethers.formatEther(decodedData[1]); // Interest earned

      // Update withdrawal history
      const newWithdrawal = {
        amount: totalAmount,
        interest: interestEarned,
        hash: tx.hash,
        timestamp: new Date().toLocaleString(),
      };

      setWithdrawalHistory((prev) => [newWithdrawal, ...prev]);

      // Reset balance
      setBalance("0");

      toast.success(`Withdrawal successful! You withdrew ${totalAmount} ETH (including ${interestEarned} ETH interest).`);
    } catch (error) {
      let message = "An error occurred during the withdrawal.";
      if (error.reason) {
        message = error.reason;
      } else if (error.message) {
        const matched = error.message.match(/reverted with reason string '(.*)'/);
        if (matched) {
          message = matched[1];
        } else {
          message = error.message;
        }
      }
      console.error("Withdrawal failed:", message);
      toast.error(`Withdrawal failed: ${message}`);
    }
  }

  return (
    <Layout>
  <div className="mx-auto max-w-2xl py-14 sm:py-28 lg:py-30 bg-gray-50">
    {/* Header */}
    <div className="sm:mx-auto sm:w-full sm:max-w-sm text-center">
      <h2 className="mt-4 text-2xl font-bold tracking-tight text-gray-800"> 
        Withdraw Your Funds
      </h2>
      <p className="text-base md:text-lg text-gray-600 mt-2"> 
        Claim your deposits and earned interest.
      </p>
    </div>

    {/* Main Content */}
    <div className="flex flex-col md:flex-row md:space-x-6 m-6 justify-center">
      {/* Current Balance */}
      <div className="w-full md:w-1/2">
        <div className="bg-white rounded-lg p-6 shadow-lg"> 
          <p className="text-gray-600 text-base sm:text-2xl font-semibold my-1 sm:my-2"> 
            Current Balance
          </p>
          <div className="text-gray-900 text-lg md:text-2xl font-bold">
            {Account ? (Balance ? `${Balance} ETH` : "Loading...") : "0 ETH"}
          </div>
        </div>
      </div>

      {/* Withdraw Button */}
      <div className="w-full md:w-1/2">
        <div className="bg-white rounded-lg p-6 shadow-lg"> 
          <button
            onClick={handleWithdraw}
            disabled={!Balance || parseFloat(Balance) <= 0}
            className={`w-full bg-blue-600 text-white font-semibold py-3 rounded-lg mt-2 text-sm px-5 text-center inline-flex justify-center items-center hover:bg-blue-500 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50 ${
              !Balance || parseFloat(Balance) <= 0
                ? "opacity-50 cursor-not-allowed"
                : ""
            }`}
          >
            <svg
              className="w-4 h-4 me-2 -ms-1"
              aria-hidden="true"
              focusable="false"
              data-prefix="fab"
              data-icon="ethereum"
              role="img"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 320 512"
            >
              <path
                fill="currentColor"
                d="M311.9 260.8L160 353.6 8 260.8 160 0l151.9 260.8zM160 383.4L8 290.6 160 512l152-221.4-152 92.8z"
              ></path>
            </svg>
            Withdraw
          </button>
        </div>
      </div>
    </div>

    {/* Withdrawal History */}
    <div className="mt-8">
      <h3 className="text-xl font-bold text-gray-800 mb-4"> 
        Withdrawal History
      </h3>
      <div className="bg-white rounded-lg p-6 shadow-lg">
        {withdrawalHistory.length > 0 ? (
          <ul className="divide-y divide-gray-300">
            {withdrawalHistory.map((withdrawal, index) => (
              <li key={index} className="py-2 flex justify-between items-center">
                <div>
                  <p className="text-gray-700">
                    {withdrawal.amount} ETH (Interest: {withdrawal.interest} ETH)
                  </p>
                  <p className="text-xs text-gray-500">{withdrawal.timestamp}</p>
                </div>
                <a
                  href={`https://etherscan.io/tx/${withdrawal.hash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:underline text-sm"
                >
                  View Tx
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No withdrawals yet.</p>
        )}
      </div>
    </div>
  </div>
</Layout>

  );
};

export default Withdraw;
import React, { useContext, useState } from "react";
import Layout from "../components/Layout";
import { ethers } from "ethers";
import DbankContext from "../components/DbankContext";
import { toast } from "react-toastify";

const Transfer = () => {
  const {
    contract,
    Account,
    Balance,
    setBalance,
  } = useContext(DbankContext);

  // State for input fields
  const [recipientAddress, setRecipientAddress] = useState("");
  const [transferAmount, setTransferAmount] = useState(0);

  // State to track transfer history
  const [transferHistory, setTransferHistory] = useState([]);

  // Handle Transfer
  async function handleTransfer() {
    if (!Account) {
      toast.warning("Please connect your wallet first");
      return;
    }
    if (!contract) {
      toast.warning("Please check contract first");
      return;
    }

    if (!recipientAddress || recipientAddress === "") {
      toast.error("Please enter a valid recipient address");
      return;
    }

    if (!transferAmount || parseFloat(transferAmount) <= 0) {
      toast.error("Please enter a valid amount greater than 0 ETH");
      return;
    }

    try {
      console.log("Calling transfer function...");
      const tx = await contract.transfer(
        recipientAddress,
        ethers.parseEther(transferAmount.toString())
      );
      console.log("Transfer transaction sent:", tx.hash);

      // Wait for transaction confirmation
      const receipt = await tx.wait();
      console.log("Transaction confirmed");

      // Extract transfer details from the event logs
      const transferredEvent = receipt.logs.find((log) =>
        log.topics[0] === ethers.id("Transferred(address,uint256)")
      );

      if (!transferredEvent) {
        throw new Error("Transferred event not found in transaction logs.");
      }

      const decodedData = ethers.AbiCoder.defaultAbiCoder().decode(
        ["uint256"],
        transferredEvent.data
      );

      const amountTransferred = ethers.formatEther(decodedData[0]); // Amount transferred

      // Update transfer history
      const newTransfer = {
        recipient: recipientAddress,
        amount: amountTransferred,
        hash: tx.hash,
        timestamp: new Date().toLocaleString(),
      };

      setTransferHistory((prev) => [newTransfer, ...prev]);

      // Update user's balance
      const newBalance = (parseFloat(Balance) - parseFloat(amountTransferred)).toFixed(4);
      setBalance(newBalance);

      toast.success(`Transfer successful! You sent ${amountTransferred} ETH to ${recipientAddress}.`);
    } catch (error) {
      let message = "An error occurred during the transfer.";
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
      console.error("Transfer failed:", message);
      toast.error(`Transfer failed: ${message}`);
    }
  }

  return (
<Layout>
  <div className="mx-auto max-w-2xl py-14 sm:py-28 lg:py-30 bg-gray-50">
    {/* Header */}
    <div className="sm:mx-auto sm:w-full sm:max-w-sm text-center">
      <h2 className="mt-4 text-2xl font-bold tracking-tight text-gray-900">
        Transfer Funds
      </h2>
      <p className="text-base md:text-lg text-gray-600 mt-2">
        Send ETH from your deposited balance to another address.
      </p>
    </div>

    {/* Main Content */}
    <div className="flex flex-col md:flex-row md:space-x-6 m-6 justify-center">
      {/* Transfer Form */}
      <div className="w-full md:w-1/2">
        <div className="bg-white rounded-lg p-6 shadow-lg">
          <p className="text-gray-700 text-base sm:text-2xl font-semibold my-1 sm:my-2">
            Recipient Address
          </p>
          <input
            type="text"
            placeholder="Enter recipient address"
            className="text-base border-2 border-gray-300 bg-white rounded-md sm:text-xl w-full font-medium text-gray-900 py-2 sm:py-4 ring-blue-500 focus:ring-2 focus:border-blue-500 block mb-4"
            onChange={(e) => setRecipientAddress(e.target.value)}
          />

          <p className="text-gray-700 text-base sm:text-2xl font-semibold my-1 sm:my-2">
            Amount to Transfer
          </p>
          <input
            type="number"
            placeholder="0 Eth"
            className="text-base border-2 border-gray-300 bg-white rounded-md sm:text-xl w-full font-medium text-gray-900 py-2 sm:py-4 ring-blue-500 focus:ring-2 focus:border-blue-500 block mb-4"
            onChange={(e) => setTransferAmount(e.target.value)}
          />

          <button
            onClick={handleTransfer}
            disabled={
              !Balance ||
              parseFloat(Balance) <= 0 ||
              parseFloat(transferAmount) > parseFloat(Balance)
            }
            className={`w-full bg-blue-600 text-white font-semibold py-3 rounded-lg mt-2 text-sm px-5 text-center inline-flex justify-center items-center hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${
              !Balance ||
              parseFloat(Balance) <= 0 ||
              parseFloat(transferAmount) > parseFloat(Balance)
                ? "opacity-50 cursor-not-allowed"
                : ""
            }`}
          >
            <svg
              className="w-4 h-4 me-2 -ms-1 text-white"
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
            Transfer
          </button>
        </div>
      </div>

      {/* Current Balance */}
      <div className="w-full md:w-1/2">
        <div className="bg-white rounded-lg p-6 shadow-lg">
          <p className="text-gray-700 text-base sm:text-2xl font-semibold my-1 sm:my-2">
            Current Balance
          </p>
          <div className="text-gray-900 text-lg md:text-2xl font-bold">
            {Account ? (Balance ? `${Balance} ETH` : "Loading...") : "0 ETH"}
          </div>
        </div>
      </div>
    </div>

    {/* Transfer History */}
    <div className="mt-8">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Transfer History</h3>
      <div className="bg-white rounded-lg p-6 shadow-lg">
        {transferHistory.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {transferHistory.map((transfer, index) => (
              <li key={index} className="py-2 flex justify-between items-center">
                <div>
                  <p className="text-gray-700">
                    Sent {transfer.amount} ETH to {transfer.recipient.slice(0, 8)}...
                  </p>
                  <p className="text-xs text-gray-500">{transfer.timestamp}</p>
                </div>
                <a
                  href={`https://etherscan.io/tx/${transfer.hash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline text-sm"
                >
                  View Tx
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-700">No transfers yet.</p>
        )}
      </div>
    </div>
  </div>
</Layout>

  );
};

export default Transfer;
import React, { useEffect, useState, useContext } from "react";
import Layout from "../components/Layout";
import { ethers } from "ethers";
import { toast } from "react-toastify";
import DbankContext from "../components/DbankContext";

const Deposit = () => {
  const {
    contract,
    Account,
    Balance,
    setBalance,
    ConnectWallet,
    InitializeContract,
    loading,
    provider,
  } = useContext(DbankContext);
  const [amount, setAmount] = useState(0);
  const [transactions, setTransactions] = useState([]); // To store recent transactions
  const [deposits, setDeposits] = useState([]); // To store user's deposits

  // Automatically connect wallet on page load
  useEffect(() => {
    const initializeWalletAndContract = async () => {
      if (!Account) {
        await ConnectWallet();
      }
    };

    initializeWalletAndContract();
  }, [Account, ConnectWallet]);

  // Initialize contract after wallet is connected
  useEffect(() => {
    const setupContract = async () => {
      if (Account && provider && !contract) {
        try {
          const signer = await provider.getSigner();
          await InitializeContract(signer, Account);
        } catch (error) {
          console.error("Failed to initialize contract:", error);
        }
      }
    };

    setupContract();
  }, [Account, contract, provider, InitializeContract]);

  // Listen for Deposited events
  useEffect(() => {
    if (contract) {
      const handleDepositedEvent = async (user, amount) => {
        const formattedAmount = ethers.formatEther(amount);
        toast.success(`New deposit of ${formattedAmount} ETH by ${user}`);

        // Update deposits state
        setDeposits((prevDeposits) => [
          ...prevDeposits,
          { user, amount: formattedAmount },
        ]);
      };

      contract.on("Deposited", handleDepositedEvent);

      // Cleanup listener on unmount
      return () => {
        contract.off("Deposited", handleDepositedEvent);
      };
    }
  }, [contract]);

  // Handle deposit
  async function handleDeposit() {
    if (!Account) {
      toast.warning("Please connect your wallet first");
      return;
    }
    if (!contract) {
      toast.warning("Please check contract first");
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      toast.error("Please enter a valid amount greater than 0 ETH");
      return;
    }

    try {
      console.log("Calling deposit with amount:", amount);
      const tx = await contract.deposit({
        value: ethers.parseEther(amount.toString()),
      });
      console.log("Transaction sent:", tx.hash);

      // Add transaction to the list
      setTransactions((prevTransactions) => [
        ...prevTransactions,
        { hash: tx.hash, status: "Pending" },
      ]);

      await tx.wait();
      console.log("Transaction confirmed");

      // Update transaction status
      setTransactions((prevTransactions) =>
        prevTransactions.map((t) =>
          t.hash === tx.hash ? { ...t, status: "Confirmed" } : t
        )
      );

      toast.success("Deposit successful!");
    } catch (error) {
      let message = "An error occurred during the transaction.";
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
      console.error("Deposit failed:", message);
      toast.error(`Transaction failed: ${message}`);
    }
  }

  return (
<Layout>
  <div className="mx-auto max-w-2xl py-14 sm:py-28 lg:py-30 bg-white text-black">
    {/* Header */}
    <div className="sm:mx-auto sm:w-full sm:max-w-sm text-center">
      <h2 className="mt-4 text-2xl font-bold tracking-tight text-gray-900">
        Deposit Your Funds
      </h2>
      <p className="text-base md:text-lg text-gray-600 mt-2">
        Anytime, anywhere.
      </p>
    </div>

    {/* Main Content */}
    <div className="flex flex-col md:flex-row md:space-x-6 m-6 justify-center">
      {/* Deposit Form */}
      <div className="w-full md:w-1/2">
        <div className="bg-gray-400 rounded-lg p-6 shadow-md">
          <p className="text-gray-900 text-base sm:text-2xl font-semibold my-1 sm:my-2">
            Amount
          </p>
          <input
            type="number"
            placeholder="0 Eth"
            className="text-base border-2 border-gray-300 bg-white rounded-md sm:text-xl w-full form-control font-medium text-gray-800 py-2 sm:py-4 ring-blue-500 focus:rounded-md px-2 sm:px-4 focus:ring-blue-600 focus:border-blue-600 block"
            onChange={(e) => setAmount(e.target.value)}
          />

          <button
            onClick={handleDeposit}
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg mt-4 text-sm px-5 text-center inline-flex justify-center items-center hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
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
            </svg>{" "}
            Deposit
          </button>
        </div>
      </div>

      {/* Current Balance */}
      <div className="w-full md:w-1/2 mt-4 sm:mt-0">
        <div className="bg-gray-400 rounded-lg p-6 shadow-md">
          <p className="text-gray-900 text-base sm:text-2xl font-semibold my-1 sm:my-2">
            Current Balance
          </p>
          <div className="text-gray-900 text-lg md:text-2xl">
            {Account ? (Balance ? `${Balance} ETH` : "Loading...") : "0 ETH"}
          </div>
        </div>
      </div>
    </div>

    {/* Recent Transactions */}
    <div className="mt-8 p-4 sm:p-0">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Transactions</h3>
      <div className="bg-gray-400 rounded-lg p-6 shadow-md">
        {transactions.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {transactions.map((tx, index) => (
              <li key={index} className="py-2 flex justify-between">
                <span className="text-gray-500">{tx.hash.slice(0, 8)}...</span>
                <span
                  className={`font-semibold ${
                    tx.status === "Confirmed" ? "text-green-500" : "text-yellow-500"
                  }`}
                >
                  {tx.status}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No recent transactions.</p>
        )}
      </div>
    </div>

    {/* Recent Deposits */}
    <div className="mt-8 p-4 sm:p-0">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Deposits</h3>
      <div className="bg-gray-400 rounded-lg p-6 shadow-md">
        {deposits.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {deposits.map((deposit, index) => (
              <li key={index} className="py-2 flex justify-between">
                <span className="text-gray-500">{deposit.user.slice(0, 8)}...</span>
                <span className="text-green-500 font-semibold">
                  {deposit.amount} ETH
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No recent deposits.</p>
        )}
      </div>
    </div>
  </div>
</Layout>

  );
};

export default Deposit;
import React, { useState, useEffect } from 'react';
import './App.css';
import { ethers } from 'ethers';

const contractABI = [
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "initialMessage",
          "type": "string"
        }
      ],
      "stateMutability": "nonpayable",
      "type": "constructor"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": false,
          "internalType": "string",
          "name": "oldMessage",
          "type": "string"
        },
        {
          "indexed": false,
          "internalType": "string",
          "name": "newMessage",
          "type": "string"
        },
        {
          "indexed": false,
          "internalType": "address",
          "name": "updater",
          "type": "address"
        }
      ],
      "name": "MessageUpdated",
      "type": "event"
    },
    {
      "inputs": [],
      "name": "getMessage",
      "outputs": [
        {
          "internalType": "string",
          "name": "",
          "type": "string"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "newMessage",
          "type": "string"
        }
      ],
      "name": "setMessage",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    }
];

// Hardhat默认部署的合约地址（部署后需要更新）
const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // 部署合约后替换为实际地址

function App() {
  const [account, setAccount] = useState('');
  const [balance, setBalance] = useState(0);
  const [network, setNetwork] = useState('');
  const [contractMessage, setContractMessage] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [signer, setSigner] = useState(null);

  useEffect(() => {
    checkWalletConnection();
  }, []);

  const checkWalletConnection = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' });
        if (accounts.length > 0) {
          setAccount(accounts[0]);
          await getBalance(accounts[0]);
          await getNetwork();

          // 初始化ethers signer
          const provider = new ethers.BrowserProvider(window.ethereum);
          const signer = await provider.getSigner();
          setSigner(signer);

          // 获取合约消息
          await fetchContractMessage();
        }
      } catch (error) {
        console.error('Error checking wallet connection:', error);
      }
    }
  };

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({
          method: 'eth_requestAccounts'
        });
        setAccount(accounts[0]);
        await getBalance(accounts[0]);
        await getNetwork();

        // 初始化ethers signer
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        setSigner(signer);

        // 获取合约消息
        await fetchContractMessage();
      } catch (error) {
        console.error('Error connecting wallet:', error);
      }
    } else {
      alert('Please install MetaMask!');
    }
  };

  const getBalance = async (address) => {
    if (window.ethereum) {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const balance = await provider.getBalance(address);
        setBalance(ethers.formatEther(balance));
      } catch (error) {
        console.error('Error getting balance:', error);
      }
    }
  };

  const getNetwork = async () => {
    if (window.ethereum) {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const network = await provider.getNetwork();
        // 简单的网络名称映射
        const networks = {
          1: 'Ethereum Mainnet',
          3: 'Ropsten Testnet',
          4: 'Rinkeby Testnet',
          5: 'Goerli Testnet',
          42: 'Kovan Testnet',
          1337: 'Hardhat Network (localhost)',
          5777: 'Ganache (localhost)'
        };
        setNetwork(networks[network.chainId] || `Unknown Network (${network.chainId})`);
      } catch (error) {
        console.error('Error getting network:', error);
      }
    }
  };

  const fetchContractMessage = async () => {
    try {
      if (!window.ethereum) {
        alert('Please install MetaMask!');
        return;
      }

      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(contractAddress, contractABI, provider);
      const message = await contract.getMessage();
      setContractMessage(message);
    } catch (error) {
      console.error('Error fetching contract message:', error);
      setContractMessage('Error fetching message');
    }
  };

  const updateContractMessage = async () => {
    if (!signer) {
      alert('Please connect your wallet first!');
      return;
    }

    try {
      const contract = new ethers.Contract(contractAddress, contractABI, signer);
      const tx = await contract.setMessage(newMessage);
      await tx.wait();
      setContractMessage(newMessage);
      setNewMessage('');
      alert('Message updated successfully!');
    } catch (error) {
      console.error('Error updating message:', error);
      alert('Error updating message: ' + error.message);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Blockchain Frontend Demo</h1>
        <div className="wallet-info">
          <p><strong>Account:</strong> {account || 'Not connected'}</p>
          <p><strong>Balance:</strong> {balance} ETH</p>
          <p><strong>Network:</strong> {network}</p>
        </div>
        {!account && (
          <button onClick={connectWallet} className="connect-btn">
            Connect Wallet
          </button>
        )}
        {account && (
          <button onClick={checkWalletConnection} className="refresh-btn">
            Refresh
          </button>
        )}

        {account && (
          <div className="contract-section">
            <h2>Smart Contract Interaction</h2>
            <p><strong>Current Message:</strong> {contractMessage}</p>
            <div className="input-group">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Enter new message"
                className="message-input"
              />
              <button onClick={updateContractMessage} className="update-btn">
                Update Message
              </button>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;


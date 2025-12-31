# Hello Blockchain

一个简单的区块链去中心化应用 (DApp)，展示如何使用 Hardhat、Solidity 和 React 构建智能合约和前端界面。

## 项目结构

```
hello-blockchain/
├── blockchain-frontend/    # React 前端应用
│   ├── public/
│   ├── src/               # 前端源码
│   ├── package.json
│   └── ...
└── hardhat-project/       # Hardhat 项目（智能合约）
    ├── contracts/         # Solidity 智能合约
    ├── scripts/           # 部署脚本
    ├── test/             # 测试文件
    ├── hardhat.config.js # Hardhat 配置
    └── ...
```

## 技术栈

- **智能合约**: Solidity
- **开发环境**: Hardhat
- **前端**: React + TypeScript + Vite
- **区块链交互**: Ethers.js
- **钱包集成**: MetaMask

## 快速开始

### 1. 安装依赖

```bash
# 安装前端依赖
cd blockchain-frontend
npm install

# 安装 Hardhat 依赖
cd ../hardhat-project
npm install
npm install --save-dev @nomicfoundation/hardhat-toolbox
```

### 2. 编译智能合约

```bash
cd hardhat-project
npx hardhat compile
```

### 3. 启动本地区块链网络

```bash
npx hardhat node
```

### 4. 部署智能合约

在另一个终端窗口中：

```bash
npx hardhat run scripts/deploy.js --network localhost
```

### 5. 启动前端应用

```bash
cd ../blockchain-frontend
npm run dev
```

## 智能合约功能

`HelloBlockchain.sol` 合约提供以下功能：

- 设置初始消息
- 读取当前消息
- 更新消息
- 记录消息更新事件

## 项目说明

本项目包含两个主要部分：

1. **hardhat-project**: 包含智能合约、部署脚本和测试
2. **blockchain-frontend**: React 前端应用，用于与智能合约交互

## 贡献

欢迎提交 Issue 和 Pull Request 来改进项目。

## 许可证

MIT
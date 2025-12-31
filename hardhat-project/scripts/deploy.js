const hre = require("hardhat");

async function main() {
  const initialMessage = "Hello, Blockchain!";
  const helloBlockchain = await hre.ethers.deployContract("HelloBlockchain", [initialMessage]);

  await helloBlockchain.waitForDeployment();

  console.log(`HelloBlockchain contract deployed to: ${helloBlockchain.target}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});


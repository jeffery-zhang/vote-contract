import { network } from "hardhat";

const { viem } = await network.connect({
  network: "localhost",
});

// 获取公共客户端
const publicClient = await viem.getPublicClient();
const [firstClient, secondClient, thirdClient, fourthClient] =
  await viem.getWalletClients();

// 根据地址获取合约
const contract = await viem.getContractAt(
  "Vote",
  "0x5FbDB2315678afecb367f032d93F642f64180aa3",
  {
    client: {
      public: publicClient,
    },
  }
);

const endTime = await contract.read.endTime();
console.log("endTime:", endTime);

await voteWithAccount(firstClient);
await voteWithAccount(secondClient);
await voteWithAccount(thirdClient);
await voteWithAccount(fourthClient);

const voteA = await contract.read.voteA();
console.log("voteA:", voteA);
const voteB = await contract.read.voteB();
console.log("voteB:", voteB);
const voteC = await contract.read.voteC();
console.log("voteC:", voteC);
const voteD = await contract.read.voteD();
console.log("voteD:", voteD);
const votes = await contract.read.votes();
console.log("all votes:", votes);

async function voteWithAccount(client: typeof firstClient) {
  try {
    const proposal = Math.floor(Math.random() * 4 + 1);
    const txHash = await contract.write.vote([proposal], {
      account: client.account.address,
    });

    const receipt = await publicClient.waitForTransactionReceipt({
      hash: txHash,
    });
    console.log("vote result:", receipt);
  } catch (error) {
    console.log("error account: ", client.account.address);
    if (error instanceof Error) console.log(error?.message ?? "error");
    throw error;
  }
}

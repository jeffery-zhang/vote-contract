import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("VoteModule", (m) => {
  const oneHourLater = new Date(new Date().getTime() + 60 * 60 * 1000);

  const vote = m.contract("Vote", [Math.floor(oneHourLater.getTime() / 1000)]);

  return { vote };
});

// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

contract Vote {
  event Voted(address indexed voter, uint8 proposal);

  // 记录已投票的地址
  mapping(address => bool) public voted;

  // 记录投票终止时间
  uint256 public endTime;

  // 记录投票数
  uint256 public proposalA;
  uint256 public proposalB;
  uint256 public proposalC;
  uint256 public proposalD;

  // 构造函数
  constructor(uint256 _endTime) {
    endTime = _endTime;
  }

  // 获取总投票数, view表示只读函数, 不会修改合约内部状态
  function votes() public view returns (uint256) {
    return proposalA + proposalB + proposalC + proposalD;
  }

  function voteA() public view returns (uint256) {
    return proposalA;
  }

  function voteB() public view returns (uint256) {
    return proposalB;
  }

  function voteC() public view returns (uint256) {
    return proposalC;
  }

  function voteD() public view returns (uint256) {
    return proposalD;
  }

  // 投票, 没有view修饰的函数默认为写入函数, 会修改合约状态
  function vote(uint8 _proposal) public {
    require(block.timestamp < endTime, "voting expired!");
    require(_proposal >= 1 && _proposal <= 4, "invalid proposal");
    require(!voted[msg.sender], "already voted!");

    // 记录投票人
    voted[msg.sender] = true;

    // 记录选项数量
    if (_proposal == 1) {
      proposalA++;
    } else if (_proposal == 2) {
      proposalB++;
    } else if (_proposal == 3) {
      proposalC++;
    } else if (_proposal == 4) {
      proposalD++;
    }

    // 提交投票事件
    emit Voted(msg.sender, _proposal);
  }
}
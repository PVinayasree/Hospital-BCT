// SPDX-License-Identifier: MIT 
pragma solidity >=0.8.0 <0.8.20;


contract Healthcare {
    struct Record {
        string hashValue;
        uint256 timestamp;
        string department;
    }

    mapping(string => Record[]) private records;

    function addRecord(string memory pid, string memory hashValue, string memory dept) public {
        records[pid].push(Record(hashValue, block.timestamp, dept));
    }

    function getRecordCount(string memory pid) public view returns (uint256) {
        return records[pid].length;
    }

    function getRecord(string memory pid, uint256 index) public view returns (string memory, uint256, string memory) {
        Record memory r = records[pid][index];
        return (r.hashValue, r.timestamp, r.department);
    }
}

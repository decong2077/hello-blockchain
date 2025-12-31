// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract HelloBlockchain {
    string private message;
    
    event MessageUpdated(string oldMessage, string newMessage, address updater);
    
    constructor(string memory initialMessage) {
        message = initialMessage;
    }
    
    function setMessage(string memory newMessage) public {
        string memory oldMessage = message;
        message = newMessage;
        emit MessageUpdated(oldMessage, newMessage, msg.sender);
    }
    
    function getMessage() public view returns (string memory) {
        return message;
    }
}


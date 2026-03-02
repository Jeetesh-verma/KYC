// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract KYC {
    struct User {
        string firstName;
        string lastName;
        string email;
        string dob;
        string addressDetail;
        string city;
        string pincode;
        string aadhar;
        string idType;
        string idNumber;
        bool isVerified;
    }

    address public admin;
    mapping(address => User) public users;

    event UserRegistered(address indexed user);
    event UserVerified(address indexed user);

    constructor() {
        admin = msg.sender;
    }

    function registerUser(
        string memory _firstName,
        string memory _lastName,
        string memory _email,
        string memory _dob,
        string memory _addressDetail,
        string memory _city,
        string memory _pincode,
        string memory _aadhar,
        string memory _idType,
        string memory _idNumber
    ) public {
        users[msg.sender] = User(
            _firstName,
            _lastName,
            _email,
            _dob,
            _addressDetail,
            _city,
            _pincode,
            _aadhar,
            _idType,
            _idNumber,
            false
        );
        emit UserRegistered(msg.sender);
    }

    function verifyUser(address _user) public {
        require(msg.sender == admin, "Only admin can verify");
        users[_user].isVerified = true;
        emit UserVerified(_user);
    }

    function getUser(address _user) public view returns (
        string memory,
        string memory,
        string memory,
        string memory,
        string memory,
        string memory,
        string memory,
        string memory,
        string memory,
        string memory,
        bool
    ) {
        User memory u = users[_user];
        return (
            u.firstName,
            u.lastName,
            u.email,
            u.dob,
            u.addressDetail,
            u.city,
            u.pincode,
            u.aadhar,
            u.idType,
            u.idNumber,
            u.isVerified
        );
    }
}

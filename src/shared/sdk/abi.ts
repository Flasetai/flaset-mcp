// From the Flaset monorepo (@flaset/sdk, abi), as the app and Flash Agent use it.
export const flasetDealsAbi = [
    {
        "type": "constructor",
        "inputs": [
            {
                "name": "registry_",
                "type": "address",
                "internalType": "contract IFlasetRegistry"
            },
            {
                "name": "vesting_",
                "type": "address",
                "internalType": "contract IFlasetVesting"
            },
            {
                "name": "owner_",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "feeRecipient_",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "BPS",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "DEAL_TYPEHASH",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "MAX_FEE_BPS",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "acceptOwnership",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "cancel",
        "inputs": [
            {
                "name": "d",
                "type": "tuple",
                "internalType": "struct FlasetDeals.Deal",
                "components": [
                    {
                        "name": "seller",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "buyer",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "asset",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "assetAmount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "payToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "payAmount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "vestingBps",
                        "type": "uint16",
                        "internalType": "uint16"
                    },
                    {
                        "name": "vestingStart",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "vestingCliff",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "vestingDuration",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "maxFee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "deadline",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "nonce",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            }
        ],
        "outputs": [
            {
                "name": "digest",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "consumed",
        "inputs": [
            {
                "name": "digest",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "domainSeparator",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "eip712Domain",
        "inputs": [],
        "outputs": [
            {
                "name": "fields",
                "type": "bytes1",
                "internalType": "bytes1"
            },
            {
                "name": "name",
                "type": "string",
                "internalType": "string"
            },
            {
                "name": "version",
                "type": "string",
                "internalType": "string"
            },
            {
                "name": "chainId",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "verifyingContract",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "salt",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "extensions",
                "type": "uint256[]",
                "internalType": "uint256[]"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "feeBps",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "feeRecipient",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "feesCollected",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "hashDeal",
        "inputs": [
            {
                "name": "d",
                "type": "tuple",
                "internalType": "struct FlasetDeals.Deal",
                "components": [
                    {
                        "name": "seller",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "buyer",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "asset",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "assetAmount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "payToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "payAmount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "vestingBps",
                        "type": "uint16",
                        "internalType": "uint16"
                    },
                    {
                        "name": "vestingStart",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "vestingCliff",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "vestingDuration",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "maxFee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "deadline",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "nonce",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "owner",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "pause",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "paused",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "pauser",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "pendingOwner",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "quoteFee",
        "inputs": [
            {
                "name": "payAmount",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "registry",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "contract IFlasetRegistry"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "renounceOwnership",
        "inputs": [],
        "outputs": [],
        "stateMutability": "pure"
    },
    {
        "type": "function",
        "name": "setFeeBps",
        "inputs": [
            {
                "name": "feeBps_",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setFeeRecipient",
        "inputs": [
            {
                "name": "feeRecipient_",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setPauser",
        "inputs": [
            {
                "name": "pauser_",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "settle",
        "inputs": [
            {
                "name": "d",
                "type": "tuple",
                "internalType": "struct FlasetDeals.Deal",
                "components": [
                    {
                        "name": "seller",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "buyer",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "asset",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "assetAmount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "payToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "payAmount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "vestingBps",
                        "type": "uint16",
                        "internalType": "uint16"
                    },
                    {
                        "name": "vestingStart",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "vestingCliff",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "vestingDuration",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "maxFee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "deadline",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "nonce",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            },
            {
                "name": "sellerSig",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "buyerSig",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [
            {
                "name": "digest",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "transferOwnership",
        "inputs": [
            {
                "name": "newOwner",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "unpause",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "vesting",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "contract IFlasetVesting"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "event",
        "name": "DealCancelled",
        "inputs": [
            {
                "name": "digest",
                "type": "bytes32",
                "indexed": true,
                "internalType": "bytes32"
            },
            {
                "name": "by",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "DealSettled",
        "inputs": [
            {
                "name": "digest",
                "type": "bytes32",
                "indexed": true,
                "internalType": "bytes32"
            },
            {
                "name": "seller",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "buyer",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "asset",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "assetAmount",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "vestedAmount",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "vestingId",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "payToken",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "payAmount",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "fee",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "EIP712DomainChanged",
        "inputs": [],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "FeeRecipientSet",
        "inputs": [
            {
                "name": "feeRecipient",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "FeeSet",
        "inputs": [
            {
                "name": "feeBps",
                "type": "uint16",
                "indexed": false,
                "internalType": "uint16"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "OwnershipTransferStarted",
        "inputs": [
            {
                "name": "previousOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "newOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "OwnershipTransferred",
        "inputs": [
            {
                "name": "previousOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "newOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "Paused",
        "inputs": [
            {
                "name": "account",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "PauserSet",
        "inputs": [
            {
                "name": "pauser",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "Unpaused",
        "inputs": [
            {
                "name": "account",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "error",
        "name": "AboveCap",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "cap",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "AlreadyConsumed",
        "inputs": []
    },
    {
        "type": "error",
        "name": "BadSignature",
        "inputs": [
            {
                "name": "signer",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "EnforcedPause",
        "inputs": []
    },
    {
        "type": "error",
        "name": "ExpectedPause",
        "inputs": []
    },
    {
        "type": "error",
        "name": "Expired",
        "inputs": []
    },
    {
        "type": "error",
        "name": "FeeAboveMax",
        "inputs": [
            {
                "name": "fee",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "maxFee",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "FeeTooHigh",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidDeal",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidShortString",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NotAParty",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NotPauser",
        "inputs": []
    },
    {
        "type": "error",
        "name": "OwnableInvalidOwner",
        "inputs": [
            {
                "name": "owner",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "OwnableUnauthorizedAccount",
        "inputs": [
            {
                "name": "account",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "ReentrancyGuardReentrantCall",
        "inputs": []
    },
    {
        "type": "error",
        "name": "RenounceDisabled",
        "inputs": []
    },
    {
        "type": "error",
        "name": "SafeERC20FailedOperation",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "StringTooLong",
        "inputs": [
            {
                "name": "str",
                "type": "string",
                "internalType": "string"
            }
        ]
    },
    {
        "type": "error",
        "name": "TokenNotAllowed",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "TransferMismatch",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "to",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "expected",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "received",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "ZeroAddress",
        "inputs": []
    }
] as const;
export const flasetCheckoutAbi = [
    {
        "type": "constructor",
        "inputs": [
            {
                "name": "registry_",
                "type": "address",
                "internalType": "contract IFlasetRegistry"
            },
            {
                "name": "owner_",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "feeRecipient_",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "BPS",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "INVOICE_TYPEHASH",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "MAX_FEE_BPS",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "MAX_LEGS",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "acceptOwnership",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "cancel",
        "inputs": [
            {
                "name": "inv",
                "type": "tuple",
                "internalType": "struct FlasetCheckout.Invoice",
                "components": [
                    {
                        "name": "merchant",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "payToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "amount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "invoiceId",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "deadline",
                        "type": "uint64",
                        "internalType": "uint64"
                    }
                ]
            }
        ],
        "outputs": [
            {
                "name": "digest",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "cancelled",
        "inputs": [
            {
                "name": "digest",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "domainSeparator",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "eip712Domain",
        "inputs": [],
        "outputs": [
            {
                "name": "fields",
                "type": "bytes1",
                "internalType": "bytes1"
            },
            {
                "name": "name",
                "type": "string",
                "internalType": "string"
            },
            {
                "name": "version",
                "type": "string",
                "internalType": "string"
            },
            {
                "name": "chainId",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "verifyingContract",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "salt",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "extensions",
                "type": "uint256[]",
                "internalType": "uint256[]"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "feeBps",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "feeRecipient",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "feesCollected",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "hashInvoice",
        "inputs": [
            {
                "name": "inv",
                "type": "tuple",
                "internalType": "struct FlasetCheckout.Invoice",
                "components": [
                    {
                        "name": "merchant",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "payToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "amount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "invoiceId",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "deadline",
                        "type": "uint64",
                        "internalType": "uint64"
                    }
                ]
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "owner",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "paid",
        "inputs": [
            {
                "name": "digest",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "pause",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "paused",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "pauser",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "pay",
        "inputs": [
            {
                "name": "inv",
                "type": "tuple",
                "internalType": "struct FlasetCheckout.Invoice",
                "components": [
                    {
                        "name": "merchant",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "payToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "amount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "invoiceId",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "deadline",
                        "type": "uint64",
                        "internalType": "uint64"
                    }
                ]
            },
            {
                "name": "merchantSig",
                "type": "bytes",
                "internalType": "bytes"
            },
            {
                "name": "legs",
                "type": "tuple[]",
                "internalType": "struct FlasetCheckout.Leg[]",
                "components": [
                    {
                        "name": "tokenIn",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "amountOut",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "maxAmountIn",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "adapter",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "poolFee",
                        "type": "uint24",
                        "internalType": "uint24"
                    }
                ]
            },
            {
                "name": "maxFee",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "deadline",
                "type": "uint64",
                "internalType": "uint64"
            }
        ],
        "outputs": [
            {
                "name": "digest",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "fee",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "pendingOwner",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "quoteFee",
        "inputs": [
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "registry",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "contract IFlasetRegistry"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "renounceOwnership",
        "inputs": [],
        "outputs": [],
        "stateMutability": "pure"
    },
    {
        "type": "function",
        "name": "setFeeBps",
        "inputs": [
            {
                "name": "feeBps_",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setFeeRecipient",
        "inputs": [
            {
                "name": "feeRecipient_",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setPauser",
        "inputs": [
            {
                "name": "pauser_",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "transferOwnership",
        "inputs": [
            {
                "name": "newOwner",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "unpause",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "event",
        "name": "CheckoutPaid",
        "inputs": [
            {
                "name": "digest",
                "type": "bytes32",
                "indexed": true,
                "internalType": "bytes32"
            },
            {
                "name": "merchant",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "payer",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "payToken",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "fee",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "refunded",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "invoiceId",
                "type": "bytes32",
                "indexed": false,
                "internalType": "bytes32"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "EIP712DomainChanged",
        "inputs": [],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "FeeRecipientSet",
        "inputs": [
            {
                "name": "feeRecipient",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "FeeSet",
        "inputs": [
            {
                "name": "feeBps",
                "type": "uint16",
                "indexed": false,
                "internalType": "uint16"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "InvoiceCancelled",
        "inputs": [
            {
                "name": "digest",
                "type": "bytes32",
                "indexed": true,
                "internalType": "bytes32"
            },
            {
                "name": "merchant",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "LegSettled",
        "inputs": [
            {
                "name": "digest",
                "type": "bytes32",
                "indexed": true,
                "internalType": "bytes32"
            },
            {
                "name": "tokenIn",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "adapter",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "amountIn",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "amountOut",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "OwnershipTransferStarted",
        "inputs": [
            {
                "name": "previousOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "newOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "OwnershipTransferred",
        "inputs": [
            {
                "name": "previousOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "newOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "Paused",
        "inputs": [
            {
                "name": "account",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "PauserSet",
        "inputs": [
            {
                "name": "pauser",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "Unpaused",
        "inputs": [
            {
                "name": "account",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "error",
        "name": "AboveCap",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "cap",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "AdapterKeptFunds",
        "inputs": [
            {
                "name": "adapter",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "AdapterNotAllowed",
        "inputs": [
            {
                "name": "adapter",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "AlreadyPaid",
        "inputs": []
    },
    {
        "type": "error",
        "name": "BadSignature",
        "inputs": []
    },
    {
        "type": "error",
        "name": "Cancelled",
        "inputs": []
    },
    {
        "type": "error",
        "name": "EnforcedPause",
        "inputs": []
    },
    {
        "type": "error",
        "name": "ExpectedPause",
        "inputs": []
    },
    {
        "type": "error",
        "name": "Expired",
        "inputs": []
    },
    {
        "type": "error",
        "name": "FeeAboveMax",
        "inputs": [
            {
                "name": "fee",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "maxFee",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "FeeTooHigh",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InputAboveMax",
        "inputs": [
            {
                "name": "spent",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "maxAmountIn",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "InsufficientOutput",
        "inputs": [
            {
                "name": "received",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "required",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "InvalidInvoice",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidLegs",
        "inputs": []
    },
    {
        "type": "error",
        "name": "InvalidShortString",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NotMerchant",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NotPauser",
        "inputs": []
    },
    {
        "type": "error",
        "name": "OwnableInvalidOwner",
        "inputs": [
            {
                "name": "owner",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "OwnableUnauthorizedAccount",
        "inputs": [
            {
                "name": "account",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "ReentrancyGuardReentrantCall",
        "inputs": []
    },
    {
        "type": "error",
        "name": "RenounceDisabled",
        "inputs": []
    },
    {
        "type": "error",
        "name": "SafeERC20FailedOperation",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "StringTooLong",
        "inputs": [
            {
                "name": "str",
                "type": "string",
                "internalType": "string"
            }
        ]
    },
    {
        "type": "error",
        "name": "TokenNotAllowed",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "TransferMismatch",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "to",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "expected",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "received",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "ZeroAddress",
        "inputs": []
    }
] as const;
export const flasetVestingAbi = [
    {
        "type": "function",
        "name": "claim",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "claimable",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "create",
        "inputs": [
            {
                "name": "beneficiary",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "start",
                "type": "uint64",
                "internalType": "uint64"
            },
            {
                "name": "cliff",
                "type": "uint64",
                "internalType": "uint64"
            },
            {
                "name": "duration",
                "type": "uint64",
                "internalType": "uint64"
            }
        ],
        "outputs": [
            {
                "name": "id",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "nextId",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "schedule",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "tuple",
                "internalType": "struct FlasetVesting.Schedule",
                "components": [
                    {
                        "name": "beneficiary",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "token",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "start",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "cliff",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "duration",
                        "type": "uint64",
                        "internalType": "uint64"
                    },
                    {
                        "name": "total",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "claimed",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "totalLocked",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "vestedAmount",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "timestamp",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "event",
        "name": "VestingClaimed",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "beneficiary",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "VestingCreated",
        "inputs": [
            {
                "name": "id",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "beneficiary",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "token",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "funder",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "start",
                "type": "uint64",
                "indexed": false,
                "internalType": "uint64"
            },
            {
                "name": "cliff",
                "type": "uint64",
                "indexed": false,
                "internalType": "uint64"
            },
            {
                "name": "duration",
                "type": "uint64",
                "indexed": false,
                "internalType": "uint64"
            }
        ],
        "anonymous": false
    },
    {
        "type": "error",
        "name": "InvalidSchedule",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NotBeneficiary",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NothingToClaim",
        "inputs": []
    },
    {
        "type": "error",
        "name": "ReentrancyGuardReentrantCall",
        "inputs": []
    },
    {
        "type": "error",
        "name": "SafeERC20FailedOperation",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "TransferMismatch",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "to",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "expected",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "received",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    }
] as const;
export const flasetRegistryAbi = [
    {
        "type": "constructor",
        "inputs": [
            {
                "name": "owner_",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "CHECKOUT_SOURCE",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint8",
                "internalType": "uint8"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "DEAL_ASSET",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint8",
                "internalType": "uint8"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "SETTLEMENT",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint8",
                "internalType": "uint8"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "acceptOwnership",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "blockToken",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "hasFlag",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "flag",
                "type": "uint8",
                "internalType": "uint8"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "isAdapter",
        "inputs": [
            {
                "name": "adapter",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "isBlocked",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "owner",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "pendingOwner",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "renounceOwnership",
        "inputs": [],
        "outputs": [],
        "stateMutability": "pure"
    },
    {
        "type": "function",
        "name": "setAdapter",
        "inputs": [
            {
                "name": "adapter",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "allowed",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setTokenFlags",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "flags",
                "type": "uint8",
                "internalType": "uint8"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setTxCap",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "cap",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "tokenFlags",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "flags",
                "type": "uint8",
                "internalType": "uint8"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "transferOwnership",
        "inputs": [
            {
                "name": "newOwner",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "txCap",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "cap",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "event",
        "name": "AdapterSet",
        "inputs": [
            {
                "name": "adapter",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "allowed",
                "type": "bool",
                "indexed": false,
                "internalType": "bool"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "OwnershipTransferStarted",
        "inputs": [
            {
                "name": "previousOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "newOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "OwnershipTransferred",
        "inputs": [
            {
                "name": "previousOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "newOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "TokenBlocked",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "TokenFlagsSet",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "flags",
                "type": "uint8",
                "indexed": false,
                "internalType": "uint8"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "TxCapSet",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "cap",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "error",
        "name": "OwnableInvalidOwner",
        "inputs": [
            {
                "name": "owner",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "OwnableUnauthorizedAccount",
        "inputs": [
            {
                "name": "account",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "RenounceDisabled",
        "inputs": []
    },
    {
        "type": "error",
        "name": "TokenIsBlocked",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "UnknownFlags",
        "inputs": [
            {
                "name": "flags",
                "type": "uint8",
                "internalType": "uint8"
            }
        ]
    },
    {
        "type": "error",
        "name": "ZeroAddress",
        "inputs": []
    }
] as const;
export const mockERC20Abi = [
    {
        "type": "constructor",
        "inputs": [
            {
                "name": "name_",
                "type": "string",
                "internalType": "string"
            },
            {
                "name": "symbol_",
                "type": "string",
                "internalType": "string"
            },
            {
                "name": "decimals_",
                "type": "uint8",
                "internalType": "uint8"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "allowance",
        "inputs": [
            {
                "name": "owner",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "spender",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "approve",
        "inputs": [
            {
                "name": "spender",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "value",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "balanceOf",
        "inputs": [
            {
                "name": "account",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "decimals",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint8",
                "internalType": "uint8"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "mint",
        "inputs": [
            {
                "name": "to",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "name",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "string",
                "internalType": "string"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "symbol",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "string",
                "internalType": "string"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "totalSupply",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "transfer",
        "inputs": [
            {
                "name": "to",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "value",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "transferFrom",
        "inputs": [
            {
                "name": "from",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "to",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "value",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "event",
        "name": "Approval",
        "inputs": [
            {
                "name": "owner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "spender",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "value",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "Transfer",
        "inputs": [
            {
                "name": "from",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "to",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "value",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "error",
        "name": "ERC20InsufficientAllowance",
        "inputs": [
            {
                "name": "spender",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "allowance",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "needed",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "ERC20InsufficientBalance",
        "inputs": [
            {
                "name": "sender",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "balance",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "needed",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "ERC20InvalidApprover",
        "inputs": [
            {
                "name": "approver",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "ERC20InvalidReceiver",
        "inputs": [
            {
                "name": "receiver",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "ERC20InvalidSender",
        "inputs": [
            {
                "name": "sender",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "ERC20InvalidSpender",
        "inputs": [
            {
                "name": "spender",
                "type": "address",
                "internalType": "address"
            }
        ]
    }
] as const;
export const mockFixedRateAdapterAbi = [
    {
        "type": "constructor",
        "inputs": [
            {
                "name": "checkout_",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "owner_",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "checkout",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "owner",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "quoteIn",
        "inputs": [
            {
                "name": "tokenIn",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenOut",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amountOut",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "rate",
        "inputs": [
            {
                "name": "tokenIn",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenOut",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "rate",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "renounceOwnership",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setRate",
        "inputs": [
            {
                "name": "tokenIn",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenOut",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "rate_",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "swapExactOut",
        "inputs": [
            {
                "name": "tokenIn",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenOut",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amountOut",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "maxAmountIn",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "",
                "type": "uint24",
                "internalType": "uint24"
            },
            {
                "name": "recipient",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "refundTo",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "amountIn",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "transferOwnership",
        "inputs": [
            {
                "name": "newOwner",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "withdraw",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "to",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "event",
        "name": "OwnershipTransferred",
        "inputs": [
            {
                "name": "previousOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "newOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "error",
        "name": "NoRate",
        "inputs": []
    },
    {
        "type": "error",
        "name": "OnlyCheckout",
        "inputs": []
    },
    {
        "type": "error",
        "name": "OwnableInvalidOwner",
        "inputs": [
            {
                "name": "owner",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "OwnableUnauthorizedAccount",
        "inputs": [
            {
                "name": "account",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "SafeERC20FailedOperation",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "TooMuchInput",
        "inputs": [
            {
                "name": "needed",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "maxAmountIn",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    }
] as const;
export const flasetCreditAbi = [
    {
        "type": "constructor",
        "inputs": [
            {
                "name": "morpho_",
                "type": "address",
                "internalType": "contract IMorpho"
            },
            {
                "name": "registry_",
                "type": "address",
                "internalType": "contract IFlasetRegistry"
            },
            {
                "name": "owner_",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "feeRecipient_",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "BPS",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "MAX_FEE_BPS",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "MAX_HEALTH_FLOOR",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "MIN_HEALTH_FLOOR",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "MORPHO",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "contract IMorpho"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "acceptOwnership",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "dailyCap",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "dailyUsed",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "day",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "deleverage",
        "inputs": [
            {
                "name": "market",
                "type": "tuple",
                "internalType": "struct MarketParams",
                "components": [
                    {
                        "name": "loanToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "collateralToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "oracle",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "irm",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "lltv",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            },
            {
                "name": "repayAssets",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "maxCollateralIn",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "poolFee",
                "type": "uint24",
                "internalType": "uint24"
            },
            {
                "name": "close",
                "type": "bool",
                "internalType": "bool"
            },
            {
                "name": "lim",
                "type": "tuple",
                "internalType": "struct FlasetCredit.Limits",
                "components": [
                    {
                        "name": "maxFee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "minHealth",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "deadline",
                        "type": "uint64",
                        "internalType": "uint64"
                    }
                ]
            },
            {
                "name": "auth",
                "type": "tuple",
                "internalType": "struct FlasetCredit.MorphoAuth",
                "components": [
                    {
                        "name": "withSig",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "grant",
                        "type": "tuple",
                        "internalType": "struct Authorization",
                        "components": [
                            {
                                "name": "authorizer",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "authorized",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "isAuthorized",
                                "type": "bool",
                                "internalType": "bool"
                            },
                            {
                                "name": "nonce",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "deadline",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    },
                    {
                        "name": "grantSig",
                        "type": "tuple",
                        "internalType": "struct Signature",
                        "components": [
                            {
                                "name": "v",
                                "type": "uint8",
                                "internalType": "uint8"
                            },
                            {
                                "name": "r",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            },
                            {
                                "name": "s",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            }
                        ]
                    },
                    {
                        "name": "revoke",
                        "type": "tuple",
                        "internalType": "struct Authorization",
                        "components": [
                            {
                                "name": "authorizer",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "authorized",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "isAuthorized",
                                "type": "bool",
                                "internalType": "bool"
                            },
                            {
                                "name": "nonce",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "deadline",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    },
                    {
                        "name": "revokeSig",
                        "type": "tuple",
                        "internalType": "struct Signature",
                        "components": [
                            {
                                "name": "v",
                                "type": "uint8",
                                "internalType": "uint8"
                            },
                            {
                                "name": "r",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            },
                            {
                                "name": "s",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            }
                        ]
                    }
                ]
            }
        ],
        "outputs": [
            {
                "name": "r",
                "type": "tuple",
                "internalType": "struct FlasetCredit.Receipt",
                "components": [
                    {
                        "name": "toMarket",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "flashAssets",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "repaid",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "borrowed",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "removed",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "added",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "swapIn",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "swapOut",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "fee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "healthAfter",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "feeBps",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "feeRecipient",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "feesCollected",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "healthFactor",
        "inputs": [
            {
                "name": "m",
                "type": "tuple",
                "internalType": "struct MarketParams",
                "components": [
                    {
                        "name": "loanToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "collateralToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "oracle",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "irm",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "lltv",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            },
            {
                "name": "user",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "healthFloor",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "isMarketAllowed",
        "inputs": [
            {
                "name": "marketId",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "leverage",
        "inputs": [
            {
                "name": "market",
                "type": "tuple",
                "internalType": "struct MarketParams",
                "components": [
                    {
                        "name": "loanToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "collateralToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "oracle",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "irm",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "lltv",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            },
            {
                "name": "ownCollateral",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "flashAssets",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "minCollateralOut",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "poolFee",
                "type": "uint24",
                "internalType": "uint24"
            },
            {
                "name": "lim",
                "type": "tuple",
                "internalType": "struct FlasetCredit.Limits",
                "components": [
                    {
                        "name": "maxFee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "minHealth",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "deadline",
                        "type": "uint64",
                        "internalType": "uint64"
                    }
                ]
            },
            {
                "name": "auth",
                "type": "tuple",
                "internalType": "struct FlasetCredit.MorphoAuth",
                "components": [
                    {
                        "name": "withSig",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "grant",
                        "type": "tuple",
                        "internalType": "struct Authorization",
                        "components": [
                            {
                                "name": "authorizer",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "authorized",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "isAuthorized",
                                "type": "bool",
                                "internalType": "bool"
                            },
                            {
                                "name": "nonce",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "deadline",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    },
                    {
                        "name": "grantSig",
                        "type": "tuple",
                        "internalType": "struct Signature",
                        "components": [
                            {
                                "name": "v",
                                "type": "uint8",
                                "internalType": "uint8"
                            },
                            {
                                "name": "r",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            },
                            {
                                "name": "s",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            }
                        ]
                    },
                    {
                        "name": "revoke",
                        "type": "tuple",
                        "internalType": "struct Authorization",
                        "components": [
                            {
                                "name": "authorizer",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "authorized",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "isAuthorized",
                                "type": "bool",
                                "internalType": "bool"
                            },
                            {
                                "name": "nonce",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "deadline",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    },
                    {
                        "name": "revokeSig",
                        "type": "tuple",
                        "internalType": "struct Signature",
                        "components": [
                            {
                                "name": "v",
                                "type": "uint8",
                                "internalType": "uint8"
                            },
                            {
                                "name": "r",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            },
                            {
                                "name": "s",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            }
                        ]
                    }
                ]
            }
        ],
        "outputs": [
            {
                "name": "r",
                "type": "tuple",
                "internalType": "struct FlasetCredit.Receipt",
                "components": [
                    {
                        "name": "toMarket",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "flashAssets",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "repaid",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "borrowed",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "removed",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "added",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "swapIn",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "swapOut",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "fee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "healthAfter",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "moveSupply",
        "inputs": [
            {
                "name": "from",
                "type": "tuple",
                "internalType": "struct MarketParams",
                "components": [
                    {
                        "name": "loanToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "collateralToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "oracle",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "irm",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "lltv",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            },
            {
                "name": "to",
                "type": "tuple",
                "internalType": "struct MarketParams",
                "components": [
                    {
                        "name": "loanToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "collateralToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "oracle",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "irm",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "lltv",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            },
            {
                "name": "lim",
                "type": "tuple",
                "internalType": "struct FlasetCredit.Limits",
                "components": [
                    {
                        "name": "maxFee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "minHealth",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "deadline",
                        "type": "uint64",
                        "internalType": "uint64"
                    }
                ]
            },
            {
                "name": "auth",
                "type": "tuple",
                "internalType": "struct FlasetCredit.MorphoAuth",
                "components": [
                    {
                        "name": "withSig",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "grant",
                        "type": "tuple",
                        "internalType": "struct Authorization",
                        "components": [
                            {
                                "name": "authorizer",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "authorized",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "isAuthorized",
                                "type": "bool",
                                "internalType": "bool"
                            },
                            {
                                "name": "nonce",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "deadline",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    },
                    {
                        "name": "grantSig",
                        "type": "tuple",
                        "internalType": "struct Signature",
                        "components": [
                            {
                                "name": "v",
                                "type": "uint8",
                                "internalType": "uint8"
                            },
                            {
                                "name": "r",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            },
                            {
                                "name": "s",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            }
                        ]
                    },
                    {
                        "name": "revoke",
                        "type": "tuple",
                        "internalType": "struct Authorization",
                        "components": [
                            {
                                "name": "authorizer",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "authorized",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "isAuthorized",
                                "type": "bool",
                                "internalType": "bool"
                            },
                            {
                                "name": "nonce",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "deadline",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    },
                    {
                        "name": "revokeSig",
                        "type": "tuple",
                        "internalType": "struct Signature",
                        "components": [
                            {
                                "name": "v",
                                "type": "uint8",
                                "internalType": "uint8"
                            },
                            {
                                "name": "r",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            },
                            {
                                "name": "s",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            }
                        ]
                    }
                ]
            }
        ],
        "outputs": [
            {
                "name": "r",
                "type": "tuple",
                "internalType": "struct FlasetCredit.Receipt",
                "components": [
                    {
                        "name": "toMarket",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "flashAssets",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "repaid",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "borrowed",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "removed",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "added",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "swapIn",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "swapOut",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "fee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "healthAfter",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "onMorphoFlashLoan",
        "inputs": [
            {
                "name": "assets",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "owner",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "pause",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "paused",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "pauser",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "pendingOwner",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "quoteFee",
        "inputs": [
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "refinance",
        "inputs": [
            {
                "name": "from",
                "type": "tuple",
                "internalType": "struct MarketParams",
                "components": [
                    {
                        "name": "loanToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "collateralToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "oracle",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "irm",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "lltv",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            },
            {
                "name": "to",
                "type": "tuple",
                "internalType": "struct MarketParams",
                "components": [
                    {
                        "name": "loanToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "collateralToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "oracle",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "irm",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "lltv",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            },
            {
                "name": "maxBorrow",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "lim",
                "type": "tuple",
                "internalType": "struct FlasetCredit.Limits",
                "components": [
                    {
                        "name": "maxFee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "minHealth",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "deadline",
                        "type": "uint64",
                        "internalType": "uint64"
                    }
                ]
            },
            {
                "name": "auth",
                "type": "tuple",
                "internalType": "struct FlasetCredit.MorphoAuth",
                "components": [
                    {
                        "name": "withSig",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "grant",
                        "type": "tuple",
                        "internalType": "struct Authorization",
                        "components": [
                            {
                                "name": "authorizer",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "authorized",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "isAuthorized",
                                "type": "bool",
                                "internalType": "bool"
                            },
                            {
                                "name": "nonce",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "deadline",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    },
                    {
                        "name": "grantSig",
                        "type": "tuple",
                        "internalType": "struct Signature",
                        "components": [
                            {
                                "name": "v",
                                "type": "uint8",
                                "internalType": "uint8"
                            },
                            {
                                "name": "r",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            },
                            {
                                "name": "s",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            }
                        ]
                    },
                    {
                        "name": "revoke",
                        "type": "tuple",
                        "internalType": "struct Authorization",
                        "components": [
                            {
                                "name": "authorizer",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "authorized",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "isAuthorized",
                                "type": "bool",
                                "internalType": "bool"
                            },
                            {
                                "name": "nonce",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "deadline",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    },
                    {
                        "name": "revokeSig",
                        "type": "tuple",
                        "internalType": "struct Signature",
                        "components": [
                            {
                                "name": "v",
                                "type": "uint8",
                                "internalType": "uint8"
                            },
                            {
                                "name": "r",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            },
                            {
                                "name": "s",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            }
                        ]
                    }
                ]
            }
        ],
        "outputs": [
            {
                "name": "r",
                "type": "tuple",
                "internalType": "struct FlasetCredit.Receipt",
                "components": [
                    {
                        "name": "toMarket",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "flashAssets",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "repaid",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "borrowed",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "removed",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "added",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "swapIn",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "swapOut",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "fee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "healthAfter",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "registry",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "contract IFlasetRegistry"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "renounceOwnership",
        "inputs": [],
        "outputs": [],
        "stateMutability": "pure"
    },
    {
        "type": "function",
        "name": "setDailyCap",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "cap",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setFeeBps",
        "inputs": [
            {
                "name": "feeBps_",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setFeeRecipient",
        "inputs": [
            {
                "name": "feeRecipient_",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setHealthFloor",
        "inputs": [
            {
                "name": "floor",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setMarket",
        "inputs": [
            {
                "name": "m",
                "type": "tuple",
                "internalType": "struct MarketParams",
                "components": [
                    {
                        "name": "loanToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "collateralToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "oracle",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "irm",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "lltv",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            },
            {
                "name": "allowed",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setPauser",
        "inputs": [
            {
                "name": "pauser_",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setSwapper",
        "inputs": [
            {
                "name": "swapper_",
                "type": "address",
                "internalType": "contract ICreditSwap"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "swapCollateral",
        "inputs": [
            {
                "name": "from",
                "type": "tuple",
                "internalType": "struct MarketParams",
                "components": [
                    {
                        "name": "loanToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "collateralToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "oracle",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "irm",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "lltv",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            },
            {
                "name": "to",
                "type": "tuple",
                "internalType": "struct MarketParams",
                "components": [
                    {
                        "name": "loanToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "collateralToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "oracle",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "irm",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "lltv",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            },
            {
                "name": "minCollateralOut",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "poolFee",
                "type": "uint24",
                "internalType": "uint24"
            },
            {
                "name": "maxBorrow",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "lim",
                "type": "tuple",
                "internalType": "struct FlasetCredit.Limits",
                "components": [
                    {
                        "name": "maxFee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "minHealth",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "deadline",
                        "type": "uint64",
                        "internalType": "uint64"
                    }
                ]
            },
            {
                "name": "auth",
                "type": "tuple",
                "internalType": "struct FlasetCredit.MorphoAuth",
                "components": [
                    {
                        "name": "withSig",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "grant",
                        "type": "tuple",
                        "internalType": "struct Authorization",
                        "components": [
                            {
                                "name": "authorizer",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "authorized",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "isAuthorized",
                                "type": "bool",
                                "internalType": "bool"
                            },
                            {
                                "name": "nonce",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "deadline",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    },
                    {
                        "name": "grantSig",
                        "type": "tuple",
                        "internalType": "struct Signature",
                        "components": [
                            {
                                "name": "v",
                                "type": "uint8",
                                "internalType": "uint8"
                            },
                            {
                                "name": "r",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            },
                            {
                                "name": "s",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            }
                        ]
                    },
                    {
                        "name": "revoke",
                        "type": "tuple",
                        "internalType": "struct Authorization",
                        "components": [
                            {
                                "name": "authorizer",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "authorized",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "isAuthorized",
                                "type": "bool",
                                "internalType": "bool"
                            },
                            {
                                "name": "nonce",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "deadline",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    },
                    {
                        "name": "revokeSig",
                        "type": "tuple",
                        "internalType": "struct Signature",
                        "components": [
                            {
                                "name": "v",
                                "type": "uint8",
                                "internalType": "uint8"
                            },
                            {
                                "name": "r",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            },
                            {
                                "name": "s",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            }
                        ]
                    }
                ]
            }
        ],
        "outputs": [
            {
                "name": "r",
                "type": "tuple",
                "internalType": "struct FlasetCredit.Receipt",
                "components": [
                    {
                        "name": "toMarket",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "flashAssets",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "repaid",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "borrowed",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "removed",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "added",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "swapIn",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "swapOut",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "fee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "healthAfter",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "swapper",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "contract ICreditSwap"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "transferOwnership",
        "inputs": [
            {
                "name": "newOwner",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "unpause",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "event",
        "name": "CreditSettled",
        "inputs": [
            {
                "name": "kind",
                "type": "uint8",
                "indexed": true,
                "internalType": "enum FlasetCredit.Kind"
            },
            {
                "name": "user",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "fromMarket",
                "type": "bytes32",
                "indexed": true,
                "internalType": "bytes32"
            },
            {
                "name": "receipt",
                "type": "tuple",
                "indexed": false,
                "internalType": "struct FlasetCredit.Receipt",
                "components": [
                    {
                        "name": "toMarket",
                        "type": "bytes32",
                        "internalType": "bytes32"
                    },
                    {
                        "name": "flashAssets",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "repaid",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "borrowed",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "removed",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "added",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "swapIn",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "swapOut",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "fee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "healthAfter",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "DailyCapSet",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "cap",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "FeeRecipientSet",
        "inputs": [
            {
                "name": "feeRecipient",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "FeeSet",
        "inputs": [
            {
                "name": "feeBps",
                "type": "uint16",
                "indexed": false,
                "internalType": "uint16"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "HealthFloorSet",
        "inputs": [
            {
                "name": "floor",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "MarketSet",
        "inputs": [
            {
                "name": "id",
                "type": "bytes32",
                "indexed": true,
                "internalType": "bytes32"
            },
            {
                "name": "loanToken",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "collateralToken",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "oracle",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "lltv",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "allowed",
                "type": "bool",
                "indexed": false,
                "internalType": "bool"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "OwnershipTransferStarted",
        "inputs": [
            {
                "name": "previousOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "newOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "OwnershipTransferred",
        "inputs": [
            {
                "name": "previousOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "newOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "Paused",
        "inputs": [
            {
                "name": "account",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "PauserSet",
        "inputs": [
            {
                "name": "pauser",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "SwapperSet",
        "inputs": [
            {
                "name": "swapper",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "Unpaused",
        "inputs": [
            {
                "name": "account",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "error",
        "name": "AboveDailyCap",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "used",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "cap",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "AboveMaxBorrow",
        "inputs": [
            {
                "name": "borrow",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "maxBorrow",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "AboveTxCap",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "cap",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "ApprovalLeft",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "AuthorizationLeft",
        "inputs": []
    },
    {
        "type": "error",
        "name": "BadAuthorization",
        "inputs": []
    },
    {
        "type": "error",
        "name": "EnforcedPause",
        "inputs": []
    },
    {
        "type": "error",
        "name": "ExpectedPause",
        "inputs": []
    },
    {
        "type": "error",
        "name": "Expired",
        "inputs": []
    },
    {
        "type": "error",
        "name": "FeeAboveMax",
        "inputs": [
            {
                "name": "fee",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "maxFee",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "FeeTooHigh",
        "inputs": []
    },
    {
        "type": "error",
        "name": "FlashNotUsed",
        "inputs": []
    },
    {
        "type": "error",
        "name": "FloorOutOfRange",
        "inputs": []
    },
    {
        "type": "error",
        "name": "HealthTooLow",
        "inputs": [
            {
                "name": "health",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "required",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "HeldChanged",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "InvalidRoute",
        "inputs": []
    },
    {
        "type": "error",
        "name": "MarketNotAllowed",
        "inputs": [
            {
                "name": "id",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ]
    },
    {
        "type": "error",
        "name": "NoSwapper",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NotAuthorizedOnMorpho",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NotPaused",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NotPauser",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NothingToMove",
        "inputs": []
    },
    {
        "type": "error",
        "name": "OwnableInvalidOwner",
        "inputs": [
            {
                "name": "owner",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "OwnableUnauthorizedAccount",
        "inputs": [
            {
                "name": "account",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "PositionNotCleared",
        "inputs": []
    },
    {
        "type": "error",
        "name": "ReentrancyGuardReentrantCall",
        "inputs": []
    },
    {
        "type": "error",
        "name": "RenounceDisabled",
        "inputs": []
    },
    {
        "type": "error",
        "name": "RepayMismatch",
        "inputs": [
            {
                "name": "repaid",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "expected",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "SafeERC20FailedOperation",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "SwapAboveMax",
        "inputs": [
            {
                "name": "spent",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "maxIn",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "SwapBelowMin",
        "inputs": [
            {
                "name": "out",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "minOut",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "SwapKeptFunds",
        "inputs": []
    },
    {
        "type": "error",
        "name": "TokenNotAllowed",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "TransferMismatch",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "to",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "expected",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "received",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "UnexpectedCallback",
        "inputs": []
    },
    {
        "type": "error",
        "name": "UnknownMarket",
        "inputs": [
            {
                "name": "id",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ]
    },
    {
        "type": "error",
        "name": "ZeroAddress",
        "inputs": []
    }
] as const;
export const mockCreditSwapAbi = [
    {
        "type": "constructor",
        "inputs": [
            {
                "name": "caller_",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "owner_",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "caller",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "owner",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "quoteIn",
        "inputs": [
            {
                "name": "tokenIn",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenOut",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amountOut",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "quoteOut",
        "inputs": [
            {
                "name": "tokenIn",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenOut",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amountIn",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "rate",
        "inputs": [
            {
                "name": "tokenIn",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenOut",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "renounceOwnership",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setRate",
        "inputs": [
            {
                "name": "tokenIn",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenOut",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "rate_",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "swapExactIn",
        "inputs": [
            {
                "name": "tokenIn",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenOut",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amountIn",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "minAmountOut",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "",
                "type": "uint24",
                "internalType": "uint24"
            },
            {
                "name": "recipient",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "amountOut",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "swapExactOut",
        "inputs": [
            {
                "name": "tokenIn",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "tokenOut",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amountOut",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "maxAmountIn",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "",
                "type": "uint24",
                "internalType": "uint24"
            },
            {
                "name": "recipient",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "refundTo",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "amountIn",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "transferOwnership",
        "inputs": [
            {
                "name": "newOwner",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "event",
        "name": "OwnershipTransferred",
        "inputs": [
            {
                "name": "previousOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "newOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "error",
        "name": "AboveMax",
        "inputs": [
            {
                "name": "amountIn",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "maxIn",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "BelowMin",
        "inputs": [
            {
                "name": "out",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "minOut",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "NoRate",
        "inputs": []
    },
    {
        "type": "error",
        "name": "OnlyCaller",
        "inputs": []
    },
    {
        "type": "error",
        "name": "OwnableInvalidOwner",
        "inputs": [
            {
                "name": "owner",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "OwnableUnauthorizedAccount",
        "inputs": [
            {
                "name": "account",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "SafeERC20FailedOperation",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ]
    }
] as const;
export const flasetBuilderAbi = [
    {
        "type": "constructor",
        "inputs": [
            {
                "name": "morpho_",
                "type": "address",
                "internalType": "contract IMorpho"
            },
            {
                "name": "registry_",
                "type": "address",
                "internalType": "contract IFlasetRegistry"
            },
            {
                "name": "owner_",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "feeRecipient_",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "ALL",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "BPS",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "MAX_FEE_BPS",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "MAX_HEALTH_FLOOR",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "MAX_PROFIT_FEE_BPS",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "MAX_STEPS",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "MIN_HEALTH_FLOOR",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "MORPHO",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "contract IMorpho"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "acceptOwnership",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "dailyCap",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "dailyUsed",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "day",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "execute",
        "inputs": [
            {
                "name": "flashToken",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "flashAssets",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "steps",
                "type": "tuple[]",
                "internalType": "struct FlasetBuilder.Step[]",
                "components": [
                    {
                        "name": "op",
                        "type": "uint8",
                        "internalType": "enum FlasetBuilder.Op"
                    },
                    {
                        "name": "token",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "tokenOut",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "venue",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "poolFee",
                        "type": "uint24",
                        "internalType": "uint24"
                    },
                    {
                        "name": "market",
                        "type": "tuple",
                        "internalType": "struct MarketParams",
                        "components": [
                            {
                                "name": "loanToken",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "collateralToken",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "oracle",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "irm",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "lltv",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    },
                    {
                        "name": "amount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "minOut",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            },
            {
                "name": "lim",
                "type": "tuple",
                "internalType": "struct FlasetBuilder.Limits",
                "components": [
                    {
                        "name": "maxFee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "minReturn",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "minHealth",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "deadline",
                        "type": "uint64",
                        "internalType": "uint64"
                    }
                ]
            },
            {
                "name": "auth",
                "type": "tuple",
                "internalType": "struct FlasetBuilder.MorphoAuth",
                "components": [
                    {
                        "name": "withSig",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "grant",
                        "type": "tuple",
                        "internalType": "struct Authorization",
                        "components": [
                            {
                                "name": "authorizer",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "authorized",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "isAuthorized",
                                "type": "bool",
                                "internalType": "bool"
                            },
                            {
                                "name": "nonce",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "deadline",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    },
                    {
                        "name": "grantSig",
                        "type": "tuple",
                        "internalType": "struct Signature",
                        "components": [
                            {
                                "name": "v",
                                "type": "uint8",
                                "internalType": "uint8"
                            },
                            {
                                "name": "r",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            },
                            {
                                "name": "s",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            }
                        ]
                    },
                    {
                        "name": "revoke",
                        "type": "tuple",
                        "internalType": "struct Authorization",
                        "components": [
                            {
                                "name": "authorizer",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "authorized",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "isAuthorized",
                                "type": "bool",
                                "internalType": "bool"
                            },
                            {
                                "name": "nonce",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "deadline",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    },
                    {
                        "name": "revokeSig",
                        "type": "tuple",
                        "internalType": "struct Signature",
                        "components": [
                            {
                                "name": "v",
                                "type": "uint8",
                                "internalType": "uint8"
                            },
                            {
                                "name": "r",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            },
                            {
                                "name": "s",
                                "type": "bytes32",
                                "internalType": "bytes32"
                            }
                        ]
                    }
                ]
            }
        ],
        "outputs": [
            {
                "name": "r",
                "type": "tuple",
                "internalType": "struct FlasetBuilder.Outcome",
                "components": [
                    {
                        "name": "fee",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "returned",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "steps",
                        "type": "tuple[]",
                        "internalType": "struct FlasetBuilder.StepResult[]",
                        "components": [
                            {
                                "name": "amountIn",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "amountOut",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    },
                    {
                        "name": "left",
                        "type": "tuple[]",
                        "internalType": "struct FlasetBuilder.TokenAmount[]",
                        "components": [
                            {
                                "name": "token",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "amount",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    }
                ]
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "feeBps",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "feeRecipient",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "feesCollected",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "healthFactor",
        "inputs": [
            {
                "name": "m",
                "type": "tuple",
                "internalType": "struct MarketParams",
                "components": [
                    {
                        "name": "loanToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "collateralToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "oracle",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "irm",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "lltv",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            },
            {
                "name": "user",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "healthFloor",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "isMarketAllowed",
        "inputs": [
            {
                "name": "marketId",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "isVenue",
        "inputs": [
            {
                "name": "venue",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "onMorphoFlashLoan",
        "inputs": [
            {
                "name": "assets",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "data",
                "type": "bytes",
                "internalType": "bytes"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "owner",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "pause",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "paused",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "pauser",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "pendingOwner",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "profitFeeBps",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "quoteFee",
        "inputs": [
            {
                "name": "flashAssets",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "profit",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "registry",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "contract IFlasetRegistry"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "renounceOwnership",
        "inputs": [],
        "outputs": [],
        "stateMutability": "pure"
    },
    {
        "type": "function",
        "name": "runStep",
        "inputs": [
            {
                "name": "s",
                "type": "tuple",
                "internalType": "struct FlasetBuilder.Step",
                "components": [
                    {
                        "name": "op",
                        "type": "uint8",
                        "internalType": "enum FlasetBuilder.Op"
                    },
                    {
                        "name": "token",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "tokenOut",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "venue",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "poolFee",
                        "type": "uint24",
                        "internalType": "uint24"
                    },
                    {
                        "name": "market",
                        "type": "tuple",
                        "internalType": "struct MarketParams",
                        "components": [
                            {
                                "name": "loanToken",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "collateralToken",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "oracle",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "irm",
                                "type": "address",
                                "internalType": "address"
                            },
                            {
                                "name": "lltv",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    },
                    {
                        "name": "amount",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "minOut",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            },
            {
                "name": "available",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "amountIn",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "amountOut",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setDailyCap",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "cap",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setFeeBps",
        "inputs": [
            {
                "name": "feeBps_",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setFeeRecipient",
        "inputs": [
            {
                "name": "feeRecipient_",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setHealthFloor",
        "inputs": [
            {
                "name": "floor",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setMarket",
        "inputs": [
            {
                "name": "m",
                "type": "tuple",
                "internalType": "struct MarketParams",
                "components": [
                    {
                        "name": "loanToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "collateralToken",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "oracle",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "irm",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "lltv",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            },
            {
                "name": "allowed",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setPauser",
        "inputs": [
            {
                "name": "pauser_",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setProfitFeeBps",
        "inputs": [
            {
                "name": "profitFeeBps_",
                "type": "uint16",
                "internalType": "uint16"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "setVenue",
        "inputs": [
            {
                "name": "venue",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "allowed",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "transferOwnership",
        "inputs": [
            {
                "name": "newOwner",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "unpause",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "event",
        "name": "DailyCapSet",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "cap",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "FeeRecipientSet",
        "inputs": [
            {
                "name": "feeRecipient",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "FeeSet",
        "inputs": [
            {
                "name": "feeBps",
                "type": "uint16",
                "indexed": false,
                "internalType": "uint16"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "HealthFloorSet",
        "inputs": [
            {
                "name": "floor",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "MarketSet",
        "inputs": [
            {
                "name": "id",
                "type": "bytes32",
                "indexed": true,
                "internalType": "bytes32"
            },
            {
                "name": "loanToken",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "collateralToken",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "oracle",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "lltv",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "allowed",
                "type": "bool",
                "indexed": false,
                "internalType": "bool"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "OwnershipTransferStarted",
        "inputs": [
            {
                "name": "previousOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "newOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "OwnershipTransferred",
        "inputs": [
            {
                "name": "previousOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "newOwner",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "Paused",
        "inputs": [
            {
                "name": "account",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "PauserSet",
        "inputs": [
            {
                "name": "pauser",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "ProfitFeeSet",
        "inputs": [
            {
                "name": "profitFeeBps",
                "type": "uint16",
                "indexed": false,
                "internalType": "uint16"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "Returned",
        "inputs": [
            {
                "name": "user",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "token",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "SetSettled",
        "inputs": [
            {
                "name": "user",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "flashToken",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "flashAssets",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "fee",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "returned",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "steps",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "StepDone",
        "inputs": [
            {
                "name": "user",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "index",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "op",
                "type": "uint8",
                "indexed": false,
                "internalType": "enum FlasetBuilder.Op"
            },
            {
                "name": "tokenIn",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "amountIn",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "tokenOut",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "amountOut",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "venue",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            },
            {
                "name": "marketId",
                "type": "bytes32",
                "indexed": false,
                "internalType": "bytes32"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "Unpaused",
        "inputs": [
            {
                "name": "account",
                "type": "address",
                "indexed": false,
                "internalType": "address"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "VenueSet",
        "inputs": [
            {
                "name": "venue",
                "type": "address",
                "indexed": true,
                "internalType": "address"
            },
            {
                "name": "allowed",
                "type": "bool",
                "indexed": false,
                "internalType": "bool"
            }
        ],
        "anonymous": false
    },
    {
        "type": "error",
        "name": "AboveDailyCap",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "used",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "cap",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "AboveTxCap",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "cap",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "AmountNotAllowed",
        "inputs": [
            {
                "name": "amount",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "ApprovalLeft",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "AuthorizationLeft",
        "inputs": []
    },
    {
        "type": "error",
        "name": "BadAuthorization",
        "inputs": []
    },
    {
        "type": "error",
        "name": "BadStepCount",
        "inputs": [
            {
                "name": "count",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "BelowMinReturn",
        "inputs": [
            {
                "name": "returned",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "minReturn",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "EnforcedPause",
        "inputs": []
    },
    {
        "type": "error",
        "name": "ExpectedPause",
        "inputs": []
    },
    {
        "type": "error",
        "name": "Expired",
        "inputs": []
    },
    {
        "type": "error",
        "name": "FeeAboveMax",
        "inputs": [
            {
                "name": "fee",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "maxFee",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "FeeTooHigh",
        "inputs": []
    },
    {
        "type": "error",
        "name": "FlashNotUsed",
        "inputs": []
    },
    {
        "type": "error",
        "name": "FloorOutOfRange",
        "inputs": []
    },
    {
        "type": "error",
        "name": "HealthTooLow",
        "inputs": [
            {
                "name": "market",
                "type": "bytes32",
                "internalType": "bytes32"
            },
            {
                "name": "health",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "required",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "HeldChanged",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "InvalidRoute",
        "inputs": []
    },
    {
        "type": "error",
        "name": "MarketNotAllowed",
        "inputs": [
            {
                "name": "id",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ]
    },
    {
        "type": "error",
        "name": "NoMinimum",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NotAuthorizedOnMorpho",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NotEnoughHeld",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "needed",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "held",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "NotPaused",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NotPauser",
        "inputs": []
    },
    {
        "type": "error",
        "name": "NothingToMove",
        "inputs": []
    },
    {
        "type": "error",
        "name": "OnlySelf",
        "inputs": []
    },
    {
        "type": "error",
        "name": "OwnableInvalidOwner",
        "inputs": [
            {
                "name": "owner",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "OwnableUnauthorizedAccount",
        "inputs": [
            {
                "name": "account",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "ReentrancyGuardReentrantCall",
        "inputs": []
    },
    {
        "type": "error",
        "name": "RenounceDisabled",
        "inputs": []
    },
    {
        "type": "error",
        "name": "RepayShort",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "needed",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "held",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "SafeERC20FailedOperation",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "SameToken",
        "inputs": []
    },
    {
        "type": "error",
        "name": "StepFailed",
        "inputs": [
            {
                "name": "index",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "reason",
                "type": "bytes",
                "internalType": "bytes"
            }
        ]
    },
    {
        "type": "error",
        "name": "SwapBelowMin",
        "inputs": [
            {
                "name": "out",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "minOut",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "SwapKeptFunds",
        "inputs": []
    },
    {
        "type": "error",
        "name": "TokenNotAllowed",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "TransferMismatch",
        "inputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "to",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "expected",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "received",
                "type": "uint256",
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "error",
        "name": "UnexpectedCallback",
        "inputs": []
    },
    {
        "type": "error",
        "name": "UnknownMarket",
        "inputs": [
            {
                "name": "id",
                "type": "bytes32",
                "internalType": "bytes32"
            }
        ]
    },
    {
        "type": "error",
        "name": "VenueNotAllowed",
        "inputs": [
            {
                "name": "venue",
                "type": "address",
                "internalType": "address"
            }
        ]
    },
    {
        "type": "error",
        "name": "ZeroAddress",
        "inputs": []
    }
] as const;

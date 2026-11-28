// From the Flaset monorepo (@flaset/sdk, abi-v2), as the app and Flash Agent use it.
export const flasetDealsV2Abi = [
    {
        "type": "constructor",
        "inputs": [
            {
                "name": "registry_",
                "type": "address",
                "internalType": "contract IFlasetRegistry"
            },
            {
                "name": "lockup_",
                "type": "address",
                "internalType": "contract ISablierLockup"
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
        "name": "MAX_STEPS",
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
                "internalType": "struct FlasetDealsV2.Deal",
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
                        "name": "buyerMode",
                        "type": "uint8",
                        "internalType": "uint8"
                    },
                    {
                        "name": "buyersRoot",
                        "type": "bytes32",
                        "internalType": "bytes32"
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
                        "name": "vestingShape",
                        "type": "uint8",
                        "internalType": "uint8"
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
                        "name": "vestingSteps",
                        "type": "uint16",
                        "internalType": "uint16"
                    },
                    {
                        "name": "vestingTransferable",
                        "type": "bool",
                        "internalType": "bool"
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
                "internalType": "struct FlasetDealsV2.Deal",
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
                        "name": "buyerMode",
                        "type": "uint8",
                        "internalType": "uint8"
                    },
                    {
                        "name": "buyersRoot",
                        "type": "bytes32",
                        "internalType": "bytes32"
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
                        "name": "vestingShape",
                        "type": "uint8",
                        "internalType": "uint8"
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
                        "name": "vestingSteps",
                        "type": "uint16",
                        "internalType": "uint16"
                    },
                    {
                        "name": "vestingTransferable",
                        "type": "bool",
                        "internalType": "bool"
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
        "name": "lockup",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "contract ISablierLockup"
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
                "internalType": "struct FlasetDealsV2.Deal",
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
                        "name": "buyerMode",
                        "type": "uint8",
                        "internalType": "uint8"
                    },
                    {
                        "name": "buyersRoot",
                        "type": "bytes32",
                        "internalType": "bytes32"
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
                        "name": "vestingShape",
                        "type": "uint8",
                        "internalType": "uint8"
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
                        "name": "vestingSteps",
                        "type": "uint16",
                        "internalType": "uint16"
                    },
                    {
                        "name": "vestingTransferable",
                        "type": "bool",
                        "internalType": "bool"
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
            },
            {
                "name": "proof",
                "type": "bytes32[]",
                "internalType": "bytes32[]"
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
                "name": "streamId",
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
        "name": "NotWhitelisted",
        "inputs": [
            {
                "name": "buyer",
                "type": "address",
                "internalType": "address"
            }
        ]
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
        "name": "StreamMismatch",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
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
export const sablierLockupAbi = [
    {
        "type": "function",
        "name": "calculateMinFeeWei",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "minFeeWei",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "cancel",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "refundedAmount",
                "type": "uint128",
                "internalType": "uint128"
            }
        ],
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "comptroller",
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
        "name": "createWithTimestampsLL",
        "inputs": [
            {
                "name": "params",
                "type": "tuple",
                "internalType": "struct Lockup.CreateWithTimestamps",
                "components": [
                    {
                        "name": "sender",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "recipient",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "depositAmount",
                        "type": "uint128",
                        "internalType": "uint128"
                    },
                    {
                        "name": "token",
                        "type": "address",
                        "internalType": "contract IERC20"
                    },
                    {
                        "name": "cancelable",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "transferable",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "timestamps",
                        "type": "tuple",
                        "internalType": "struct Lockup.Timestamps",
                        "components": [
                            {
                                "name": "start",
                                "type": "uint40",
                                "internalType": "uint40"
                            },
                            {
                                "name": "end",
                                "type": "uint40",
                                "internalType": "uint40"
                            }
                        ]
                    },
                    {
                        "name": "shape",
                        "type": "string",
                        "internalType": "string"
                    }
                ]
            },
            {
                "name": "unlockAmounts",
                "type": "tuple",
                "internalType": "struct LockupLinear.UnlockAmounts",
                "components": [
                    {
                        "name": "start",
                        "type": "uint128",
                        "internalType": "uint128"
                    },
                    {
                        "name": "cliff",
                        "type": "uint128",
                        "internalType": "uint128"
                    }
                ]
            },
            {
                "name": "granularity",
                "type": "uint40",
                "internalType": "uint40"
            },
            {
                "name": "cliffTime",
                "type": "uint40",
                "internalType": "uint40"
            }
        ],
        "outputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "createWithTimestampsLT",
        "inputs": [
            {
                "name": "params",
                "type": "tuple",
                "internalType": "struct Lockup.CreateWithTimestamps",
                "components": [
                    {
                        "name": "sender",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "recipient",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "depositAmount",
                        "type": "uint128",
                        "internalType": "uint128"
                    },
                    {
                        "name": "token",
                        "type": "address",
                        "internalType": "contract IERC20"
                    },
                    {
                        "name": "cancelable",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "transferable",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "timestamps",
                        "type": "tuple",
                        "internalType": "struct Lockup.Timestamps",
                        "components": [
                            {
                                "name": "start",
                                "type": "uint40",
                                "internalType": "uint40"
                            },
                            {
                                "name": "end",
                                "type": "uint40",
                                "internalType": "uint40"
                            }
                        ]
                    },
                    {
                        "name": "shape",
                        "type": "string",
                        "internalType": "string"
                    }
                ]
            },
            {
                "name": "tranches",
                "type": "tuple[]",
                "internalType": "struct LockupTranched.Tranche[]",
                "components": [
                    {
                        "name": "amount",
                        "type": "uint128",
                        "internalType": "uint128"
                    },
                    {
                        "name": "timestamp",
                        "type": "uint40",
                        "internalType": "uint40"
                    }
                ]
            }
        ],
        "outputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "getCliffTime",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "cliffTime",
                "type": "uint40",
                "internalType": "uint40"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getDepositedAmount",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "depositedAmount",
                "type": "uint128",
                "internalType": "uint128"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getEndTime",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "endTime",
                "type": "uint40",
                "internalType": "uint40"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getGranularity",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "granularity",
                "type": "uint40",
                "internalType": "uint40"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getLockupModel",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "lockupModel",
                "type": "uint8",
                "internalType": "enum Lockup.Model"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getRecipient",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "recipient",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getSender",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "sender",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getStartTime",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "startTime",
                "type": "uint40",
                "internalType": "uint40"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getTranches",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "tranches",
                "type": "tuple[]",
                "internalType": "struct LockupTranched.Tranche[]",
                "components": [
                    {
                        "name": "amount",
                        "type": "uint128",
                        "internalType": "uint128"
                    },
                    {
                        "name": "timestamp",
                        "type": "uint40",
                        "internalType": "uint40"
                    }
                ]
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getUnderlyingToken",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "token",
                "type": "address",
                "internalType": "contract IERC20"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getUnlockAmounts",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "unlockAmounts",
                "type": "tuple",
                "internalType": "struct LockupLinear.UnlockAmounts",
                "components": [
                    {
                        "name": "start",
                        "type": "uint128",
                        "internalType": "uint128"
                    },
                    {
                        "name": "cliff",
                        "type": "uint128",
                        "internalType": "uint128"
                    }
                ]
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getWithdrawnAmount",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "withdrawnAmount",
                "type": "uint128",
                "internalType": "uint128"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "isCancelable",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "result",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "isTransferable",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "result",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "nextStreamId",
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
        "name": "ownerOf",
        "inputs": [
            {
                "name": "tokenId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "owner",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "renounce",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "statusOf",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "status",
                "type": "uint8",
                "internalType": "enum Lockup.Status"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "streamedAmountOf",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "streamedAmount",
                "type": "uint128",
                "internalType": "uint128"
            }
        ],
        "stateMutability": "view"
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
                "name": "tokenId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "wasCanceled",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "result",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "withdraw",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "to",
                "type": "address",
                "internalType": "address"
            },
            {
                "name": "amount",
                "type": "uint128",
                "internalType": "uint128"
            }
        ],
        "outputs": [],
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "withdrawMax",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "to",
                "type": "address",
                "internalType": "address"
            }
        ],
        "outputs": [
            {
                "name": "withdrawnAmount",
                "type": "uint128",
                "internalType": "uint128"
            }
        ],
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "withdrawableAmountOf",
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "withdrawableAmount",
                "type": "uint128",
                "internalType": "uint128"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "event",
        "name": "Transfer",
        "anonymous": false,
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
                "name": "tokenId",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            }
        ]
    },
    {
        "type": "event",
        "name": "CreateLockupLinearStream",
        "anonymous": false,
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "commonParams",
                "type": "tuple",
                "internalType": "struct Lockup.CreateEventCommon",
                "components": [
                    {
                        "name": "funder",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "sender",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "recipient",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "depositAmount",
                        "type": "uint128",
                        "internalType": "uint128"
                    },
                    {
                        "name": "token",
                        "type": "address",
                        "internalType": "contract IERC20"
                    },
                    {
                        "name": "cancelable",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "transferable",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "timestamps",
                        "type": "tuple",
                        "internalType": "struct Lockup.Timestamps",
                        "components": [
                            {
                                "name": "start",
                                "type": "uint40",
                                "internalType": "uint40"
                            },
                            {
                                "name": "end",
                                "type": "uint40",
                                "internalType": "uint40"
                            }
                        ]
                    },
                    {
                        "name": "shape",
                        "type": "string",
                        "internalType": "string"
                    }
                ],
                "indexed": false
            },
            {
                "name": "cliffTime",
                "type": "uint40",
                "indexed": false,
                "internalType": "uint40"
            },
            {
                "name": "granularity",
                "type": "uint40",
                "indexed": false,
                "internalType": "uint40"
            },
            {
                "name": "unlockAmounts",
                "type": "tuple",
                "indexed": false,
                "internalType": "struct LockupLinear.UnlockAmounts",
                "components": [
                    {
                        "name": "start",
                        "type": "uint128",
                        "internalType": "uint128"
                    },
                    {
                        "name": "cliff",
                        "type": "uint128",
                        "internalType": "uint128"
                    }
                ]
            }
        ]
    },
    {
        "type": "event",
        "name": "CreateLockupTranchedStream",
        "anonymous": false,
        "inputs": [
            {
                "name": "streamId",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "commonParams",
                "type": "tuple",
                "internalType": "struct Lockup.CreateEventCommon",
                "components": [
                    {
                        "name": "funder",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "sender",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "recipient",
                        "type": "address",
                        "internalType": "address"
                    },
                    {
                        "name": "depositAmount",
                        "type": "uint128",
                        "internalType": "uint128"
                    },
                    {
                        "name": "token",
                        "type": "address",
                        "internalType": "contract IERC20"
                    },
                    {
                        "name": "cancelable",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "transferable",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "timestamps",
                        "type": "tuple",
                        "internalType": "struct Lockup.Timestamps",
                        "components": [
                            {
                                "name": "start",
                                "type": "uint40",
                                "internalType": "uint40"
                            },
                            {
                                "name": "end",
                                "type": "uint40",
                                "internalType": "uint40"
                            }
                        ]
                    },
                    {
                        "name": "shape",
                        "type": "string",
                        "internalType": "string"
                    }
                ],
                "indexed": false
            },
            {
                "name": "tranches",
                "type": "tuple[]",
                "indexed": false,
                "internalType": "struct LockupTranched.Tranche[]",
                "components": [
                    {
                        "name": "amount",
                        "type": "uint128",
                        "internalType": "uint128"
                    },
                    {
                        "name": "timestamp",
                        "type": "uint40",
                        "internalType": "uint40"
                    }
                ]
            }
        ]
    }
] as const;

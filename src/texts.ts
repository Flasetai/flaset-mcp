// What an AI assistant reads: the server instructions, and each tool's title, description and parameter texts.
export const TEXTS = {
  "instructions": "Use these tools for Flash Deals and the Flaset docs. A Flash Deal exchanges tokens for a fixed price in one transaction and can include vesting. Flash Deals runs on Robinhood Chain today. More networks will follow. Every tool is read-only. Nothing signs or sends a transaction. The server holds no key. Never ask for or pass along a private key or seed phrase. `draft_deal` returns a link to the Flaset app with the deal form filled in. The user opens the link, connects their own wallet, checks every field and signs in the app. Use addresses exactly as the user gave them. Show them in full. Ask the user to compare them in the app before signing.",
  "tools": {
    "check_deal_link": {
      "title": "Check a Flash Deal link",
      "description": "Read a Flash Deal link and check it on chain as the app's buyer page does. Returns the token, amount, price, fee, who may buy, vesting terms and deadline. Reports whether the seller's signature is valid, whether the deal is still open and whether the seller can deliver. With `taker`, also reports whether that wallet may buy and can pay. Read-only.",
      "params": {
        "link": "The full Flash Deal link as the user pasted it.",
        "taker": "Optional. Pass the prospective buyer's wallet address exactly as the user gave it to check whether it may buy and can pay.",
        "network": "Accepts only `robinhood` for Robinhood Chain."
      }
    },
    "draft_deal": {
      "title": "Draft an unsigned Flash Deal",
      "description": "Fill in a Flash Deal for the seller using only what the user gave you. Returns a link to the Flaset app with the deal form filled in. Nothing is signed. The seller opens the link, connects their own wallet, checks every field and signs in the app. With `seller`, also checks the balance, token and fee on chain.",
      "params": {
        "sellAmount": "The amount of the token the user sells. Pass a plain decimal string such as `1000000` or `0.5`, with no thousands separators, symbol or scientific notation.",
        "priceAmount": "The total price the buyer pays in `payToken`. Pass a plain decimal string with no thousands separators, symbol or scientific notation.",
        "payToken": "The token the buyer pays in: `USDG` or `WETH`.",
        "buyerMode": "Who may buy: one wallet, a whitelist of wallets or anyone with the link.",
        "vestingPercent": "The percentage of sold tokens that vests for the buyer, from 0 to 100. The rest arrives at settlement. Use 100 if the user asks for vesting without giving a percentage.",
        "vestingShape": "How the vested portion is released. If omitted, the tool uses cliff when `cliffDays` is set and linear otherwise.",
        "vestingDays": "The vesting duration in days. Applies to every shape except monthly.",
        "cliffDays": "Cliff only. The number of days before the first release. Must be less than `vestingDays`.",
        "vestingSteps": "Steps only. The number of equal releases.",
        "vestingMonths": "Monthly only. The number of months, with one release per month.",
        "transferable": "Whether the buyer can transfer the vesting to another wallet. Leave off unless the user asks.",
        "linkHours": "How many hours the deal link stays open, up to 72. Omit if the user did not give a duration. The link then stays open until the deal settles or is cancelled.",
        "token": "The contract address of the token the user sells, exactly as the user gave it.",
        "seller": "Optional. Pass the seller's wallet address exactly as the user gave it. The tool uses the address only to check the balance. The wallet that connects to the app signs the deal.",
        "buyer": "For `one_wallet` only. Pass the buyer's wallet address exactly as the user gave it.",
        "whitelist": "For `whitelist` only. Pass 1 to 100 wallet addresses exactly as the user gave them.",
        "network": "Accepts only `robinhood` for Robinhood Chain."
      }
    },
    "list_vestings": {
      "title": "List a wallet's vestings",
      "description": "List vestings a wallet currently holds and vestings from deals it sold. For each, returns how much has vested, how much the recipient has claimed, how much they can claim now and when the next portion vests. Read-only. Claim in the app.",
      "params": {
        "address": "The wallet address exactly as the user gave it.",
        "network": "Accepts only `robinhood` for Robinhood Chain."
      }
    },
    "read_receipt": {
      "title": "Read a Flaset receipt",
      "description": "Read a transaction as shown in the Flaset receipt. For a Flash Deal, returns what moved, who received it, the protocol fee and the buyer's vesting stream. Read-only.",
      "params": {
        "tx": "The transaction hash.",
        "network": "Accepts only `robinhood` for Robinhood Chain."
      }
    },
    "token_info": {
      "title": "Look up a token by contract",
      "description": "Look up a token by its exact contract address. Returns the symbol, name, decimals and supply from the chain and whether the Flaset app lists the token. Flags lookalikes and links in the token name or symbol. Looks for the logo on the token first, then on DexScreener, then on GeckoTerminal. Returns the logo if found. Read-only.",
      "params": {
        "address": "The token contract address exactly as the user gave it.",
        "network": "Accepts only `robinhood` for Robinhood Chain."
      }
    },
    "search_docs": {
      "title": "Search the Flaset docs",
      "description": "Search the Flaset docs for Flash Deals, vesting, fees, Flash Agent or contracts. Returns the best-matching sections with links to the docs.",
      "params": {
        "query": "A few words to look up in the docs.",
        "limit": "The number of sections to return, from 1 to 10 (5 by default)."
      }
    }
  }
} as const;

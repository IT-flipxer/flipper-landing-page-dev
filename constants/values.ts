export const inquiryTypes = [
  { label: "General Trading Inquiry", value: "General Trading Inquiry" },
  { label: "Large Volume Trading", value: "Large Volume Trading" },
  { label: "Corporate Account Setup", value: "Corporate Account Setup" },
  { label: "Partnership Opportunities", value: "Partnership Opportunities" },
  { label: "Technical Support", value: "Technical Support" },
  { label: "Compliance & Regulation", value: "Compliance & Regulation" },
  { label: "Others", value: "Others" },
];

export const faqLovs = [
  {
    id: 1,
    category: "General Questions",
    qa: [
      {
        question: "What is the Purpose of FLIPXER?",
        answer:
          "The platform allows you to buy, sell, store, and transfer cryptocurrencies securely. You can also swap crypto, send funds globally, and track your portfolio in real time.",
      },
      {
        question: "Is this platform available in my country?",
        answer:
          "We support most regions worldwide. However, due to regulatory restrictions, access may be limited in certain countries. Please refer to our supported regions page.",
      },
    ],
  },

  {
    id: 2,
    category: "Trading & Transactions",
    qa: [
      {
        question: "  Can I sell my crypto for fiat (like NGN, USD)?",
        answer:
          'Yes. Select the "Sell" option, choose your crypto, and enter your payout method (e.g., bank account or wallet). The funds will be sent after confirmation.',
      },
      {
        question: "What cryptocurrencies are supported?",
        answer:
          "We currently process payments through stablecoins USDC and USDT. With plans to roll out more assets.",
      },
      {
        question: "What are stablecoins?",
        answer:
          "Stablecoins are backed by external assets such as US dollars, gold, or commodities that are traded on exchanges. Different from computer-mined cryptos like Bitcoin, ETH, and DogeCoin.",
      },
      {
        question: "What is the minimum trade amount?",
        answer:
          "This varies by currency. The minimum is typically equivalent to a few dollars' worth. You'll see the specific minimum on the trade screen.",
      },
      {
        question: "How do I receive crypto?",
        answer:
          'Go to "Wallet," select the coin, click "Receive," and copy your wallet address. Share it with the sender. Always confirm the right network is used.',
      },
      {
        question: "How do I send crypto?",
        answer: `Go to "Wallet," select the coin, click "Send," paste the recipient's wallet address, enter the amount, and confirm the transaction.`,
      },
      {
        question: "Can I transfer funds to another user on this platform?",
        answer:
          "Yes, you can send crypto to another registered user by using their username or email for instant internal transfers with zero fees.",
      },
      {
        question: "What is a wallet address?",
        answer:
          "A wallet address is a unique identifier for receiving crypto. Each currency has a different address format. Double-check before sending.",
      },
      {
        question:
          "Do I need to verify my account before I can accept payments?",
        answer: `The signup process requires that you provide the basic information and business documents required to create your business account. {"\n"}In addition, registered businesses are required to verify their accounts before they can create payment links. However, starter businesses may begin accepting (limited) payments immediately after creating their accounts.`,
      },
    ],
  },
  {
    id: 3,
    category: "Security & Support",
    qa: [
      {
        question: "How secure is this platform?",
        answer:
          "We use end-to-end encryption, two-factor authentication (2FA), and other security protocols to protect your assets.",
      },
      {
        question: "What should I do if I suspect unauthorized activity?",
        answer:
          "Immediately change your password and contact support. Enable 2FA and avoid clicking on unknown links or emails.",
      },
      {
        question: "How can I keep my account safe?",
        answer:
          "\u2022 Use a strong password\n\u2022 Enable 2FA\n\u2022 Never share your login details\n\u2022 Log out after use\n\u2022 Use official app/website only\n\u2022 \n\u2022 ",
      },
      {
        question: "What is 2FA?",
        answer:
          "Two-Factor Authentication (2FA) adds an extra layer of security to your cryptocurrency accounts, making it much harder for unauthorized users to gain access. It requires a second verification method beyond your password, typically a code from an authenticator app or SMS message, to confirm your identity. This significantly reduces the risk of hacking and theft of your digital assets.",
      },
    ],
  },

  {
    id: 4,
    category: "Regulatory and Compliance",
    qa: [
      {
        question: "What is KYC/KYB and why is it required?",
        answer:
          "KYC (Know Your Customer), KYB (know your business) is a process to verify your identity. It's required to comply with anti-money laundering (AML) regulations and protect users.",
      },
      {
        question: "How do I verify my account?",
        answer:
          "Upload a valid government-issued ID and a clear selfie. Verification is typically completed within 24 hours.",
      },
      {
        question: "Why is my KYC/KYB verification unsuccessful?",
        answer:
          "A number of factors can lead to KYC/KYB verification being unsuccessful. The most common issues are:\n\u2022 An issue with your BVN\n\u2022 Upload of blurry documents\n\u2022 Wrong file size\n\u2022 Wrong document selection",
      },
      {
        question: "Do I need to be KYC verified to withdraw?",
        answer:
          "Yes, you need to have completed your KYC/KYB verification to initiate withdrawals.",
      },
    ],
  },
  {
    id: 5,
    category: "Other Questions",
    qa: [
      {
        question: "What are network/gas fees?",
        answer:
          "These are blockchain transaction fees paid to miners/validators. Fees vary depending on network congestion and crypto type.",
      },
      {
        question: "Can I recover funds sent to the wrong address?",
        answer:
          "Unfortunately, crypto transactions are irreversible. Double-check the wallet address and network before sending.",
      },
      {
        question: "Can I generate transaction reports?",
        answer:
          "Yes, you can generate transaction reports over a one, three, and six months, timeframe.",
      },
      {
        question: "Where can I contact support?",
        answer:
          "Use our in-app live chat, email support, or visit the help center for assistance.",
      },
      {
        question: "Is crypto legal?",
        answer:
          "Cryptocurrency regulations vary by country. Always check local laws. Our platform complies with applicable regulations in supported regions.",
      },
    ],
  },
];

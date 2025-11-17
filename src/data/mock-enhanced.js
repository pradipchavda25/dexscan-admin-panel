/**
 * Mock data for Enhanced Token Info
 * @typedef {Object} EnhancedTokenInfo
 * @property {string} id - Unique enhanced info ID
 * @property {string} tokenAddress - Token contract address
 * @property {string} tokenName - Token name
 * @property {string} tokenSymbol - Token symbol
 * @property {string} tokenLogo - URL to token logo
 * @property {string} network - Blockchain network
 * @property {string} contactEmail - Contact email
 * @property {string} [contactName] - Contact name (optional)
 * @property {string} purchaseDate - ISO date string
 * @property {('pending'|'in-review'|'completed'|'live')} status - Processing status
 * @property {Object} socialLinks - Social media links
 * @property {string} [socialLinks.twitter] - Twitter URL
 * @property {string} [socialLinks.telegram] - Telegram URL
 * @property {string} [socialLinks.discord] - Discord URL
 * @property {string} [socialLinks.website] - Website URL
 * @property {string} [socialLinks.docs] - Documentation URL
 * @property {Object} description - Token description
 * @property {string} description.short - Short description (280 chars)
 * @property {string} description.long - Long description (HTML)
 * @property {string[]} description.tags - Tags array
 * @property {string[]} lockedWallets - Array of locked wallet addresses
 * @property {number} paymentAmount - Payment amount ($99)
 * @property {('paid'|'pending'|'refunded')} paymentStatus - Payment status
 * @property {('crypto'|'card')} paymentMethod - Payment method
 * @property {string} [processingNotes] - Internal processing notes
 * @property {Array<Object>} statusHistory - Status change history
 * @property {string} [completedDate] - ISO date string (optional)
 * @property {string} [liveDate] - ISO date string (optional)
 * @property {string} createdAt - ISO date string
 * @property {string} updatedAt - ISO date string
 */

export const mockEnhanced = [
  {
    id: 'enhanced_1',
    tokenAddress: '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984',
    tokenName: 'Uniswap',
    tokenSymbol: 'UNI',
    tokenLogo: 'https://cryptologos.cc/logos/uniswap-uni-logo.png',
    network: 'ethereum',
    contactEmail: 'team@uniswap.org',
    contactName: 'Hayden Adams',
    purchaseDate: '2025-01-10T10:00:00Z',
    status: 'live',
    socialLinks: {
      twitter: 'https://twitter.com/Uniswap',
      telegram: 'https://t.me/uniswap',
      discord: 'https://discord.gg/uniswap',
      website: 'https://uniswap.org',
      docs: 'https://docs.uniswap.org'
    },
    description: {
      short: 'A fully decentralized protocol for automated liquidity provision on Ethereum.',
      long: '<p>Uniswap is a decentralized exchange protocol that enables trustless token swaps on Ethereum. It uses an automated market maker (AMM) model to facilitate trades without order books.</p>',
      tags: ['DeFi', 'DEX', 'Verified', 'Top 10']
    },
    lockedWallets: ['0xdead000000000000000000000000000000000000', '0x0000000000000000000000000000000000000000'],
    paymentAmount: 99,
    paymentStatus: 'paid',
    paymentMethod: 'crypto',
    processingNotes: 'Quick verification - all docs provided upfront',
    statusHistory: [
      { status: 'pending', timestamp: '2025-01-10T10:00:00Z', note: 'Order received' },
      { status: 'in-review', timestamp: '2025-01-10T10:30:00Z', note: 'Started verification' },
      { status: 'completed', timestamp: '2025-01-10T11:00:00Z', note: 'All info verified' },
      { status: 'live', timestamp: '2025-01-10T11:30:00Z', note: 'Published to DEXScan' }
    ],
    completedDate: '2025-01-10T11:00:00Z',
    liveDate: '2025-01-10T11:30:00Z',
    createdAt: '2025-01-10T10:00:00Z',
    updatedAt: '2025-01-10T11:30:00Z'
  },
  {
    id: 'enhanced_2',
    tokenAddress: '0x7Fc66500c84A76Ad7e9c93437bFc5Ac33E2DDaE9',
    tokenName: 'Aave',
    tokenSymbol: 'AAVE',
    tokenLogo: 'https://cryptologos.cc/logos/aave-aave-logo.png',
    network: 'ethereum',
    contactEmail: 'info@aave.com',
    contactName: 'Stani Kulechov',
    purchaseDate: '2025-01-12T14:00:00Z',
    status: 'completed',
    socialLinks: {
      twitter: 'https://twitter.com/AaveAave',
      telegram: 'https://t.me/Aavesome',
      discord: 'https://discord.gg/aave',
      website: 'https://aave.com',
      docs: 'https://docs.aave.com'
    },
    description: {
      short: 'Decentralized non-custodial liquidity protocol where users can participate as depositors or borrowers.',
      long: '<p>Aave is an open source and non-custodial liquidity protocol for earning interest on deposits and borrowing assets.</p>',
      tags: ['DeFi', 'Lending', 'Verified']
    },
    lockedWallets: ['0xdead000000000000000000000000000000000001'],
    paymentAmount: 99,
    paymentStatus: 'paid',
    paymentMethod: 'crypto',
    processingNotes: 'Ready to publish, waiting for final approval',
    statusHistory: [
      { status: 'pending', timestamp: '2025-01-12T14:00:00Z', note: 'Order received' },
      { status: 'in-review', timestamp: '2025-01-12T14:45:00Z', note: 'Verification started' },
      { status: 'completed', timestamp: '2025-01-12T15:30:00Z', note: 'Verification complete' }
    ],
    completedDate: '2025-01-12T15:30:00Z',
    createdAt: '2025-01-12T14:00:00Z',
    updatedAt: '2025-01-12T15:30:00Z'
  },
  {
    id: 'enhanced_3',
    tokenAddress: '0x514910771AF9Ca656af840dff83E8264EcF986CA',
    tokenName: 'Chainlink',
    tokenSymbol: 'LINK',
    tokenLogo: 'https://cryptologos.cc/logos/chainlink-link-logo.png',
    network: 'ethereum',
    contactEmail: 'support@chain.link',
    contactName: 'Sergey Nazarov',
    purchaseDate: '2025-01-14T09:00:00Z',
    status: 'in-review',
    socialLinks: {
      twitter: 'https://twitter.com/chainlink',
      telegram: 'https://t.me/chainlink',
      discord: 'https://discord.gg/chainlink',
      website: 'https://chain.link',
      docs: 'https://docs.chain.link'
    },
    description: {
      short: 'Decentralized oracle network providing reliable, tamper-proof data for complex smart contracts.',
      long: '<p>Chainlink is a decentralized oracle network that enables smart contracts to securely access off-chain data feeds, web APIs, and traditional bank payments.</p>',
      tags: ['Oracle', 'Infrastructure', 'Verified']
    },
    lockedWallets: [],
    paymentAmount: 99,
    paymentStatus: 'paid',
    paymentMethod: 'card',
    processingNotes: 'Verifying social links and documentation',
    statusHistory: [
      { status: 'pending', timestamp: '2025-01-14T09:00:00Z', note: 'Order received' },
      { status: 'in-review', timestamp: '2025-01-14T09:30:00Z', note: 'Review in progress' }
    ],
    createdAt: '2025-01-14T09:00:00Z',
    updatedAt: '2025-01-14T09:30:00Z'
  },
  {
    id: 'enhanced_4',
    tokenAddress: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
    tokenName: 'Dai Stablecoin',
    tokenSymbol: 'DAI',
    tokenLogo: 'https://cryptologos.cc/logos/multi-collateral-dai-dai-logo.png',
    network: 'ethereum',
    contactEmail: 'contact@makerdao.com',
    purchaseDate: '2025-01-15T16:00:00Z',
    status: 'pending',
    socialLinks: {
      twitter: 'https://twitter.com/MakerDAO',
      website: 'https://makerdao.com',
      docs: 'https://docs.makerdao.com'
    },
    description: {
      short: 'Decentralized stablecoin pegged to the US Dollar, maintained by MakerDAO.',
      long: '<p>DAI is a stablecoin cryptocurrency which aims to keep its value as close to one United States dollar as possible through an automated system of smart contracts.</p>',
      tags: ['Stablecoin', 'DeFi']
    },
    lockedWallets: [],
    paymentAmount: 99,
    paymentStatus: 'paid',
    paymentMethod: 'crypto',
    processingNotes: 'Just submitted, needs initial review',
    statusHistory: [
      { status: 'pending', timestamp: '2025-01-15T16:00:00Z', note: 'Order received' }
    ],
    createdAt: '2025-01-15T16:00:00Z',
    updatedAt: '2025-01-15T16:00:00Z'
  },
  {
    id: 'enhanced_5',
    tokenAddress: '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599',
    tokenName: 'Wrapped Bitcoin',
    tokenSymbol: 'WBTC',
    tokenLogo: 'https://cryptologos.cc/logos/wrapped-bitcoin-wbtc-logo.png',
    network: 'ethereum',
    contactEmail: 'info@wbtc.network',
    contactName: 'WBTC Team',
    purchaseDate: '2025-01-08T11:00:00Z',
    status: 'live',
    socialLinks: {
      twitter: 'https://twitter.com/WrappedBTC',
      website: 'https://wbtc.network',
      docs: 'https://wbtc.network/dashboard/faq'
    },
    description: {
      short: 'An ERC20 token backed 1:1 with Bitcoin, bringing Bitcoin to the Ethereum blockchain.',
      long: '<p>Wrapped Bitcoin (WBTC) is the first ERC20 token backed 1:1 with Bitcoin. Completely transparent. 100% verifiable. Community led.</p>',
      tags: ['Wrapped', 'Bitcoin', 'Verified']
    },
    lockedWallets: ['0xdead000000000000000000000000000000000002'],
    paymentAmount: 99,
    paymentStatus: 'paid',
    paymentMethod: 'crypto',
    processingNotes: 'Standard process - no issues',
    statusHistory: [
      { status: 'pending', timestamp: '2025-01-08T11:00:00Z', note: 'Order received' },
      { status: 'in-review', timestamp: '2025-01-08T12:00:00Z', note: 'Review started' },
      { status: 'completed', timestamp: '2025-01-08T13:30:00Z', note: 'Completed' },
      { status: 'live', timestamp: '2025-01-08T14:00:00Z', note: 'Published' }
    ],
    completedDate: '2025-01-08T13:30:00Z',
    liveDate: '2025-01-08T14:00:00Z',
    createdAt: '2025-01-08T11:00:00Z',
    updatedAt: '2025-01-08T14:00:00Z'
  },
  {
    id: 'enhanced_6',
    tokenAddress: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
    tokenName: 'Wrapped Ether',
    tokenSymbol: 'WETH',
    tokenLogo: 'https://cryptologos.cc/logos/ethereum-eth-logo.png',
    network: 'ethereum',
    contactEmail: 'contact@weth.io',
    purchaseDate: '2025-01-16T08:00:00Z',
    status: 'in-review',
    socialLinks: {
      website: 'https://weth.io'
    },
    description: {
      short: 'ERC-20 compatible wrapped Ether for DeFi applications.',
      long: '<p>WETH is Wrapped Ether, an ERC-20 compatible version of ETH that can be used in decentralized applications.</p>',
      tags: ['Wrapped', 'Ethereum']
    },
    lockedWallets: [],
    paymentAmount: 99,
    paymentStatus: 'paid',
    paymentMethod: 'card',
    processingNotes: 'Need more social links',
    statusHistory: [
      { status: 'pending', timestamp: '2025-01-16T08:00:00Z', note: 'Order received' },
      { status: 'in-review', timestamp: '2025-01-16T08:45:00Z', note: 'Reviewing submission' }
    ],
    createdAt: '2025-01-16T08:00:00Z',
    updatedAt: '2025-01-16T08:45:00Z'
  },
  {
    id: 'enhanced_7',
    tokenAddress: '0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE',
    tokenName: 'Shiba Inu',
    tokenSymbol: 'SHIB',
    tokenLogo: 'https://cryptologos.cc/logos/shiba-inu-shib-logo.png',
    network: 'ethereum',
    contactEmail: 'contact@shibatoken.com',
    purchaseDate: '2025-01-07T13:00:00Z',
    status: 'live',
    socialLinks: {
      twitter: 'https://twitter.com/Shibtoken',
      telegram: 'https://t.me/ShibaInu_Dogecoinkiller',
      discord: 'https://discord.gg/shibarmy',
      website: 'https://shibatoken.com'
    },
    description: {
      short: 'Decentralized meme token that grew into a vibrant ecosystem with DeFi capabilities.',
      long: '<p>SHIB is a decentralized, spontaneous community building experiment. It began as a meme coin but has evolved into a complete ecosystem.</p>',
      tags: ['Meme', 'Community', 'Verified']
    },
    lockedWallets: ['0xdead000000000000000000000000000000000003'],
    paymentAmount: 99,
    paymentStatus: 'paid',
    paymentMethod: 'crypto',
    processingNotes: 'Fast turnaround - all info provided',
    statusHistory: [
      { status: 'pending', timestamp: '2025-01-07T13:00:00Z', note: 'Order received' },
      { status: 'in-review', timestamp: '2025-01-07T13:30:00Z', note: 'Review started' },
      { status: 'completed', timestamp: '2025-01-07T14:30:00Z', note: 'Completed' },
      { status: 'live', timestamp: '2025-01-07T15:00:00Z', note: 'Published' }
    ],
    completedDate: '2025-01-07T14:30:00Z',
    liveDate: '2025-01-07T15:00:00Z',
    createdAt: '2025-01-07T13:00:00Z',
    updatedAt: '2025-01-07T15:00:00Z'
  },
  {
    id: 'enhanced_8',
    tokenAddress: '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F985',
    tokenName: 'Polygon',
    tokenSymbol: 'MATIC',
    tokenLogo: 'https://cryptologos.cc/logos/polygon-matic-logo.png',
    network: 'ethereum',
    contactEmail: 'team@polygon.technology',
    contactName: 'Polygon Team',
    purchaseDate: '2025-01-11T10:00:00Z',
    status: 'live',
    socialLinks: {
      twitter: 'https://twitter.com/0xPolygon',
      telegram: 'https://t.me/polygonofficial',
      discord: 'https://discord.gg/polygon',
      website: 'https://polygon.technology',
      docs: 'https://docs.polygon.technology'
    },
    description: {
      short: 'Ethereum scaling and infrastructure development platform designed to support scaling solutions.',
      long: '<p>Polygon is a protocol and a framework for building and connecting Ethereum-compatible blockchain networks.</p>',
      tags: ['Layer 2', 'Scaling', 'Infrastructure', 'Verified']
    },
    lockedWallets: [],
    paymentAmount: 99,
    paymentStatus: 'paid',
    paymentMethod: 'crypto',
    processingNotes: 'Premium customer',
    statusHistory: [
      { status: 'pending', timestamp: '2025-01-11T10:00:00Z', note: 'Order received' },
      { status: 'in-review', timestamp: '2025-01-11T10:15:00Z', note: 'Quick review' },
      { status: 'completed', timestamp: '2025-01-11T11:00:00Z', note: 'Completed' },
      { status: 'live', timestamp: '2025-01-11T11:15:00Z', note: 'Published' }
    ],
    completedDate: '2025-01-11T11:00:00Z',
    liveDate: '2025-01-11T11:15:00Z',
    createdAt: '2025-01-11T10:00:00Z',
    updatedAt: '2025-01-11T11:15:00Z'
  },
  {
    id: 'enhanced_9',
    tokenAddress: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
    tokenName: 'USD Coin',
    tokenSymbol: 'USDC',
    tokenLogo: 'https://cryptologos.cc/logos/usd-coin-usdc-logo.png',
    network: 'ethereum',
    contactEmail: 'support@circle.com',
    contactName: 'Circle Team',
    purchaseDate: '2025-01-13T15:00:00Z',
    status: 'completed',
    socialLinks: {
      twitter: 'https://twitter.com/circle',
      website: 'https://www.circle.com/en/usdc',
      docs: 'https://developers.circle.com'
    },
    description: {
      short: 'Fully reserved dollar digital currency, always redeemable 1:1 for US dollars.',
      long: '<p>USDC is a fully reserved stablecoin, meaning every digital dollar is backed by cash or short-term US Treasuries.</p>',
      tags: ['Stablecoin', 'Verified', 'Top 10']
    },
    lockedWallets: [],
    paymentAmount: 99,
    paymentStatus: 'paid',
    paymentMethod: 'card',
    processingNotes: 'Awaiting final publish',
    statusHistory: [
      { status: 'pending', timestamp: '2025-01-13T15:00:00Z', note: 'Order received' },
      { status: 'in-review', timestamp: '2025-01-13T15:30:00Z', note: 'Review started' },
      { status: 'completed', timestamp: '2025-01-13T16:30:00Z', note: 'Completed' }
    ],
    completedDate: '2025-01-13T16:30:00Z',
    createdAt: '2025-01-13T15:00:00Z',
    updatedAt: '2025-01-13T16:30:00Z'
  },
  {
    id: 'enhanced_10',
    tokenAddress: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
    tokenName: 'Tether USD',
    tokenSymbol: 'USDT',
    tokenLogo: 'https://cryptologos.cc/logos/tether-usdt-logo.png',
    network: 'ethereum',
    contactEmail: 'support@tether.to',
    purchaseDate: '2025-01-09T12:00:00Z',
    status: 'live',
    socialLinks: {
      twitter: 'https://twitter.com/Tether_to',
      website: 'https://tether.to'
    },
    description: {
      short: 'The most widely used stablecoin, pegged 1:1 to the US Dollar.',
      long: '<p>Tether (USDT) is a stablecoin designed to maintain a stable value by pegging its value to a reserve asset, typically the US Dollar.</p>',
      tags: ['Stablecoin', 'Top 10', 'Verified']
    },
    lockedWallets: [],
    paymentAmount: 99,
    paymentStatus: 'paid',
    paymentMethod: 'crypto',
    processingNotes: 'Standard verification',
    statusHistory: [
      { status: 'pending', timestamp: '2025-01-09T12:00:00Z', note: 'Order received' },
      { status: 'in-review', timestamp: '2025-01-09T13:00:00Z', note: 'Review started' },
      { status: 'completed', timestamp: '2025-01-09T14:00:00Z', note: 'Completed' },
      { status: 'live', timestamp: '2025-01-09T14:30:00Z', note: 'Published' }
    ],
    completedDate: '2025-01-09T14:00:00Z',
    liveDate: '2025-01-09T14:30:00Z',
    createdAt: '2025-01-09T12:00:00Z',
    updatedAt: '2025-01-09T14:30:00Z'
  }
]

export async function getEnhanced() {
  return mockEnhanced
}

export async function getEnhancedById(id) {
  return mockEnhanced.find((enhanced) => enhanced.id === id)
}

export async function getEnhancedByStatus(status) {
  return mockEnhanced.filter((enhanced) => enhanced.status === status)
}

export async function getPendingEnhanced() {
  return getEnhancedByStatus('pending')
}

export async function getInReviewEnhanced() {
  return getEnhancedByStatus('in-review')
}

export async function getCompletedEnhanced() {
  return getEnhancedByStatus('completed')
}

export async function getLiveEnhanced() {
  return getEnhancedByStatus('live')
}

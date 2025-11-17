/**
 * Mock data for Token Boosts
 * @typedef {Object} Boost
 * @property {string} id - Unique boost ID
 * @property {string} tokenAddress - Token contract address
 * @property {string} tokenName - Token name
 * @property {string} tokenSymbol - Token symbol
 * @property {string} tokenLogo - URL to token logo
 * @property {('ethereum'|'base'|'arbitrum')} network - Blockchain network
 * @property {('featured'|'top-trending'|'promoted')} boostType - Type of boost
 * @property {number} position - Position 1-10
 * @property {string} startDate - ISO date string
 * @property {string} endDate - ISO date string
 * @property {('active'|'expired'|'scheduled')} status - Boost status
 * @property {number} paymentAmount - Payment amount in USD
 * @property {('crypto'|'card')} paymentMethod - Payment method
 * @property {string} [paymentTxHash] - Transaction hash (optional)
 * @property {string} [notes] - Internal notes (optional)
 * @property {string} createdAt - ISO date string
 * @property {string} updatedAt - ISO date string
 */

export const mockBoosts = [
  {
    id: 'boost_1',
    tokenAddress: '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984',
    tokenName: 'Uniswap',
    tokenSymbol: 'UNI',
    tokenLogo: 'https://cryptologos.cc/logos/uniswap-uni-logo.png',
    network: 'ethereum',
    boostType: 'top-trending',
    position: 1,
    startDate: '2025-01-15T00:00:00Z',
    endDate: '2025-01-22T00:00:00Z',
    status: 'active',
    paymentAmount: 1500,
    paymentMethod: 'crypto',
    paymentTxHash: '0x1234567890abcdef',
    notes: 'VIP customer - priority support',
    createdAt: '2025-01-14T10:00:00Z',
    updatedAt: '2025-01-15T10:00:00Z'
  },
  {
    id: 'boost_2',
    tokenAddress: '0x7Fc66500c84A76Ad7e9c93437bFc5Ac33E2DDaE9',
    tokenName: 'Aave',
    tokenSymbol: 'AAVE',
    tokenLogo: 'https://cryptologos.cc/logos/aave-aave-logo.png',
    network: 'ethereum',
    boostType: 'featured',
    position: 2,
    startDate: '2025-01-16T00:00:00Z',
    endDate: '2025-01-23T00:00:00Z',
    status: 'active',
    paymentAmount: 1200,
    paymentMethod: 'crypto',
    paymentTxHash: '0xabcdef1234567890',
    createdAt: '2025-01-15T11:00:00Z',
    updatedAt: '2025-01-16T11:00:00Z'
  },
  {
    id: 'boost_3',
    tokenAddress: '0x514910771AF9Ca656af840dff83E8264EcF986CA',
    tokenName: 'Chainlink',
    tokenSymbol: 'LINK',
    tokenLogo: 'https://cryptologos.cc/logos/chainlink-link-logo.png',
    network: 'ethereum',
    boostType: 'promoted',
    position: 3,
    startDate: '2025-01-17T00:00:00Z',
    endDate: '2025-01-24T00:00:00Z',
    status: 'active',
    paymentAmount: 900,
    paymentMethod: 'card',
    createdAt: '2025-01-16T12:00:00Z',
    updatedAt: '2025-01-17T12:00:00Z'
  },
  {
    id: 'boost_4',
    tokenAddress: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
    tokenName: 'Dai Stablecoin',
    tokenSymbol: 'DAI',
    tokenLogo: 'https://cryptologos.cc/logos/multi-collateral-dai-dai-logo.png',
    network: 'base',
    boostType: 'top-trending',
    position: 1,
    startDate: '2025-01-18T00:00:00Z',
    endDate: '2025-01-25T00:00:00Z',
    status: 'scheduled',
    paymentAmount: 600,
    paymentMethod: 'crypto',
    paymentTxHash: '0x9876543210fedcba',
    createdAt: '2025-01-17T13:00:00Z',
    updatedAt: '2025-01-17T13:00:00Z'
  },
  {
    id: 'boost_5',
    tokenAddress: '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599',
    tokenName: 'Wrapped Bitcoin',
    tokenSymbol: 'WBTC',
    tokenLogo: 'https://cryptologos.cc/logos/wrapped-bitcoin-wbtc-logo.png',
    network: 'arbitrum',
    boostType: 'featured',
    position: 4,
    startDate: '2025-01-10T00:00:00Z',
    endDate: '2025-01-17T00:00:00Z',
    status: 'active',
    paymentAmount: 800,
    paymentMethod: 'crypto',
    paymentTxHash: '0xfedcba9876543210',
    createdAt: '2025-01-09T14:00:00Z',
    updatedAt: '2025-01-10T14:00:00Z'
  },
  {
    id: 'boost_6',
    tokenAddress: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
    tokenName: 'Wrapped Ether',
    tokenSymbol: 'WETH',
    tokenLogo: 'https://cryptologos.cc/logos/ethereum-eth-logo.png',
    network: 'ethereum',
    boostType: 'promoted',
    position: 5,
    startDate: '2025-01-12T00:00:00Z',
    endDate: '2025-01-19T00:00:00Z',
    status: 'active',
    paymentAmount: 700,
    paymentMethod: 'card',
    notes: 'Repeat customer',
    createdAt: '2025-01-11T15:00:00Z',
    updatedAt: '2025-01-12T15:00:00Z'
  },
  {
    id: 'boost_7',
    tokenAddress: '0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE',
    tokenName: 'Shiba Inu',
    tokenSymbol: 'SHIB',
    tokenLogo: 'https://cryptologos.cc/logos/shiba-inu-shib-logo.png',
    network: 'base',
    boostType: 'top-trending',
    position: 2,
    startDate: '2025-01-14T00:00:00Z',
    endDate: '2025-01-21T00:00:00Z',
    status: 'active',
    paymentAmount: 550,
    paymentMethod: 'crypto',
    paymentTxHash: '0x1122334455667788',
    createdAt: '2025-01-13T16:00:00Z',
    updatedAt: '2025-01-14T16:00:00Z'
  },
  {
    id: 'boost_8',
    tokenAddress: '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F985',
    tokenName: 'Polygon',
    tokenSymbol: 'MATIC',
    tokenLogo: 'https://cryptologos.cc/logos/polygon-matic-logo.png',
    network: 'ethereum',
    boostType: 'featured',
    position: 6,
    startDate: '2025-01-05T00:00:00Z',
    endDate: '2025-01-12T00:00:00Z',
    status: 'expired',
    paymentAmount: 650,
    paymentMethod: 'crypto',
    paymentTxHash: '0x8877665544332211',
    createdAt: '2025-01-04T17:00:00Z',
    updatedAt: '2025-01-05T17:00:00Z'
  },
  {
    id: 'boost_9',
    tokenAddress: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
    tokenName: 'USD Coin',
    tokenSymbol: 'USDC',
    tokenLogo: 'https://cryptologos.cc/logos/usd-coin-usdc-logo.png',
    network: 'arbitrum',
    boostType: 'promoted',
    position: 7,
    startDate: '2025-01-13T00:00:00Z',
    endDate: '2025-01-20T00:00:00Z',
    status: 'active',
    paymentAmount: 500,
    paymentMethod: 'card',
    createdAt: '2025-01-12T18:00:00Z',
    updatedAt: '2025-01-13T18:00:00Z'
  },
  {
    id: 'boost_10',
    tokenAddress: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
    tokenName: 'Tether USD',
    tokenSymbol: 'USDT',
    tokenLogo: 'https://cryptologos.cc/logos/tether-usdt-logo.png',
    network: 'base',
    boostType: 'top-trending',
    position: 3,
    startDate: '2025-01-11T00:00:00Z',
    endDate: '2025-01-18T00:00:00Z',
    status: 'active',
    paymentAmount: 450,
    paymentMethod: 'crypto',
    paymentTxHash: '0xaabbccddee112233',
    notes: 'Standard service',
    createdAt: '2025-01-10T19:00:00Z',
    updatedAt: '2025-01-11T19:00:00Z'
  },
  {
    id: 'boost_11',
    tokenAddress: '0x6982508145454Ce325dDbE47a25d4ec3d2311933',
    tokenName: 'Pepe',
    tokenSymbol: 'PEPE',
    tokenLogo: 'https://cryptologos.cc/logos/pepe-pepe-logo.png',
    network: 'ethereum',
    boostType: 'featured',
    position: 8,
    startDate: '2025-01-09T00:00:00Z',
    endDate: '2025-01-16T00:00:00Z',
    status: 'active',
    paymentAmount: 350,
    paymentMethod: 'crypto',
    paymentTxHash: '0x3344556677889900',
    createdAt: '2025-01-08T20:00:00Z',
    updatedAt: '2025-01-09T20:00:00Z'
  },
  {
    id: 'boost_12',
    tokenAddress: '0x0bc529c00C6401aEF6D220BE8C6Ea1667F6Ad93e',
    tokenName: 'yearn.finance',
    tokenSymbol: 'YFI',
    tokenLogo: 'https://cryptologos.cc/logos/yearn-finance-yfi-logo.png',
    network: 'arbitrum',
    boostType: 'promoted',
    position: 9,
    startDate: '2025-01-08T00:00:00Z',
    endDate: '2025-01-15T00:00:00Z',
    status: 'active',
    paymentAmount: 300,
    paymentMethod: 'card',
    createdAt: '2025-01-07T21:00:00Z',
    updatedAt: '2025-01-08T21:00:00Z'
  },
  {
    id: 'boost_13',
    tokenAddress: '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F986',
    tokenName: 'Maker',
    tokenSymbol: 'MKR',
    tokenLogo: 'https://cryptologos.cc/logos/maker-mkr-logo.png',
    network: 'ethereum',
    boostType: 'top-trending',
    position: 10,
    startDate: '2025-01-06T00:00:00Z',
    endDate: '2025-01-13T00:00:00Z',
    status: 'active',
    paymentAmount: 250,
    paymentMethod: 'crypto',
    paymentTxHash: '0x5566778899001122',
    createdAt: '2025-01-05T22:00:00Z',
    updatedAt: '2025-01-06T22:00:00Z'
  },
  {
    id: 'boost_14',
    tokenAddress: '0xBB0E17EF65F82Ab018d8EDd776e8DD940327B28b',
    tokenName: 'Axie Infinity',
    tokenSymbol: 'AXS',
    tokenLogo: 'https://cryptologos.cc/logos/axie-infinity-axs-logo.png',
    network: 'base',
    boostType: 'featured',
    position: 4,
    startDate: '2025-01-04T00:00:00Z',
    endDate: '2025-01-11T00:00:00Z',
    status: 'expired',
    paymentAmount: 200,
    paymentMethod: 'crypto',
    paymentTxHash: '0x7788990011223344',
    createdAt: '2025-01-03T23:00:00Z',
    updatedAt: '2025-01-04T23:00:00Z'
  },
  {
    id: 'boost_15',
    tokenAddress: '0x4d224452801ACEd8B2F0aebE155379bb5D594381',
    tokenName: 'ApeCoin',
    tokenSymbol: 'APE',
    tokenLogo: 'https://cryptologos.cc/logos/apecoin-ape-ape-logo.png',
    network: 'arbitrum',
    boostType: 'promoted',
    position: 5,
    startDate: '2025-01-19T00:00:00Z',
    endDate: '2025-01-26T00:00:00Z',
    status: 'scheduled',
    paymentAmount: 150,
    paymentMethod: 'card',
    createdAt: '2025-01-18T08:00:00Z',
    updatedAt: '2025-01-18T08:00:00Z'
  },
  {
    id: 'boost_16',
    tokenAddress: '0x0F5D2fB29fb7d3CFeE444a200298f468908cC942',
    tokenName: 'Decentraland',
    tokenSymbol: 'MANA',
    tokenLogo: 'https://cryptologos.cc/logos/decentraland-mana-logo.png',
    network: 'ethereum',
    boostType: 'top-trending',
    position: 4,
    startDate: '2025-01-07T00:00:00Z',
    endDate: '2025-01-14T00:00:00Z',
    status: 'active',
    paymentAmount: 100,
    paymentMethod: 'crypto',
    paymentTxHash: '0x9900112233445566',
    createdAt: '2025-01-06T09:00:00Z',
    updatedAt: '2025-01-07T09:00:00Z'
  },
  {
    id: 'boost_17',
    tokenAddress: '0xc00e94Cb662C3520282E6f5717214004A7f26888',
    tokenName: 'Compound',
    tokenSymbol: 'COMP',
    tokenLogo: 'https://cryptologos.cc/logos/compound-comp-logo.png',
    network: 'base',
    boostType: 'featured',
    position: 5,
    startDate: '2025-01-03T00:00:00Z',
    endDate: '2025-01-10T00:00:00Z',
    status: 'expired',
    paymentAmount: 50,
    paymentMethod: 'crypto',
    paymentTxHash: '0x1122334455667799',
    createdAt: '2025-01-02T10:00:00Z',
    updatedAt: '2025-01-03T10:00:00Z'
  }
]

export async function getBoosts() {
  return mockBoosts
}

export async function getBoost(id) {
  return mockBoosts.find((boost) => boost.id === id)
}

export async function getActiveBoosts() {
  return mockBoosts.filter((boost) => boost.status === 'active')
}

export async function getExpiringBoosts(daysThreshold = 7) {
  const now = new Date()
  const threshold = new Date()
  threshold.setDate(threshold.getDate() + daysThreshold)

  return mockBoosts.filter((boost) => {
    const endDate = new Date(boost.endDate)
    return boost.status === 'active' && endDate >= now && endDate <= threshold
  })
}

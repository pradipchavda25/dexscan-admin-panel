/**
 * Mock data for Trending Ads
 * @typedef {Object} TrendingAd
 * @property {string} id - Unique ad ID
 * @property {string} tokenAddress - Token contract address
 * @property {string} tokenName - Token name
 * @property {string} tokenSymbol - Token symbol
 * @property {string} tokenLogo - URL to token logo
 * @property {('ethereum'|'base'|'arbitrum')} network - Blockchain network
 * @property {number} adSlot - Ad slot number (1, 2, or 3)
 * @property {string} startDate - ISO date string
 * @property {string} endDate - ISO date string
 * @property {('active'|'expired'|'scheduled')} status - Ad status
 * @property {number} [impressions] - View count (optional)
 * @property {number} [clicks] - Click count (optional)
 * @property {number} paymentAmount - Payment amount in USD
 * @property {('crypto'|'card')} paymentMethod - Payment method
 * @property {string} [adCreativeUrl] - Banner image URL (optional)
 * @property {string} [targetUrl] - Click destination URL (optional)
 * @property {string} createdAt - ISO date string
 * @property {string} updatedAt - ISO date string
 */

export const mockAds = [
  {
    id: 'ad_1',
    tokenAddress: '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984',
    tokenName: 'Uniswap',
    tokenSymbol: 'UNI',
    tokenLogo: 'https://cryptologos.cc/logos/uniswap-uni-logo.png',
    network: 'ethereum',
    adSlot: 1,
    startDate: '2025-01-15T00:00:00Z',
    endDate: '2025-01-22T00:00:00Z',
    status: 'active',
    impressions: 45230,
    clicks: 2145,
    paymentAmount: 1200,
    paymentMethod: 'crypto',
    adCreativeUrl: 'https://example.com/ads/uni-banner.png',
    targetUrl: '/dexscan/ethereum/0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984',
    createdAt: '2025-01-14T10:00:00Z',
    updatedAt: '2025-01-15T10:00:00Z'
  },
  {
    id: 'ad_2',
    tokenAddress: '0x7Fc66500c84A76Ad7e9c93437bFc5Ac33E2DDaE9',
    tokenName: 'Aave',
    tokenSymbol: 'AAVE',
    tokenLogo: 'https://cryptologos.cc/logos/aave-aave-logo.png',
    network: 'ethereum',
    adSlot: 2,
    startDate: '2025-01-16T00:00:00Z',
    endDate: '2025-01-23T00:00:00Z',
    status: 'active',
    impressions: 38920,
    clicks: 1876,
    paymentAmount: 1000,
    paymentMethod: 'crypto',
    adCreativeUrl: 'https://example.com/ads/aave-banner.png',
    targetUrl: '/dexscan/ethereum/0x7Fc66500c84A76Ad7e9c93437bFc5Ac33E2DDaE9',
    createdAt: '2025-01-15T11:00:00Z',
    updatedAt: '2025-01-16T11:00:00Z'
  },
  {
    id: 'ad_3',
    tokenAddress: '0x514910771AF9Ca656af840dff83E8264EcF986CA',
    tokenName: 'Chainlink',
    tokenSymbol: 'LINK',
    tokenLogo: 'https://cryptologos.cc/logos/chainlink-link-logo.png',
    network: 'ethereum',
    adSlot: 3,
    startDate: '2025-01-17T00:00:00Z',
    endDate: '2025-01-24T00:00:00Z',
    status: 'active',
    impressions: 32540,
    clicks: 1543,
    paymentAmount: 900,
    paymentMethod: 'card',
    adCreativeUrl: 'https://example.com/ads/link-banner.png',
    targetUrl: '/dexscan/ethereum/0x514910771AF9Ca656af840dff83E8264EcF986CA',
    createdAt: '2025-01-16T12:00:00Z',
    updatedAt: '2025-01-17T12:00:00Z'
  },
  {
    id: 'ad_4',
    tokenAddress: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
    tokenName: 'Dai Stablecoin',
    tokenSymbol: 'DAI',
    tokenLogo: 'https://cryptologos.cc/logos/multi-collateral-dai-dai-logo.png',
    network: 'base',
    adSlot: 1,
    startDate: '2025-01-18T00:00:00Z',
    endDate: '2025-01-25T00:00:00Z',
    status: 'scheduled',
    impressions: 0,
    clicks: 0,
    paymentAmount: 800,
    paymentMethod: 'crypto',
    adCreativeUrl: 'https://example.com/ads/dai-banner.png',
    targetUrl: '/dexscan/base/0x6B175474E89094C44Da98b954EedeAC495271d0F',
    createdAt: '2025-01-17T13:00:00Z',
    updatedAt: '2025-01-17T13:00:00Z'
  },
  {
    id: 'ad_5',
    tokenAddress: '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599',
    tokenName: 'Wrapped Bitcoin',
    tokenSymbol: 'WBTC',
    tokenLogo: 'https://cryptologos.cc/logos/wrapped-bitcoin-wbtc-logo.png',
    network: 'base',
    adSlot: 2,
    startDate: '2025-01-14T00:00:00Z',
    endDate: '2025-01-21T00:00:00Z',
    status: 'active',
    impressions: 28765,
    clicks: 1324,
    paymentAmount: 750,
    paymentMethod: 'crypto',
    adCreativeUrl: 'https://example.com/ads/wbtc-banner.png',
    targetUrl: '/dexscan/base/0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599',
    createdAt: '2025-01-13T14:00:00Z',
    updatedAt: '2025-01-14T14:00:00Z'
  },
  {
    id: 'ad_6',
    tokenAddress: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
    tokenName: 'Wrapped Ether',
    tokenSymbol: 'WETH',
    tokenLogo: 'https://cryptologos.cc/logos/ethereum-eth-logo.png',
    network: 'base',
    adSlot: 3,
    startDate: '2025-01-13T00:00:00Z',
    endDate: '2025-01-20T00:00:00Z',
    status: 'active',
    impressions: 25340,
    clicks: 1156,
    paymentAmount: 700,
    paymentMethod: 'card',
    adCreativeUrl: 'https://example.com/ads/weth-banner.png',
    targetUrl: '/dexscan/base/0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
    createdAt: '2025-01-12T15:00:00Z',
    updatedAt: '2025-01-13T15:00:00Z'
  },
  {
    id: 'ad_7',
    tokenAddress: '0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE',
    tokenName: 'Shiba Inu',
    tokenSymbol: 'SHIB',
    tokenLogo: 'https://cryptologos.cc/logos/shiba-inu-shib-logo.png',
    network: 'arbitrum',
    adSlot: 1,
    startDate: '2025-01-12T00:00:00Z',
    endDate: '2025-01-19T00:00:00Z',
    status: 'active',
    impressions: 52340,
    clicks: 2876,
    paymentAmount: 650,
    paymentMethod: 'crypto',
    adCreativeUrl: 'https://example.com/ads/shib-banner.png',
    targetUrl: '/dexscan/arbitrum/0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE',
    createdAt: '2025-01-11T16:00:00Z',
    updatedAt: '2025-01-12T16:00:00Z'
  },
  {
    id: 'ad_8',
    tokenAddress: '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F985',
    tokenName: 'Polygon',
    tokenSymbol: 'MATIC',
    tokenLogo: 'https://cryptologos.cc/logos/polygon-matic-logo.png',
    network: 'arbitrum',
    adSlot: 2,
    startDate: '2025-01-10T00:00:00Z',
    endDate: '2025-01-17T00:00:00Z',
    status: 'active',
    impressions: 19865,
    clicks: 987,
    paymentAmount: 600,
    paymentMethod: 'crypto',
    adCreativeUrl: 'https://example.com/ads/matic-banner.png',
    targetUrl: '/dexscan/arbitrum/0x1f9840a85d5aF5bf1D1762F925BDADdC4201F985',
    createdAt: '2025-01-09T17:00:00Z',
    updatedAt: '2025-01-10T17:00:00Z'
  },
  {
    id: 'ad_9',
    tokenAddress: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
    tokenName: 'USD Coin',
    tokenSymbol: 'USDC',
    tokenLogo: 'https://cryptologos.cc/logos/usd-coin-usdc-logo.png',
    network: 'arbitrum',
    adSlot: 3,
    startDate: '2025-01-11T00:00:00Z',
    endDate: '2025-01-18T00:00:00Z',
    status: 'active',
    impressions: 16540,
    clicks: 765,
    paymentAmount: 550,
    paymentMethod: 'card',
    adCreativeUrl: 'https://example.com/ads/usdc-banner.png',
    targetUrl: '/dexscan/arbitrum/0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
    createdAt: '2025-01-10T18:00:00Z',
    updatedAt: '2025-01-11T18:00:00Z'
  },
  {
    id: 'ad_10',
    tokenAddress: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
    tokenName: 'Tether USD',
    tokenSymbol: 'USDT',
    tokenLogo: 'https://cryptologos.cc/logos/tether-usdt-logo.png',
    network: 'ethereum',
    adSlot: 1,
    startDate: '2025-01-05T00:00:00Z',
    endDate: '2025-01-12T00:00:00Z',
    status: 'expired',
    impressions: 42350,
    clicks: 1987,
    paymentAmount: 500,
    paymentMethod: 'crypto',
    adCreativeUrl: 'https://example.com/ads/usdt-banner.png',
    targetUrl: '/dexscan/ethereum/0xdAC17F958D2ee523a2206206994597C13D831ec7',
    createdAt: '2025-01-04T19:00:00Z',
    updatedAt: '2025-01-05T19:00:00Z'
  },
  {
    id: 'ad_11',
    tokenAddress: '0x6982508145454Ce325dDbE47a25d4ec3d2311933',
    tokenName: 'Pepe',
    tokenSymbol: 'PEPE',
    tokenLogo: 'https://cryptologos.cc/logos/pepe-pepe-logo.png',
    network: 'base',
    adSlot: 1,
    startDate: '2025-01-08T00:00:00Z',
    endDate: '2025-01-15T00:00:00Z',
    status: 'active',
    impressions: 38920,
    clicks: 2145,
    paymentAmount: 450,
    paymentMethod: 'crypto',
    adCreativeUrl: 'https://example.com/ads/pepe-banner.png',
    targetUrl: '/dexscan/base/0x6982508145454Ce325dDbE47a25d4ec3d2311933',
    createdAt: '2025-01-07T20:00:00Z',
    updatedAt: '2025-01-08T20:00:00Z'
  },
  {
    id: 'ad_12',
    tokenAddress: '0x0bc529c00C6401aEF6D220BE8C6Ea1667F6Ad93e',
    tokenName: 'yearn.finance',
    tokenSymbol: 'YFI',
    tokenLogo: 'https://cryptologos.cc/logos/yearn-finance-yfi-logo.png',
    network: 'arbitrum',
    adSlot: 1,
    startDate: '2025-01-07T00:00:00Z',
    endDate: '2025-01-14T00:00:00Z',
    status: 'active',
    impressions: 14320,
    clicks: 654,
    paymentAmount: 400,
    paymentMethod: 'card',
    adCreativeUrl: 'https://example.com/ads/yfi-banner.png',
    targetUrl: '/dexscan/arbitrum/0x0bc529c00C6401aEF6D220BE8C6Ea1667F6Ad93e',
    createdAt: '2025-01-06T21:00:00Z',
    updatedAt: '2025-01-07T21:00:00Z'
  },
  {
    id: 'ad_13',
    tokenAddress: '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F986',
    tokenName: 'Maker',
    tokenSymbol: 'MKR',
    tokenLogo: 'https://cryptologos.cc/logos/maker-mkr-logo.png',
    network: 'ethereum',
    adSlot: 2,
    startDate: '2025-01-06T00:00:00Z',
    endDate: '2025-01-13T00:00:00Z',
    status: 'active',
    impressions: 12540,
    clicks: 543,
    paymentAmount: 350,
    paymentMethod: 'crypto',
    adCreativeUrl: 'https://example.com/ads/mkr-banner.png',
    targetUrl: '/dexscan/ethereum/0x1f9840a85d5aF5bf1D1762F925BDADdC4201F986',
    createdAt: '2025-01-05T22:00:00Z',
    updatedAt: '2025-01-06T22:00:00Z'
  },
  {
    id: 'ad_14',
    tokenAddress: '0xBB0E17EF65F82Ab018d8EDd776e8DD940327B28b',
    tokenName: 'Axie Infinity',
    tokenSymbol: 'AXS',
    tokenLogo: 'https://cryptologos.cc/logos/axie-infinity-axs-logo.png',
    network: 'base',
    adSlot: 2,
    startDate: '2025-01-04T00:00:00Z',
    endDate: '2025-01-11T00:00:00Z',
    status: 'expired',
    impressions: 18760,
    clicks: 876,
    paymentAmount: 300,
    paymentMethod: 'crypto',
    adCreativeUrl: 'https://example.com/ads/axs-banner.png',
    targetUrl: '/dexscan/base/0xBB0E17EF65F82Ab018d8EDd776e8DD940327B28b',
    createdAt: '2025-01-03T23:00:00Z',
    updatedAt: '2025-01-04T23:00:00Z'
  },
  {
    id: 'ad_15',
    tokenAddress: '0x4d224452801ACEd8B2F0aebE155379bb5D594381',
    tokenName: 'ApeCoin',
    tokenSymbol: 'APE',
    tokenLogo: 'https://cryptologos.cc/logos/apecoin-ape-ape-logo.png',
    network: 'arbitrum',
    adSlot: 2,
    startDate: '2025-01-19T00:00:00Z',
    endDate: '2025-01-26T00:00:00Z',
    status: 'scheduled',
    impressions: 0,
    clicks: 0,
    paymentAmount: 250,
    paymentMethod: 'card',
    adCreativeUrl: 'https://example.com/ads/ape-banner.png',
    targetUrl: '/dexscan/arbitrum/0x4d224452801ACEd8B2F0aebE155379bb5D594381',
    createdAt: '2025-01-18T08:00:00Z',
    updatedAt: '2025-01-18T08:00:00Z'
  },
  {
    id: 'ad_16',
    tokenAddress: '0x0F5D2fB29fb7d3CFeE444a200298f468908cC942',
    tokenName: 'Decentraland',
    tokenSymbol: 'MANA',
    tokenLogo: 'https://cryptologos.cc/logos/decentraland-mana-logo.png',
    network: 'ethereum',
    adSlot: 3,
    startDate: '2025-01-03T00:00:00Z',
    endDate: '2025-01-10T00:00:00Z',
    status: 'expired',
    impressions: 22430,
    clicks: 1054,
    paymentAmount: 200,
    paymentMethod: 'crypto',
    adCreativeUrl: 'https://example.com/ads/mana-banner.png',
    targetUrl: '/dexscan/ethereum/0x0F5D2fB29fb7d3CFeE444a200298f468908cC942',
    createdAt: '2025-01-02T09:00:00Z',
    updatedAt: '2025-01-03T09:00:00Z'
  },
  {
    id: 'ad_17',
    tokenAddress: '0xc00e94Cb662C3520282E6f5717214004A7f26888',
    tokenName: 'Compound',
    tokenSymbol: 'COMP',
    tokenLogo: 'https://cryptologos.cc/logos/compound-comp-logo.png',
    network: 'base',
    adSlot: 3,
    startDate: '2025-01-09T00:00:00Z',
    endDate: '2025-01-16T00:00:00Z',
    status: 'active',
    impressions: 9876,
    clicks: 432,
    paymentAmount: 150,
    paymentMethod: 'crypto',
    adCreativeUrl: 'https://example.com/ads/comp-banner.png',
    targetUrl: '/dexscan/base/0xc00e94Cb662C3520282E6f5717214004A7f26888',
    createdAt: '2025-01-08T10:00:00Z',
    updatedAt: '2025-01-09T10:00:00Z'
  },
  {
    id: 'ad_18',
    tokenAddress: '0x3506424F91fD33084466F402d5D97f05F8e3b4AF',
    tokenName: 'Chiliz',
    tokenSymbol: 'CHZ',
    tokenLogo: 'https://cryptologos.cc/logos/chiliz-chz-logo.png',
    network: 'arbitrum',
    adSlot: 3,
    startDate: '2025-01-02T00:00:00Z',
    endDate: '2025-01-09T00:00:00Z',
    status: 'expired',
    impressions: 15430,
    clicks: 721,
    paymentAmount: 100,
    paymentMethod: 'card',
    adCreativeUrl: 'https://example.com/ads/chz-banner.png',
    targetUrl: '/dexscan/arbitrum/0x3506424F91fD33084466F402d5D97f05F8e3b4AF',
    createdAt: '2025-01-01T11:00:00Z',
    updatedAt: '2025-01-02T11:00:00Z'
  },
  {
    id: 'ad_19',
    tokenAddress: '0xF629cBd94d3791C9250152BD8dfBDF380E2a3B9c',
    tokenName: 'Enjin Coin',
    tokenSymbol: 'ENJ',
    tokenLogo: 'https://cryptologos.cc/logos/enjin-coin-enj-logo.png',
    network: 'ethereum',
    adSlot: 1,
    startDate: '2025-01-01T00:00:00Z',
    endDate: '2025-01-08T00:00:00Z',
    status: 'expired',
    impressions: 11230,
    clicks: 534,
    paymentAmount: 75,
    paymentMethod: 'crypto',
    adCreativeUrl: 'https://example.com/ads/enj-banner.png',
    targetUrl: '/dexscan/ethereum/0xF629cBd94d3791C9250152BD8dfBDF380E2a3B9c',
    createdAt: '2024-12-31T12:00:00Z',
    updatedAt: '2025-01-01T12:00:00Z'
  }
]

export async function getAds() {
  return mockAds
}

export async function getAd(id) {
  return mockAds.find((ad) => ad.id === id)
}

export async function getActiveAds() {
  return mockAds.filter((ad) => ad.status === 'active')
}

export async function getExpiringAds(daysThreshold = 7) {
  const now = new Date()
  const threshold = new Date()
  threshold.setDate(threshold.getDate() + daysThreshold)

  return mockAds.filter((ad) => {
    const endDate = new Date(ad.endDate)
    return ad.status === 'active' && endDate >= now && endDate <= threshold
  })
}

export const SOURCES = [
  { id: 'fed', market: 'US', publisher: 'Federal Reserve Board', kind: 'central_bank', language: 'en', url: 'https://www.federalreserve.gov/feeds/press_all.xml' },
  { id: 'fed-monetary', market: 'US', publisher: 'Federal Reserve Board', kind: 'monetary_policy', language: 'en', url: 'https://www.federalreserve.gov/feeds/press_monetary.xml' },
  { id: 'sec', market: 'US', publisher: 'U.S. SEC', kind: 'regulator', language: 'en', url: 'https://www.sec.gov/news/pressreleases.rss' },
  { id: 'hkma-en', market: 'HK', publisher: 'Hong Kong Monetary Authority', kind: 'central_bank', language: 'en', url: 'https://api.hkma.gov.hk/public/press-releases?lang=en' },
  { id: 'hkma-zh', market: 'HK', publisher: '香港金融管理局', kind: 'central_bank', language: 'zh', url: 'https://api.hkma.gov.hk/public/press-releases?lang=sc' },
  { id: 'hkex', market: 'HK', publisher: 'Hong Kong Exchanges and Clearing', kind: 'exchange', language: 'en', url: 'https://www.hkex.com.hk/Services/RSS-Feeds/News-Releases?sc_lang=en' },
  { id: 'sfc', market: 'HK', publisher: 'Securities and Futures Commission', kind: 'regulator', language: 'en', url: 'https://www.sfc.hk/en/RSS-Feeds' },
  { id: 'pboc', market: 'CN', publisher: "People's Bank of China", kind: 'central_bank', language: 'zh', url: 'https://www.pbc.gov.cn/' },
  { id: 'csrc', market: 'CN', publisher: 'China Securities Regulatory Commission', kind: 'regulator', language: 'zh', url: 'http://www.csrc.gov.cn/' },
  { id: 'sse', market: 'CN', publisher: 'Shanghai Stock Exchange', kind: 'exchange', language: 'zh', url: 'https://www.sse.com.cn/disclosure/listedinfo/announcement/' },
  { id: 'szse', market: 'CN', publisher: 'Shenzhen Stock Exchange', kind: 'exchange', language: 'zh', url: 'https://www.szse.cn/disclosure/listed/notice/' }
];

export function selectSources({ market, kind } = {}) {
  return SOURCES.filter((s) => (!market || market === 'ALL' || s.market === market) && (!kind || s.kind === kind));
}

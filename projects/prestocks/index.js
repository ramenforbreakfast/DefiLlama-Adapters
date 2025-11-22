const { getTokenSupplies } = require('../helper/solana');

const TOKENS = [
  'PresTj4Yc2bAR197Er7wz4UUKSfqt6FryBEdAriBoQB', // ANDURIL
  'Pren1FvFX6J3E4kXhJuCiAD5aDmGEb7qJRncwA8Lkhw', // ANTHROPIC
  'PreweJYECqtQwBtpxHL171nL2K6umo692gTm7Q3rpgF', // OPENAI
  'PreANxuXjsy2pvisWWMNB6YaJNzr7681wJJr2rHsfTh', // SPACEX
  'PreC1KtJ1sBPPqaeeqL6Qb15GTLCYVvyYEwxhdfTwfx', // XAI
]

async function tvl(api) {
  await getTokenSupplies(TOKENS, { api });
}

module.exports = {
  timetravel: false,
  methodology: "TVL is the total Market Cap of all pre-IPO tokens issued by PreStocks, calculated as Total Supply * Price.",
  solana: {
    tvl,
  },
};

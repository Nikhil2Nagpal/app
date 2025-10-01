export interface Trade {
  token_address: string;
  price_in_sol: number;
  block_time: number;
}

export interface RsiData {
  token_address: string;
  rsi: number;
  timestamp: number;
}

export interface CombinedData extends RsiData {
  price_in_sol: number;
}

export interface TokenData {
  history: CombinedData[];
  latest: CombinedData | null;
}

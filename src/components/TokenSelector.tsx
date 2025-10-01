"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface TokenSelectorProps {
  tokens: string[];
  selectedToken: string;
  onTokenChange: (token: string) => void;
}

export default function TokenSelector({
  tokens,
  selectedToken,
  onTokenChange,
}: TokenSelectorProps) {
  return (
    <Select value={selectedToken} onValueChange={onTokenChange}>
      <SelectTrigger>
        <SelectValue placeholder="Select a token" />
      </SelectTrigger>
      <SelectContent>
        {tokens.map((token) => (
          <SelectItem key={token} value={token}>
            <span className="font-mono text-xs">{`${token.slice(0, 6)}...${token.slice(-4)}`}</span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

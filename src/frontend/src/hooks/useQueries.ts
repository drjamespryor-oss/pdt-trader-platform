import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { PaperTrade, StockData, VirtualPosition } from "../types/trader";
import { useActor } from "./useActor";

export function useGetAllStocks() {
  const { actor, isFetching } = useActor();

  return useQuery<Array<[string, StockData]>, Error>({
    queryKey: ["stocks"],
    queryFn: async (): Promise<Array<[string, StockData]>> => {
      if (!actor) return [] as Array<[string, StockData]>;
      return actor.getAllStocks();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5000, // Refetch every 5 seconds for live updates
  });
}

export function useUpdatePrice() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      symbol,
      newPrice,
    }: { symbol: string; newPrice: number }) => {
      if (!actor) throw new Error("Actor not initialized");
      await actor.updatePriceAsync(symbol, newPrice);
      await actor.processPriceChanges();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["stocks"] });
    },
  });
}

export function usePaperPortfolio() {
  const { actor, isFetching } = useActor();

  return useQuery<[number, Array<[string, VirtualPosition]>]>({
    queryKey: ["paperPortfolio"],
    queryFn: async () => {
      if (!actor) return [0, []];
      return actor.getPaperPortfolio();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5000, // Refetch every 5 seconds for live updates
  });
}

export function usePaperTradeHistory() {
  const { actor, isFetching } = useActor();

  return useQuery<PaperTrade[]>({
    queryKey: ["paperTradeHistory"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPaperTradeHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePlacePaperTrade() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      symbol,
      action,
      quantity,
    }: { symbol: string; action: string; quantity: bigint }) => {
      if (!actor) throw new Error("Actor not initialized");
      const result = await actor.placePaperTrade(symbol, action, quantity);
      if (result !== null) {
        throw new Error(result ?? "Trade failed");
      }
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["paperPortfolio"] });
      queryClient.invalidateQueries({ queryKey: ["paperTradeHistory"] });
    },
  });
}

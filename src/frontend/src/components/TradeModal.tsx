import { Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { usePlacePaperTrade } from "../hooks/useQueries";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

interface TradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  symbol: string;
  companyName: string;
  currentPrice: number;
  action: "buy" | "sell";
  availableCash: number;
  ownedShares: bigint;
}

export default function TradeModal({
  isOpen,
  onClose,
  symbol,
  companyName,
  currentPrice,
  action,
  availableCash,
  ownedShares,
}: TradeModalProps) {
  const [quantity, setQuantity] = useState<string>("");
  const placeTrade = usePlacePaperTrade();

  const quantityNum = Number.parseInt(quantity) || 0;
  const totalValue = currentPrice * quantityNum;
  const isBuy = action === "buy";

  const canExecute = () => {
    if (quantityNum <= 0) return false;
    if (isBuy) {
      return totalValue <= availableCash;
    }
    return BigInt(quantityNum) <= ownedShares;
  };

  const handleConfirm = async () => {
    if (!canExecute()) return;

    try {
      await placeTrade.mutateAsync({
        symbol,
        action,
        quantity: BigInt(quantityNum),
      });
      toast.success(`${isBuy ? "Buy" : "Sell"} order executed successfully!`, {
        description: `${quantityNum} shares of ${symbol} at $${currentPrice.toFixed(2)}`,
      });
      setQuantity("");
      onClose();
    } catch (error) {
      toast.error("Trade failed", {
        description:
          error instanceof Error ? error.message : "Unknown error occurred",
      });
    }
  };

  const handleClose = () => {
    setQuantity("");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px] bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            {isBuy ? "Buy" : "Sell"} {symbol}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {companyName}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Current Price */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border/50">
            <span className="text-sm text-muted-foreground">Current Price</span>
            <span className="text-lg font-bold">
              ${currentPrice.toFixed(2)}
            </span>
          </div>

          {/* Available Cash or Shares */}
          <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border/50">
            <span className="text-sm text-muted-foreground">
              {isBuy ? "Available Cash" : "Owned Shares"}
            </span>
            <span className="text-lg font-semibold">
              {isBuy ? `$${availableCash.toFixed(2)}` : ownedShares.toString()}
            </span>
          </div>

          {/* Quantity Input */}
          <div className="space-y-2">
            <Label htmlFor="quantity" className="text-sm font-medium">
              Quantity
            </Label>
            <Input
              id="quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="Enter number of shares"
              className="bg-background border-border"
            />
          </div>

          {/* Order Preview */}
          {quantityNum > 0 && (
            <div className="p-4 rounded-lg bg-background border border-border space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Shares</span>
                <span className="font-medium">{quantityNum}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Price per share</span>
                <span className="font-medium">${currentPrice.toFixed(2)}</span>
              </div>
              <div className="pt-2 border-t border-border/50">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">
                    Total {isBuy ? "Cost" : "Proceeds"}
                  </span>
                  <span
                    className={`text-lg font-bold ${isBuy ? "text-bear" : "text-bull"}`}
                  >
                    ${totalValue.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Validation Messages */}
          {quantityNum > 0 && !canExecute() && (
            <div className="p-3 rounded-lg bg-bear/10 border border-bear/30">
              <p className="text-sm text-bear font-medium">
                {isBuy
                  ? "Insufficient cash balance"
                  : "Not enough shares to sell"}
              </p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={handleClose}
            disabled={placeTrade.isPending}
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={!canExecute() || placeTrade.isPending}
            className={
              isBuy ? "bg-bull hover:bg-bull/90" : "bg-bear hover:bg-bear/90"
            }
          >
            {placeTrade.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              `Confirm ${isBuy ? "Buy" : "Sell"}`
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

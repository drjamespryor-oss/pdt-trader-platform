import Text "mo:core/Text";
import Int "mo:core/Int";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Float "mo:core/Float";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Map "mo:core/Map";

actor {
  type StockMeta = {
    symbol : Text;
    companyName : Text;
    sector : Text;
    marketCap : Float;
    currentPrice : Float;
  };

  type StockPrice = {
    price : Float;
    timestamp : Int;
  };

  module StockPrice {
    public func compare(stockPrice1 : StockPrice, stockPrice2 : StockPrice) : Order.Order {
      Int.compare(stockPrice1.timestamp, stockPrice2.timestamp);
    };
  };

  type StockData = {
    meta : StockMeta;
    priceHistory : [StockPrice];
  };

  // Store all stocks.
  let stocks = Map.empty<Text, StockData>();

  // Queue for price change requests.
  let priceChangeQueue = List.empty<(Text, Float)>();

  // Paper Trading Types
  type PaperTrade = {
    timestamp : Int;
    symbol : Text;
    action : Text; // "buy" or "sell"
    quantity : Nat;
    price : Float;
    totalValue : Float;
  };

  type VirtualPosition = {
    quantity : Nat;
    avgCost : Float;
    currentValue : Float;
    profitLoss : Float;
  };

  type PaperPortfolio = {
    positions : Map.Map<Text, VirtualPosition>;
    tradeHistory : List.List<PaperTrade>;
  };

  // Store paper trading portfolio.
  var virtualPortfolio : PaperPortfolio = {
    positions = Map.empty<Text, VirtualPosition>();
    tradeHistory = List.empty<PaperTrade>();
  };

  var cashBalance = 100_000.0; // Persistent cash balance

  public shared ({ caller }) func addStock(symbol : Text, companyName : Text, sector : Text, marketCap : Float, initialPrice : Float) : async () {
    switch (stocks.get(symbol)) {
      case (?_) { Runtime.trap("Stock with this symbol already exists") };
      case (null) {
        let stockMeta : StockMeta = {
          symbol;
          companyName;
          sector;
          marketCap;
          currentPrice = initialPrice;
        };
        let initialPricePoint : StockPrice = {
          price = initialPrice;
          timestamp = Time.now();
        };
        let stockData : StockData = {
          meta = stockMeta;
          priceHistory = [initialPricePoint];
        };
        stocks.add(symbol, stockData);
      };
    };
  };

  public shared ({ caller }) func updatePriceAsync(symbol : Text, newPrice : Float) : async () {
    priceChangeQueue.add((symbol, newPrice));
  };

  public shared ({ caller }) func processPriceChanges() : async () {
    for ((symbol, newPrice) in priceChangeQueue.values()) {
      _applyPriceChange(symbol, newPrice);
    };
    priceChangeQueue.clear();
  };

  func _applyPriceChange(symbol : Text, newPrice : Float) : () {
    switch (stocks.get(symbol)) {
      case (null) { Runtime.trap("Stock not found: " # symbol) };
      case (?stockData) {
        let updatedMeta : StockMeta = {
          symbol = stockData.meta.symbol;
          companyName = stockData.meta.companyName;
          sector = stockData.meta.sector;
          marketCap = stockData.meta.marketCap;
          currentPrice = newPrice;
        };
        let newPricePoint : StockPrice = {
          price = newPrice;
          timestamp = Time.now();
        };
        let updatedHistory = [newPricePoint].concat(stockData.priceHistory);
        let updatedData : StockData = {
          meta = updatedMeta;
          priceHistory = updatedHistory;
        };
        stocks.add(symbol, updatedData);
      };
    };
  };

  public query ({ caller }) func getAllStocks() : async [(Text, StockData)] {
    stocks.toArray();
  };

  /// Paper Trading Functions
  public shared ({ caller }) func placePaperTrade(symbol : Text, action : Text, quantity : Nat) : async ?Text {
    switch (stocks.get(symbol)) {
      case (null) { ?("Stock not found") };
      case (?stockData) {
        let currentPrice = stockData.meta.currentPrice;
        let totalValue = currentPrice * quantity.toFloat();

        if (action == "buy") {
          if (cashBalance < totalValue) {
            return ?("Insufficient cash balance");
          };
          let positionMap = virtualPortfolio.positions;
          let existingPosition = switch (positionMap.get(symbol)) {
            case (null) {
              {
                quantity = 0;
                avgCost = 0.0;
                currentValue = 0.0;
                profitLoss = 0.0;
              };
            };
            case (?value) { value };
          };

          let newAvgCost = ((existingPosition.quantity.toFloat() * existingPosition.avgCost) + totalValue) / (existingPosition.quantity + quantity).toFloat();
          let newQuantity = existingPosition.quantity + quantity;

          let newPosition : VirtualPosition = {
            quantity = newQuantity;
            avgCost = newAvgCost;
            currentValue = newQuantity.toFloat() * currentPrice;
            profitLoss = (currentPrice - newAvgCost) * newQuantity.toFloat();
          };

          let newPositions = positionMap.clone();
          newPositions.add(symbol, newPosition);

          let newTrade : PaperTrade = {
            timestamp = Time.now();
            symbol;
            action;
            quantity;
            price = currentPrice;
            totalValue;
          };

          let newHistory = virtualPortfolio.tradeHistory.clone();
          newHistory.add(newTrade);

          cashBalance -= totalValue;
          virtualPortfolio := {
            virtualPortfolio with positions = newPositions;
            tradeHistory = newHistory;
          };
          ?("Buy order executed");
        } else if (action == "sell") {
          let positionMap = virtualPortfolio.positions;
          let existingPosition = switch (positionMap.get(symbol)) {
            case (null) {
              {
                quantity = 0;
                avgCost = 0.0;
                currentValue = 0.0;
                profitLoss = 0.0;
              };
            };
            case (?value) { value };
          };

          if (existingPosition.quantity < quantity) {
            return ?("Not enough shares to sell");
          };

          let newQuantity = if (existingPosition.quantity >= quantity) {
            existingPosition.quantity - quantity
          } else {
            0;
          };

          let newPosition : VirtualPosition = {
            quantity = newQuantity;
            avgCost = existingPosition.avgCost;
            currentValue = newQuantity.toFloat() * currentPrice;
            profitLoss = (currentPrice - existingPosition.avgCost) * newQuantity.toFloat();
          };

          let newPositions = positionMap.clone();
          newPositions.add(symbol, newPosition);

          let newTrade : PaperTrade = {
            timestamp = Time.now();
            symbol;
            action;
            quantity;
            price = currentPrice;
            totalValue;
          };

          let newHistory = virtualPortfolio.tradeHistory.clone();
          newHistory.add(newTrade);

          cashBalance += totalValue;
          virtualPortfolio := {
            virtualPortfolio with positions = newPositions;
            tradeHistory = newHistory;
          };
          ?("Sell order executed");
        } else {
          ?("Invalid action");
        };
      };
    };
  };

  public query ({ caller }) func getPaperPortfolio() : async (Float, [(Text, VirtualPosition)]) {
    let positionsArray = virtualPortfolio.positions.toArray();
    (cashBalance, positionsArray);
  };

  public query ({ caller }) func getPaperTradeHistory() : async [PaperTrade] {
    virtualPortfolio.tradeHistory.toArray();
  };
};

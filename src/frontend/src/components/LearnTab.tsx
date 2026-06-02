import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TRADER_PERSONAS, type TraderPersona } from "@/types/trader";
import {
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  ClipboardList,
  FileText,
  Hand,
  Landmark,
  Megaphone,
  ShieldCheck,
  Users,
  Volume2,
} from "lucide-react";
import { useState } from "react";

function RiskBadge({ level }: { level: TraderPersona["riskLevel"] }) {
  const variantMap = {
    high: "destructive" as const,
    medium: "secondary" as const,
    low: "default" as const,
  };
  const labelMap = {
    high: "High Risk",
    medium: "Medium Risk",
    low: "Low Risk",
  };
  return (
    <Badge variant={variantMap[level]} className="capitalize">
      {labelMap[level]}
    </Badge>
  );
}

function ReferenceHeader() {
  return (
    <div className="text-center space-y-3 mb-8">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bull/10 border border-bull/20 text-bull text-xs font-medium">
        <BookOpen className="w-3.5 h-3.5" />
        Educational Reference
      </div>
      <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">
        Trading Floor Reference
      </h1>
      <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
        A comprehensive guide to open outcry trading, pit structure, and the
        professionals who make markets move.
      </p>
      <p className="text-xs text-muted-foreground/60">
        Prepared by James Pryor, MD — May 26, 2026
      </p>
    </div>
  );
}

function WhatIsTradingFloor() {
  return (
    <section className="reference-section">
      <div className="flex items-center gap-2 mb-4">
        <Landmark className="w-5 h-5 text-bull" />
        <h2 className="text-xl font-semibold text-foreground">
          What is a Trading Floor?
        </h2>
      </div>
      <Card className="bg-card/50 border-border/60">
        <CardContent className="pt-6 space-y-4">
          <p className="text-sm text-muted-foreground leading-relaxed">
            A trading floor refers to a literal floor in a building where
            equity, fixed income, futures, options, commodities, or foreign
            exchange traders buy and sell securities. Traders buy and sell
            securities on behalf of clients, or on behalf of the financial firm
            which employs them. The trading floor of an exchange is commonly
            called{" "}
            <span className="text-foreground font-medium">“the pit”</span>{" "}
            because trading areas for different securities are usually designed
            as roughly circular areas that traders step down into to engage in
            trading.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
              <CircleDot className="w-4 h-4 text-bull mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  Circular Arena
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Pits have a flat center with broad steps ascending
                  concentrically to the edge.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
              <Users className="w-4 h-4 text-bull mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  Two Positions
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Traders stand in the center facing outwards, or on the steps
                  facing inwards.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
              <Building2 className="w-4 h-4 text-bull mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-medium text-foreground">Booths</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Assigned to brokerage firms, situated close to pits with
                  electronic equipment.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

function OpenOutcryMethods() {
  const methods = [
    {
      icon: <Volume2 className="w-6 h-6 text-bull" />,
      title: "Verbal Bids / Offers",
      description:
        "Traders shout buy and sell prices across the pit. The loudest, clearest voice often gets the fill first in volatile sessions.",
    },
    {
      icon: <Hand className="w-6 h-6 text-bull" />,
      title: "Arm Signals",
      description:
        "Waving arms to bring attention to bids and offers. Raised palms indicate selling; inward-facing palms signal buying intent.",
    },
    {
      icon: <Megaphone className="w-6 h-6 text-bull" />,
      title: "Hand Signals",
      description:
        "Standardized gestures communicate quantity and price silently. Essential when noise levels make shouting impossible.",
    },
  ];

  return (
    <section className="reference-section">
      <div className="flex items-center gap-2 mb-4">
        <Users className="w-5 h-5 text-bull" />
        <h2 className="text-xl font-semibold text-foreground">
          Open Outcry Methods
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {methods.map((m) => (
          <Card
            key={m.title}
            className="bg-card/50 border-border/60 card-interactive"
            data-ocid={`learn.method_card.${m.title}`}
          >
            <CardHeader className="pb-2">
              <div className="mb-2">{m.icon}</div>
              <CardTitle className="reference-card-title">{m.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="reference-card-desc">{m.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function TraderTypes() {
  const [openItems, setOpenItems] = useState<string[]>([]);

  return (
    <section className="reference-section">
      <div className="flex items-center gap-2 mb-4">
        <Users className="w-5 h-5 text-bull" />
        <h2 className="text-xl font-semibold text-foreground">Trader Types</h2>
      </div>
      <Accordion
        type="multiple"
        value={openItems}
        onValueChange={setOpenItems}
        className="space-y-3"
      >
        {TRADER_PERSONAS.map((persona, index) => (
          <AccordionItem
            key={persona.id}
            value={persona.id}
            className={`trader-card trader-card-risk-${persona.riskLevel} rounded-lg border border-border/60 data-[state=open]:bg-card/70`}
            data-ocid={`learn.trader_type.${index + 1}`}
          >
            <AccordionTrigger className="px-4 py-3 hover:no-underline">
              <div className="flex items-center justify-between w-full pr-4">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-foreground">
                    {persona.name}
                  </span>
                  <RiskBadge level={persona.riskLevel} />
                </div>
                <ChevronRight
                  className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${openItems.includes(persona.id) ? "rotate-90" : ""}`}
                />
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                    Role
                  </p>
                  <p className="text-foreground leading-relaxed">
                    {persona.description}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                    Strategy
                  </p>
                  <p className="text-foreground leading-relaxed">
                    {persona.strategy}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                      Max Position
                    </p>
                    <p className="text-foreground font-mono">
                      {persona.maxPositionSize.toLocaleString()} units
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                      Hold Time
                    </p>
                    <p className="text-foreground">
                      {persona.preferredHoldTime}
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                    Mechanics
                  </p>
                  <p className="text-foreground leading-relaxed">
                    {persona.mechanics}
                  </p>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

function TradingFloorStructure() {
  return (
    <section className="reference-section">
      <div className="flex items-center gap-2 mb-4">
        <Building2 className="w-5 h-5 text-bull" />
        <h2 className="text-xl font-semibold text-foreground">
          Trading Floor Structure
        </h2>
      </div>
      <Card className="bg-card/50 border-border/60 overflow-hidden">
        <CardContent className="pt-6">
          <div className="relative w-full max-w-lg mx-auto aspect-square">
            {/* Outer ring — Booths */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-muted-foreground/30 flex items-center justify-center">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-card px-2 text-xs text-muted-foreground">
                Outer Ring — Brokerage Booths
              </div>
              {/* Booth dots */}
              {Array.from({ length: 8 }).map((_, i) => {
                const angle = (i * 45 * Math.PI) / 180;
                const x = 50 + 46 * Math.cos(angle);
                const y = 50 + 46 * Math.sin(angle);
                return (
                  <div
                    key={`booth-${String.fromCharCode(97 + i)}`}
                    className="absolute w-3 h-3 rounded-full bg-muted-foreground/40"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                  />
                );
              })}
            </div>

            {/* Inner ring — Step traders */}
            <div className="absolute inset-[18%] rounded-full border-2 border-border/60 flex items-center justify-center bg-muted/20">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-card px-2 text-xs text-muted-foreground">
                Inner Ring — Step Traders
              </div>
              {/* Step trader dots */}
              {Array.from({ length: 6 }).map((_, i) => {
                const angle = (i * 60 * Math.PI) / 180;
                const x = 50 + 38 * Math.cos(angle);
                const y = 50 + 38 * Math.sin(angle);
                return (
                  <div
                    key={`step-${String.fromCharCode(97 + i)}`}
                    className="absolute w-2.5 h-2.5 rounded-full bg-bull/60"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                  />
                );
              })}
            </div>

            {/* Center circle — Pit center traders */}
            <div className="absolute inset-[38%] rounded-full bg-bull/10 border-2 border-bull/40 flex items-center justify-center">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-card px-2 text-xs text-bull whitespace-nowrap">
                Center — Pit Traders
              </div>
              <div className="w-4 h-4 rounded-full bg-bull animate-pulse" />
            </div>

            {/* Information displays */}
            <div className="absolute top-[15%] right-[10%] w-8 h-5 rounded bg-muted-foreground/20 border border-muted-foreground/30" />
            <div className="absolute bottom-[15%] left-[10%] w-8 h-5 rounded bg-muted-foreground/20 border border-muted-foreground/30" />
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                Outer Ring
              </p>
              <p className="text-sm font-medium text-foreground mt-1">Booths</p>
              <p className="text-xs text-muted-foreground">
                Electronic equipment, telephones, order reception
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                Inner Ring
              </p>
              <p className="text-sm font-medium text-foreground mt-1">
                Step Traders
              </p>
              <p className="text-xs text-muted-foreground">
                Face inwards, observe center activity
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                Center
              </p>
              <p className="text-sm font-medium text-foreground mt-1">
                Pit Traders
              </p>
              <p className="text-xs text-muted-foreground">
                Face outwards, first to see display changes
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

function DealFlow() {
  const steps = [
    {
      icon: <Megaphone className="w-5 h-5" />,
      title: "Bidding / Offering",
      description:
        "A trader announces they wish to sell an asset at a particular price. Another trader replies that they will purchase at the announced price.",
    },
    {
      icon: <HandshakeIcon className="w-5 h-5" />,
      title: "Contract Creation",
      description:
        "An informal contract is made. It is critical to the integrity of trading that traders abide by these agreements.",
    },
    {
      icon: <ClipboardList className="w-5 h-5" />,
      title: "Recording the Deal",
      description:
        "Both the buying trader and the selling trader record the trade separately, even when standing 20 to 30 feet apart.",
    },
    {
      icon: <CheckCircle2 className="w-5 h-5" />,
      title: "Confirmation",
      description:
        "After the trade is confirmed by both parties, each trader's clearing member reports their side of the deal to the clearinghouse.",
    },
    {
      icon: <ShieldCheck className="w-5 h-5" />,
      title: "Clearinghouse Matching",
      description:
        "The clearinghouse attempts to match the two deals. If matched, claims are acknowledged. If not, an 'out trade' is declared.",
    },
  ];

  return (
    <section className="reference-section">
      <div className="flex items-center gap-2 mb-4">
        <FileText className="w-5 h-5 text-bull" />
        <h2 className="text-xl font-semibold text-foreground">Deal Flow</h2>
      </div>
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-4 top-4 bottom-4 w-px bg-border/60 hidden md:block" />
        <div className="space-y-4">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="relative flex gap-4 items-start"
              data-ocid={`learn.deal_flow.step.${i + 1}`}
            >
              <div className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-bull/10 border border-bull/30 shrink-0 z-10">
                <span className="text-xs font-bold text-bull">{i + 1}</span>
              </div>
              <Card className="flex-1 bg-card/50 border-border/60 card-interactive">
                <CardContent className="pt-4 pb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="md:hidden flex items-center justify-center w-6 h-6 rounded-full bg-bull/10 border border-bull/30 shrink-0">
                      <span className="text-[10px] font-bold text-bull">
                        {i + 1}
                      </span>
                    </div>
                    <div className="text-bull">{step.icon}</div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed pl-0 md:pl-0">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HandshakeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-label="Handshake"
    >
      <title>Handshake</title>
      <path d="m11 17 2 2a1 1 0 1 0 3-3" />
      <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.27.13a6 6 0 0 0 7.94-1.29 1 1 0 0 0-1.42-1.42 4 4 0 0 1-5.29.86l-.27-.13a3.79 3.79 0 0 0-4.62.77L3.7 11.62a1 1 0 1 0 1.42 1.42l.88-.88a1 1 0 0 1 1.42 0l2.12 2.12a1 1 0 0 0 1.42 0Z" />
    </svg>
  );
}

export function LearnTab() {
  return (
    <div data-ocid="learn.page" className="max-w-4xl mx-auto pb-12 space-y-2">
      <ReferenceHeader />
      <WhatIsTradingFloor />
      <OpenOutcryMethods />
      <TraderTypes />
      <TradingFloorStructure />
      <DealFlow />
    </div>
  );
}

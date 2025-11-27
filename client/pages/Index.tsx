import { useState, useEffect } from "react";
import Header from "@/components/Header";
import { useCryptoData } from "@/hooks/useCryptoData";

import {
  ChefHat,
  Zap,
  Users,
  Award,
  Flame,
  TrendingUp,
  Rocket,
  Lock,
  Zap as Lightning,
  Globe,
} from "lucide-react";


const Index = () => {
  const { price, marketCap, volume24h, liquidity, loading } = useCryptoData();
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText("2a4KeEEec4XkRTDysxWu6UsnuoRCnYPbi9eQbevVpuMp");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // Fallback for older browsers or clipboard API issues
      const textArea = document.createElement("textarea");
      textArea.value = "2a4KeEEec4XkRTDysxWu6UsnuoRCnYPbi9eQbevVpuMp";
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (fallbackErr) {
        console.error("Failed to copy:", fallbackErr);
      }
      document.body.removeChild(textArea);
    }
  };

  const formatPrice = (value: number) => {
    if (value === 0) return "$0.00";

    // For very small numbers, show more decimal places
    if (value < 0.0001) {
      return `$${value.toFixed(8)}`;
    }
    if (value < 0.01) {
      return `$${value.toFixed(6)}`;
    }
    if (value < 1) {
      return `$${value.toFixed(4)}`;
    }
    return `$${value.toFixed(2)}`;
  };

  const formatMarketCap = (value: number) => {
    if (value === 0) return "$0";
    if (value >= 1000000000) {
      return `$${(value / 1000000000).toFixed(2)}B`;
    }
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(2)}M`;
    }
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(2)}K`;
    }
    return `$${value.toFixed(2)}`;
  };

  const formatVolume = (value: number) => {
    if (value === 0) return "$0";
    if (value >= 1000000000) {
      return `$${(value / 1000000000).toFixed(2)}B`;
    }
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(2)}M`;
    }
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(2)}K`;
    }
    return `$${value.toFixed(2)}`;
  };

  const formatLiquidity = (value: number) => {
    if (value === 0) return "$0";
    if (value >= 1000000000) {
      return `$${(value / 1000000000).toFixed(2)}B`;
    }
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(2)}M`;
    }
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(2)}K`;
    }
    return `$${value.toFixed(2)}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-neon-darker via-background to-background overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-20 left-1/3 w-96 h-96 bg-primary rounded-full filter blur-3xl animate-pulse-glow"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-primary rounded-full filter blur-3xl animate-pulse-glow animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/12 w-72 h-72 bg-primary/30 rounded-full filter blur-3xl opacity-20 animate-float"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <Header />

        {/* Hero Section */}
        <section className="pt-32 pb-24 md:pt-48 md:pb-32 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="flex flex-col justify-center">
                <div className="mb-8">
                  <div className="inline-block mb-6">
                    <span className="text-xs font-black uppercase tracking-widest text-primary bg-primary/10 px-4 py-2 rounded-full border border-primary/30">
                      🚀 The Future of Memeconomics
                    </span>
                  </div>
                  <h1 className="text-6xl md:text-7xl font-black mb-6 leading-tight text-white">
                    Let Him
                    <br />
                    <span className="text-primary animate-glow">Cook!</span>
                  </h1>
                  <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
                    DOGEMEAT is a bold memecoin with an inspiring backstory,
                    vibrant utility, and community-focused values. Join the
                    revolution where humor meets purpose.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <a href="https://jup.ag/swap/SOL-2a4KeEEec4XkRTDysxWu6UsnuoRCnYPbi9eQbevVpuMp" target="_blank" rel="noopener noreferrer">
                    <button className="px-8 py-4 rounded-lg bg-primary text-primary-foreground font-black text-lg hover:shadow-2xl hover:shadow-primary/60 hover:scale-105 transition-all duration-300 active:scale-95">
                      Buy DGM Now
                    </button>
                  </a>

                 <a href="/Whitepaper.pdf" download="DogeMeat Whitepaper.pdf">
                    <button className="px-8 py-4 rounded-lg border-2 border-primary text-primary font-black text-lg hover:bg-primary/10 transition-all duration-300 active:scale-95">
                      View Whitepaper
                    </button>
                </a>
                </div>

                <div className="flex items-center gap-6 text-sm mb-8">
                  <div>
                    <p className="text-muted-foreground">Market Cap</p>
                    <p className="text-2xl font-black text-primary">
                      {loading ? "..." : formatMarketCap(marketCap * 1000000)}
                    </p>
                  </div>
                  <div className="w-px h-12 bg-primary/20"></div>
                  <div>
                    <p className="text-muted-foreground">Liquidity</p>
                    <p className="text-2xl font-black text-primary">
                      {loading ? "..." : formatLiquidity(liquidity * 1000000)}
                    </p>
                  </div>
                  <div className="w-px h-12 bg-primary/20"></div>
                  <div>
                    <p className="text-muted-foreground">Trading Volume</p>
                    <p className="text-2xl font-black text-primary">
                      {loading ? "..." : formatVolume(volume24h * 1000000)}
                    </p>
                  </div>
                </div>

                {/* Contract Address */}
                <div className="glow-box p-4 md:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex-1 w-full">
                    <p className="text-xs text-muted-foreground font-semibold mb-2 uppercase tracking-widest">
                      Contract Address
                    </p>
                    <code className="text-xs md:text-sm text-muted-foreground break-all font-mono">
                      2a4KeEEec4XkRTDysxWu6UsnuoRCnYPbi9eQbevVpuMp
                    </code>
                  </div>
                  <button
                    onClick={handleCopyAddress}
                    className={`px-4 py-2 rounded-lg font-bold text-xs whitespace-nowrap transition-all duration-300 ${
                      copied
                        ? "bg-green-500/20 text-green-400 border border-green-500/40"
                        : "bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/50 hover:scale-105"
                    }`}
                  >
                    {copied ? "✓ Copied!" : "Copy"}
                  </button>
                </div>
              </div>

              {/* Right Visual */}
              <div className="relative h-96 md:h-full flex items-center justify-center">
                <div className="absolute inset-0 rounded-3xl border border-primary/30 shadow-2xl shadow-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative w-72 h-72 rounded-3xl overflow-hidden border-4 border-primary shadow-2xl shadow-primary/50">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-transparent pointer-events-none"></div>
                  <img
                    src="https://cdn.builder.io/api/v1/image/assets%2F524e18abfc35411cb653bfde90ff0393%2Fd9969fe7a8cc449ebfd0f20dd4a61fd0?format=webp&width=800"
                    alt="DOGEMEAT"
                    className="w-full h-full object-cover animate-float"
                  />
                </div>

                {/* Floating badges */}
                <div className="absolute top-10 right-10 bg-card/60 backdrop-blur-sm border border-primary/40 rounded-lg p-4 shadow-lg">
                  <p className="text-xs text-muted-foreground font-semibold">
                    Latest Price
                  </p>
                  <p className="text-2xl font-black text-primary">
                    {loading ? "..." : formatPrice(price)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section id="story" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 border-t border-primary/20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
                The Story of <span className="text-primary">DOGEMEAT</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                From ridicule to revolution—a tale of resilience and community
                power
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="group">
                <div className="glow-box p-0 overflow-hidden h-full hover:border-primary/50 transition-colors duration-300 flex flex-col">
                  <div className="relative h-64 md:h-80 overflow-hidden bg-gradient-to-br from-primary/20 to-transparent">
                    <img
                      src="https://cdn.builder.io/api/v1/image/assets%2F524e18abfc35411cb653bfde90ff0393%2F383df95976764c9eb59bf85ad4852cfe?format=webp&width=800"
                      alt="Chef DOGEMEAT cooking"
                      className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8 md:p-10 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="heading-tertiary text-primary mb-4">
                        The Comeback
                      </h3>
                      <p className="text-lg text-muted-foreground leading-relaxed">
                        Once ostracized by the community due to relentless propaganda
                        from legacy media, DOGE—the master chef—has returned to the
                        kitchen with unmatched skills. He's cooking up dishes to
                        restore the community's reputation and serve accountability
                        to those who hindered its growth.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="group">
                <div className="glow-box p-0 overflow-hidden h-full hover:border-primary/50 transition-colors duration-300 flex flex-col">
                  <div className="relative h-64 md:h-80 overflow-hidden bg-gradient-to-br from-primary/20 to-transparent">
                    <img
                      src="https://cdn.builder.io/api/v1/image/assets%2F524e18abfc35411cb653bfde90ff0393%2Ffc8713681bc64eadad0f2944340265be?format=webp&width=800"
                      alt="DOGEMEAT in kitchen"
                      className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8 md:p-10 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="heading-tertiary text-primary mb-4">
                        A Movement Born
                      </h3>
                      <p className="text-lg text-muted-foreground leading-relaxed">
                        DOGEMEAT represents a powerful comeback story: a fun-filled
                        yet meaningful response to adversity. It's a reminder that no
                        challenge is too great when a community rallies together. Through
                        laughter, innovation, and shared purpose, we're building a
                        better digital future for everyone.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What is DOGEMEAT */}
        <section id="what" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-card/20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
                What is <span className="text-primary">DOGEMEAT</span>?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A memecoin with real purpose, community-driven growth, and
                infinite possibilities
              </p>
            </div>

            <div className="glow-box p-8 md:p-12 mb-12">
              <p className="text-xl text-muted-foreground leading-relaxed mb-12">
                DOGEMEAT (DGM) is a lighthearted and fun-filled memecoin
                designed to unite online traders, crypto enthusiasts, and
                gamers. Beyond humor, DOGEMEAT delivers real utility and
                community empowerment.
              </p>

              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    icon: "🎮",
                    title: "Playful Nature",
                    description:
                      "Thrives on humor and community spirit with engaging, fun-filled experiences for all.",
                  },
                  {
                    icon: "⚡",
                    title: "Utility Focused",
                    description:
                      "Perfect for trading, tipping, and in-game rewards with real-world use cases.",
                  },
                  {
                    icon: "👥",
                    title: "Community Driven",
                    description:
                      "Built to foster digital connections and collaborative engagement worldwide.",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/30 rounded-2xl p-8 hover:border-primary/60 transition-all duration-300 group cursor-pointer"
                  >
                    <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <h3 className="heading-tertiary text-primary mb-3">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Tokenomics */}
        <section
          id="tokenomics"
          className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 border-t border-primary/20"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
                <span className="text-primary">Tokenomics</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Fair distribution, transparency, and long-term value creation
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="heading-tertiary text-primary mb-8">
                  Token Distribution
                </h3>
                <div className="space-y-4">
                  {[
                    { label: "Liquidity Pool", value: "80%", color: "from-primary" },
                    {
                      label: "Development & Marketing",
                      value: "5%",
                      color: "from-orange-500",
                    },
                    {
                      label: "Reserve Fund",
                      value: "10%",
                      color: "from-blue-500",
                    },
                    { label: "Whitelisting", value: "5%", color: "from-purple-500" },
                  ].map((item, idx) => (
                    <div key={idx} className="group">
                      <div className="glow-box p-4 hover:border-primary/50 transition-colors duration-300">
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-muted-foreground font-semibold">
                            {item.label}
                          </span>
                          <span className="text-2xl font-black text-primary">
                            {item.value}
                          </span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${item.color} to-primary transition-all duration-500 group-hover:shadow-lg group-hover:shadow-primary/50`}
                            style={{ width: item.value }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="heading-tertiary text-primary mb-8">
                  Supply Details
                </h3>
                <div className="space-y-6">
                  <div className="glow-box p-8 hover:scale-105 transition-transform duration-300">
                    <p className="text-muted-foreground text-sm mb-2 uppercase tracking-widest">
                      Total Supply
                    </p>
                    <p className="text-5xl font-black text-primary mb-2">
                      1B
                    </p>
                    <p className="text-muted-foreground">DGM Tokens</p>
                  </div>

                  <div className="glow-box p-8 hover:scale-105 transition-transform duration-300">
                    <p className="text-muted-foreground text-sm mb-2 uppercase tracking-widest">
                      Deflationary Mechanism
                    </p>
                    <p className="text-xl font-black text-primary mb-2">
                      Future Burn Events
                    </p>
                    <p className="text-muted-foreground text-sm">
                      Reduce supply and enhance value through community-driven
                      burns
                    </p>
                  </div>

                  <div className="glow-box p-8 hover:scale-105 transition-transform duration-300">
                    <p className="text-muted-foreground text-sm mb-2 uppercase tracking-widest">
                      Launch Status
                    </p>
                    <p className="text-xl font-black text-primary mb-2">
                      Live Trading
                    </p>
                    <p className="text-muted-foreground text-sm">
                      Available on major DEX & CEX platforms
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section
          id="utilities"
          className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-card/20"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
                Real <span className="text-primary">Utility</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                From trading to gaming—multiple ways to earn and engage
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: <TrendingUp className="w-8 h-8" />,
                  title: "Trading",
                  description:
                    "Highly tradable asset designed for both memecoin enthusiasts and serious traders seeking exposure.",
                },
                {
                  icon: <Lightning className="w-8 h-8" />,
                  title: "Tipping",
                  description:
                    "Perfect for content creators, streamers, and communities enabling fast, frictionless rewards.",
                },
                {
                  icon: (
                    <Rocket className="w-8 h-8" />
                  ),
                  title: "In-Game Rewards",
                  description:
                    "Gamers earn, trade, or spend DOGEMEAT within partner gaming ecosystems and play-to-earn platforms.",
                },
                {
                  icon: <Award className="w-8 h-8" />,
                  title: "Community Incentives",
                  description:
                    "Distributed as rewards for participation, engagement, loyalty, and community contributions.",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="group glow-box p-8 hover:border-primary/50 hover:translate-y-[-10px] transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors">
                    <span className="text-primary">{item.icon}</span>
                  </div>
                  <h3 className="heading-tertiary text-primary mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Roadmap */}
        <section
          id="roadmap"
          className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 border-t border-primary/20"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
                Our <span className="text-primary">Roadmap</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Strategic milestones on the path to global adoption
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  phase: "Phase 1",
                  title: "Launch & Community Building",
                  status: "🔄 In Progress",
                  items: [
                    "Token Launch",
                    "Social Media Presence (100K+ followers)",
                    "Community Airdrops & Giveaways",
                  ],
                },
                {
                  phase: "Phase 2",
                  title: "Utility Development",
                  status: "🔄 In Progress",
                  items: [
                    "Tipping Mechanism Integration",
                    "Gaming Platform Collaborations",
                    "Creator & Streamer Partnerships",
                  ],
                },
                {
                  phase: "Phase 3",
                  title: "Ecosystem Expansion",
                  status: "⏳ Q3 2024",
                  items: [
                    "In-Game Rewards System Launch",
                    "CEX & DEX Listings",
                    "Community-Governed DAO",
                  ],
                },
                {
                  phase: "Phase 4",
                  title: "Global Domination",
                  status: "🚀 Q4 2024+",
                  items: [
                    "Strategic Burn Events",
                    "DOGEMEAT Merchandise Line",
                    "International Marketing Campaign",
                  ],
                },
              ].map((phase, idx) => (
                <div
                  key={idx}
                  className="group glow-box p-8 md:p-10 hover:border-primary/50 hover:translate-x-[10px] transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                    <div>
                      <div className="flex items-center gap-4 mb-4">
                        <h3 className="text-primary font-black text-lg">
                          {phase.phase}
                        </h3>
                        <span className="text-xs font-bold bg-primary/20 text-primary px-3 py-1 rounded-full">
                          {phase.status}
                        </span>
                      </div>
                      <h4 className="heading-tertiary text-white mb-4">
                        {phase.title}
                      </h4>
                      <ul className="space-y-3">
                        {phase.items.map((item, itemIdx) => (
                          <li
                            key={itemIdx}
                            className="flex items-center gap-3 text-muted-foreground"
                          >
                            <span className="w-2 h-2 bg-primary rounded-full"></span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Community */}
        <section
          id="community"
          className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-card/20"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
                Join Our <span className="text-primary">Community</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Connect with holders and traders building the future
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {[
                {
                  icon: <Users className="w-10 h-10" />,
                  title: "Inclusivity",
                  description:
                    "A welcoming space for gamers, traders, and meme enthusiasts from all backgrounds.",
                },
                {
                  icon: <Zap className="w-10 h-10" />,
                  title: "Engagement",
                  description:
                    "Regular community events, competitions, and voting on major project decisions.",
                },
                {
                  icon: <Award className="w-10 h-10" />,
                  title: "Transparency",
                  description:
                    "Open communication channels and real-time updates on all project developments.",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="group glow-box p-8 hover:border-primary/50 transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors">
                    <span className="text-primary">{item.icon}</span>
                  </div>
                  <h3 className="heading-tertiary text-primary mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="glow-box p-8 md:p-12 text-center">
              <h3 className="heading-tertiary text-white mb-4">
                Connect with DOGEMEAT
              </h3>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Follow our official channels for updates, memes, and community
                announcements
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button className="px-6 py-3 bg-card border border-primary/40 rounded-lg text-muted-foreground hover:text-primary hover:border-primary/80 transition-all duration-300 font-semibold">
                  Discord
                </button>
                <a href="https://x.com/dogemeatsol?t=P6SG8d0gYIbSZGB5I8YmyQ&s=09" target="_blank" rel="noopener noreferrer">
                  <button className="px-6 py-3 bg-card border border-primary/40 rounded-lg text-muted-foreground hover:text-primary hover:border-primary/80 transition-all duration-300 font-semibold">
                    Twitter
                  </button>
                </a>
                <a href="https://t.me/+ZYtd1vsUHLo0N2I0" target="_blank" rel="noopener noreferrer">
                  <button className="px-6 py-3 bg-card border border-primary/40 rounded-lg text-muted-foreground hover:text-primary hover:border-primary/80 transition-all duration-300 font-semibold">
                    Telegram
                  </button>
                </a>
                <button className="px-6 py-3 bg-card border border-primary/40 rounded-lg text-muted-foreground hover:text-primary hover:border-primary/80 transition-all duration-300 font-semibold">
                  TikTok
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 border-t border-primary/20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              Ready to <span className="text-primary">Cook?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Don't miss out on the memecoin revolution. Join holders and
              become part of a community changing the crypto landscape.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
              <a href="https://jup.ag/swap/SOL-2a4KeEEec4XkRTDysxWu6UsnuoRCnYPbi9eQbevVpuMp" target="_blank" rel="noopener noreferrer">
                <button className="px-8 py-4 bg-primary text-primary-foreground font-black text-lg rounded-lg hover:shadow-2xl hover:shadow-primary/60 hover:scale-105 transition-all duration-300">
                  Buy DGM on Jupiter
                </button>
              </a>
              <a href="/Whitepaper.pdf" download="DogeMeat Whitepaper.pdf">
                <button className="px-8 py-4 border-2 border-primary text-primary font-black text-lg rounded-lg hover:bg-primary/10 transition-all duration-300">
                  Read Whitepaper
                </button>
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border/50 py-16 px-4 md:px-6 lg:px-8 bg-gradient-to-b from-background to-primary/5">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="group">
              <p className="font-bold text-lg mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">DOGEMEAT</p>
              <p className="text-sm text-foreground/60 group-hover:text-foreground/80 transition-colors">
                A movement uniting traders, gamers, and crypto enthusiasts.
              </p>
            </div>
            <div>
              <p className="font-bold text-sm mb-4 text-primary">QUICK LINKS</p>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#story" className="hover:text-primary hover:translate-x-1 transition-all inline-block">Story</a></li>
                <li><a href="#tokenomics" className="hover:text-primary hover:translate-x-1 transition-all inline-block">Tokenomics</a></li>
                <li><a href="#utilities" className="hover:text-primary hover:translate-x-1 transition-all inline-block">Utilities</a></li>
              </ul>
            </div>
            <div>
              <p className="font-bold text-sm mb-4 text-accent">COMMUNITY</p>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#community" className="hover:text-accent hover:translate-x-1 transition-all inline-block">Join Community</a></li>
                <li><a href="#roadmap" className="hover:text-accent hover:translate-x-1 transition-all inline-block">Roadmap</a></li>
                <li><a href="https://t.me/+ZYtd1vsUHLo0N2I0" className="hover:text-accent hover:translate-x-1 transition-all inline-block">Telegram</a></li>
                <li><a href="https://x.com/dogemeatsol?t=P6SG8d0gYIbSZGB5I8YmyQ&s=09" className="hover:text-accent hover:translate-x-1 transition-all inline-block">Twitter</a></li>
              </ul>
            </div>
            <div>
              <p className="font-bold text-sm mb-4 text-primary">LEGAL</p>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#" className="hover:text-primary hover:translate-x-1 transition-all inline-block">Disclaimer</a></li>
                <li><a href="#" className="hover:text-primary hover:translate-x-1 transition-all inline-block">Terms of Use</a></li>
                <li><a href="#" className="hover:text-primary hover:translate-x-1 transition-all inline-block">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/30 pt-8 text-center text-sm text-foreground/60">
            <p className="hover:text-primary transition-colors">© 2025 DOGEMEAT. All rights reserved. Let him cook! 🍳</p>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
};

export default Index;

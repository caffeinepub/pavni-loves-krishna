import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useAddMessage, useGetAllMessages } from "./hooks/useQueries";

const HEARTS = [
  { id: "h1", left: "4%", size: 24, dur: 8, delay: 0, sway: 4 },
  { id: "h2", left: "14%", size: 16, dur: 10, delay: 1.5, sway: 5 },
  { id: "h3", left: "23%", size: 32, dur: 7, delay: 0.8, sway: 3.5 },
  { id: "h4", left: "36%", size: 20, dur: 12, delay: 2.5, sway: 6 },
  { id: "h5", left: "50%", size: 28, dur: 9, delay: 0.3, sway: 4.5 },
  { id: "h6", left: "61%", size: 14, dur: 11, delay: 1.8, sway: 5.5 },
  { id: "h7", left: "72%", size: 36, dur: 7.5, delay: 0.6, sway: 4 },
  { id: "h8", left: "81%", size: 18, dur: 9.5, delay: 3, sway: 6 },
  { id: "h9", left: "90%", size: 22, dur: 6.5, delay: 1.2, sway: 3.8 },
  { id: "h10", left: "44%", size: 12, dur: 13, delay: 4, sway: 7 },
];

const TIMELINE = [
  {
    id: "met",
    ocid: "timeline.item.1",
    date: "The Beginning",
    title: "The Day We Met",
    text: "Two souls found each other and the universe quietly shifted. That very first hello — bashful, warm, a little electric — changed everything. Something inside me knew, right then, that you were different.",
    side: "left" as const,
  },
  {
    id: "first-date",
    ocid: "timeline.item.2",
    date: "Our First Date",
    title: "Butterflies & Laughter",
    text: "Walking beside you, laughing at absolutely nothing, watching your eyes light up when you talk about things you love — I never wanted that evening to end. Every minute felt like a gift I hadn’t expected.",
    side: "right" as const,
  },
  {
    id: "knew",
    ocid: "timeline.item.3",
    date: "The Moment I Knew",
    title: "When I Knew",
    text: "It was a quiet, ordinary moment — nothing dramatic. But I looked at you and felt it with certainty: this is the person. You are the person. My heart has never been so sure of anything in its life.",
    side: "left" as const,
  },
  {
    id: "memories",
    ocid: "timeline.item.4",
    date: "Making Memories",
    title: "Adventures Together",
    text: "From our little city adventures to late-night conversations that turned into early mornings — every memory with you is my favourite. I collect them all, hold them close, treasure every single one.",
    side: "right" as const,
  },
  {
    id: "always",
    ocid: "timeline.item.5",
    date: "Today & Always",
    title: "Our Beautiful Future",
    text: "I don’t know what tomorrow holds, but I know I want it with you. Every ordinary Tuesday, every adventure, every quiet evening — all of it, always, with you. You are my home, Krishna.",
    side: "left" as const,
  },
];

const PHOTO_CARDS = [
  {
    id: "golden",
    ocid: "photos.item.1",
    bg: "linear-gradient(145deg, oklch(0.84 0.08 18), oklch(0.75 0.09 12))",
    emoji: "🌅",
    label: "Golden Hours",
    isLink: false,
  },
  {
    id: "adventures",
    ocid: "photos.item.2",
    bg: "linear-gradient(145deg, oklch(0.88 0.05 72), oklch(0.80 0.07 55))",
    emoji: "🌿",
    label: "Our Adventures",
    isLink: false,
  },
  {
    id: "messages-hint",
    ocid: "photos.item.3",
    bg: "linear-gradient(145deg, oklch(0.78 0.08 12), oklch(0.68 0.10 10))",
    emoji: "💌",
    label: "Leave a Message",
    isLink: true,
  },
];

const MAROON = "oklch(0.30 0.12 15)";
const CREAM = "oklch(0.95 0.018 82)";

function FloatingHearts() {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {HEARTS.map((h) => (
        <div
          key={h.id}
          className="heart-float"
          style={{
            left: h.left,
            bottom: "-60px",
            fontSize: `${h.size}px`,
            animationDuration: `${h.dur}s, ${h.sway}s`,
            animationDelay: `${h.delay}s, ${h.delay * 0.4}s`,
          }}
        >
          ♥
        </div>
      ))}
    </div>
  );
}

function NavLink({
  href,
  children,
}: { href: string; children: React.ReactNode }) {
  function handleEnter(e: React.MouseEvent<HTMLAnchorElement>) {
    e.currentTarget.style.color = MAROON;
  }
  function handleLeave(e: React.MouseEvent<HTMLAnchorElement>) {
    e.currentTarget.style.color = "oklch(0.22 0.04 25 / 0.75)";
  }
  return (
    <a
      href={href}
      data-ocid="nav.link"
      className="text-sm font-body transition-colors duration-200"
      style={{ color: "oklch(0.22 0.04 25 / 0.75)" }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {children}
    </a>
  );
}

function SectionTitle({
  children,
  subtitle,
}: { children: React.ReactNode; subtitle?: string }) {
  return (
    <div className="text-center mb-14">
      <h2
        className="font-serif font-bold mb-3"
        style={{ fontSize: "clamp(1.9rem, 4vw, 2.6rem)", color: MAROON }}
      >
        {children}
      </h2>
      {subtitle && (
        <p
          className="font-body italic"
          style={{ color: "oklch(0.50 0.05 30)" }}
        >
          {subtitle}
        </p>
      )}
      <div className="flex items-center justify-center gap-3 mt-4">
        <div
          className="h-px w-16"
          style={{ background: "oklch(0.30 0.12 15 / 0.25)" }}
        />
        <span style={{ color: "oklch(0.73 0.10 8)" }}>♥</span>
        <div
          className="h-px w-16"
          style={{ background: "oklch(0.30 0.12 15 / 0.25)" }}
        />
      </div>
    </div>
  );
}

function MessagesSection() {
  const [author, setAuthor] = useState("");
  const [message, setMessage] = useState("");
  const { data: messages, isLoading } = useGetAllMessages();
  const addMessage = useAddMessage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !message.trim()) return;
    try {
      await addMessage.mutateAsync({
        author: author.trim(),
        message: message.trim(),
      });
      setAuthor("");
      setMessage("");
      toast.success("Your message was sent to Krishna! 💕");
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const formatDate = (ts: bigint) => {
    const ms = Number(ts / 1_000_000n);
    return new Date(ms).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <section
      id="messages"
      data-ocid="messages.section"
      className="py-20 md:py-28"
      style={{ background: "oklch(0.92 0.025 75)" }}
    >
      <div className="max-w-4xl mx-auto px-6">
        <SectionTitle subtitle="Leave a little note for Krishna 💌">
          Messages for Krishna
        </SectionTitle>

        <div
          className="parchment-card rounded-3xl p-8 md:p-10 mb-12 relative overflow-hidden"
          data-ocid="messages.panel"
        >
          <div className="corner-ornament tl" />
          <div className="corner-ornament tr" />
          <div className="corner-ornament bl" />
          <div className="corner-ornament br" />
          <form onSubmit={handleSubmit} className="relative z-10 space-y-5">
            <div>
              <label
                htmlFor="msg-author"
                className="block font-serif text-sm font-semibold mb-1.5"
                style={{ color: MAROON }}
              >
                Your Name
              </label>
              <Input
                id="msg-author"
                data-ocid="messages.input"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. Pavni"
                className="font-body"
                style={{
                  background: "oklch(0.97 0.01 80)",
                  borderColor: "oklch(0.80 0.05 60)",
                }}
              />
            </div>
            <div>
              <label
                htmlFor="msg-body"
                className="block font-serif text-sm font-semibold mb-1.5"
                style={{ color: MAROON }}
              >
                Your Message
              </label>
              <Textarea
                id="msg-body"
                data-ocid="messages.textarea"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write something beautiful for Krishna…"
                rows={4}
                className="font-body resize-none"
                style={{
                  background: "oklch(0.97 0.01 80)",
                  borderColor: "oklch(0.80 0.05 60)",
                }}
              />
            </div>
            <div className="flex justify-end">
              <Button
                type="submit"
                data-ocid="messages.submit_button"
                disabled={
                  addMessage.isPending || !author.trim() || !message.trim()
                }
                className="font-serif px-8 py-2.5 rounded-full transition-all duration-300 hover:scale-105"
                style={{ background: MAROON, color: "oklch(0.97 0.005 80)" }}
              >
                {addMessage.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending…
                  </>
                ) : (
                  "Send Message ♥"
                )}
              </Button>
            </div>
          </form>
        </div>

        {isLoading ? (
          <div
            data-ocid="messages.loading_state"
            className="text-center py-10 font-body italic"
            style={{ color: "oklch(0.50 0.05 30)" }}
          >
            <Loader2
              className="h-6 w-6 animate-spin mx-auto mb-2"
              style={{ color: MAROON }}
            />
            Loading messages…
          </div>
        ) : messages && messages.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {messages.map((m, i) => (
              <div
                key={String(m.timestamp)}
                data-ocid={`messages.item.${i + 1}`}
                className="love-card rounded-2xl p-6"
              >
                <p
                  className="font-body text-sm leading-relaxed mb-4"
                  style={{ color: "oklch(0.28 0.04 30)", lineHeight: "1.8" }}
                >
                  “{m.message}”
                </p>
                <div className="flex items-center justify-between">
                  <span
                    className="font-serif italic text-sm font-semibold"
                    style={{ color: MAROON }}
                  >
                    — {m.author}
                  </span>
                  <span
                    className="font-body text-xs"
                    style={{ color: "oklch(0.60 0.04 40)" }}
                  >
                    {formatDate(m.timestamp)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div
            data-ocid="messages.empty_state"
            className="text-center py-10 font-body italic"
            style={{ color: "oklch(0.55 0.05 35)" }}
          >
            Be the first to leave a message for Krishna ♥
          </div>
        )}
      </div>
    </section>
  );
}

const FOOTER_NAV = [
  { label: "Our Story", href: "#story" },
  { label: "Timeline", href: "#timeline" },
  { label: "Letter", href: "#letter" },
  { label: "Messages", href: "#messages" },
];

export default function App() {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.title = "A Surprise for Krishna 💕 | From Pavni";
    const meta = document.createElement("meta");
    meta.name = "description";
    meta.content =
      "A heartfelt surprise website crafted with love by Pavni for her boyfriend Krishna.";
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  return (
    <div className="min-h-screen font-body" style={{ background: CREAM }}>
      <Toaster />

      {/* HEADER */}
      <header
        ref={headerRef}
        data-ocid="header.section"
        className="sticky top-0 z-50 w-full"
        style={{
          background: "oklch(0.72 0.07 15)",
          boxShadow: "0 2px 20px oklch(0.30 0.12 15 / 0.20)",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-baseline gap-3">
            <span
              className="font-serif font-bold text-2xl tracking-tight"
              style={{ color: MAROON }}
            >
              P♥K
            </span>
            <span
              className="font-body italic text-xs hidden sm:block"
              style={{ color: "oklch(0.22 0.04 25 / 0.80)" }}
            >
              For My Krishna
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-7">
            <NavLink href="#story">Our Story</NavLink>
            <NavLink href="#timeline">The Timeline</NavLink>
            <NavLink href="#letter">Love Letter</NavLink>
            <NavLink href="#photos">Photos</NavLink>
            <NavLink href="#messages">Messages</NavLink>
          </nav>
          <a
            href="#letter"
            data-ocid="header.primary_button"
            className="font-serif text-xs px-4 py-1.5 rounded-full transition-all duration-300 hover:scale-105"
            style={{
              background: MAROON,
              color: CREAM,
              boxShadow: "0 2px 12px oklch(0.30 0.12 15 / 0.30)",
            }}
          >
            Read Letter 💕
          </a>
        </div>
      </header>

      {/* HERO */}
      <section
        id="story"
        data-ocid="hero.section"
        className="relative overflow-hidden"
        style={{
          minHeight: "88vh",
          display: "flex",
          alignItems: "center",
          background:
            "linear-gradient(160deg, oklch(0.82 0.09 12) 0%, oklch(0.78 0.08 15) 40%, oklch(0.85 0.06 25) 100%)",
        }}
      >
        <div
          className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
          style={{
            background: `linear-gradient(to top, ${CREAM}, transparent)`,
          }}
          aria-hidden="true"
        />
        <FloatingHearts />
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-28 text-center w-full">
          <p
            className="font-body italic text-base mb-5 animate-fade-in-up"
            style={{ color: "oklch(0.22 0.04 25 / 0.70)" }}
          >
            My Dearest Krishna,
          </p>
          <h1
            className="font-serif font-bold leading-tight mb-6 animate-fade-in-up-d1"
            style={{
              fontSize: "clamp(2.6rem, 7vw, 5rem)",
              color: "oklch(0.22 0.04 25)",
              letterSpacing: "-0.02em",
            }}
          >
            You Are My <em style={{ color: MAROON }}>Everything</em>
            <span> 💕</span>
          </h1>
          <p
            className="font-body text-lg mb-10 animate-fade-in-up-d2 max-w-lg mx-auto"
            style={{ color: "oklch(0.28 0.04 25)", lineHeight: "1.8" }}
          >
            A little surprise from{" "}
            <strong className="font-semibold" style={{ color: MAROON }}>
              Pavni
            </strong>
            , with all her love.
          </p>
          <a
            href="#letter"
            data-ocid="hero.primary_button"
            className="inline-block font-serif font-semibold px-10 py-4 rounded-full transition-all duration-300 hover:scale-105 animate-fade-in-up-d3"
            style={{
              background: MAROON,
              color: "oklch(0.97 0.005 80)",
              boxShadow: "0 6px 28px oklch(0.30 0.12 15 / 0.35)",
              fontSize: "1.05rem",
            }}
          >
            Read My Love Letter ♥
          </a>
          <div className="flex justify-center mt-12">
            <div
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full animate-pulse-glow"
              style={{
                background: "oklch(0.95 0.018 82 / 0.55)",
                border: "1.5px solid oklch(0.95 0.018 82 / 0.70)",
                backdropFilter: "blur(6px)",
              }}
            >
              <span
                className="font-serif italic text-sm"
                style={{ color: MAROON }}
              >
                Krishna ♥ Pavni
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section
        id="timeline"
        data-ocid="timeline.section"
        className="py-20 md:py-28"
        style={{ background: CREAM }}
      >
        <div className="max-w-5xl mx-auto px-6">
          <SectionTitle subtitle="Every chapter of us, written with love ✨">
            Our Beautiful Journey
          </SectionTitle>
          <div className="relative">
            <div className="timeline-line" aria-hidden="true" />
            <div className="flex flex-col gap-14">
              {TIMELINE.map((item) => (
                <div
                  key={item.id}
                  data-ocid={item.ocid}
                  className={`relative flex items-start ${
                    item.side === "right" ? "flex-row-reverse" : ""
                  }`}
                >
                  <div
                    style={{
                      width: "calc(50% - 28px)",
                      ...(item.side === "left"
                        ? { paddingRight: "2rem" }
                        : { paddingLeft: "2rem" }),
                    }}
                  >
                    <div
                      className={`love-card rounded-2xl p-5 md:p-6 ${
                        item.side === "right" ? "text-right" : ""
                      }`}
                    >
                      <p
                        className="font-body italic text-xs mb-1"
                        style={{ color: "oklch(0.60 0.06 45)" }}
                      >
                        {item.date}
                      </p>
                      <h3
                        className="font-serif font-bold text-lg mb-2"
                        style={{ color: MAROON }}
                      >
                        {item.title}
                      </h3>
                      <p
                        className="font-body text-sm"
                        style={{
                          color: "oklch(0.38 0.035 35)",
                          lineHeight: "1.75",
                        }}
                      >
                        {item.text}
                      </p>
                    </div>
                  </div>
                  <div
                    className="absolute top-6 flex items-center justify-center"
                    style={{ left: "calc(50% - 9px)" }}
                    aria-hidden="true"
                  >
                    <div className="timeline-node" />
                  </div>
                  <div style={{ width: "calc(50% - 28px)" }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LOVE LETTER */}
      <section
        id="letter"
        data-ocid="letter.section"
        className="py-20 md:py-28"
        style={{
          background:
            "linear-gradient(160deg, oklch(0.90 0.035 22) 0%, oklch(0.93 0.025 40) 60%, oklch(0.92 0.020 65) 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto px-6">
          <SectionTitle subtitle="Words straight from Pavni's heart 💕">
            A Love Letter For You
          </SectionTitle>
          <div className="parchment-card rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <div className="corner-ornament tl" />
            <div className="corner-ornament tr" />
            <div className="corner-ornament bl" />
            <div className="corner-ornament br" />
            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
              style={{ fontSize: "10rem", color: "oklch(0.30 0.12 15 / 0.04)" }}
              aria-hidden="true"
            >
              ♥
            </div>
            {[
              "top-5 left-8",
              "top-5 right-8",
              "bottom-5 left-8",
              "bottom-5 right-8",
            ].map((pos) => (
              <span
                key={pos}
                className={`absolute text-xl pointer-events-none ${pos}`}
                style={{ color: "oklch(0.73 0.10 8 / 0.30)" }}
                aria-hidden="true"
              >
                ♥
              </span>
            ))}
            <div className="relative z-10">
              <p
                className="font-serif italic text-lg mb-8"
                style={{ color: "oklch(0.50 0.07 45)" }}
              >
                My Dearest Krishna,
              </p>
              <div
                className="font-body space-y-5"
                style={{
                  color: "oklch(0.28 0.025 30)",
                  lineHeight: "1.90",
                  fontSize: "clamp(15px, 1.8vw, 17px)",
                }}
              >
                <p>
                  There are a million things I want to say to you, and somehow
                  words never feel like enough. But today I am going to try —
                  because you deserve to know exactly how much you mean to me.
                </p>
                <p>
                  From the very first moment I knew you, something shifted in my
                  world. You brought a kind of warmth I hadn’t known before —
                  the kind that stays with you, even in the quiet moments, even
                  when nothing is happening. Just knowing you exist makes
                  ordinary days feel extraordinary.
                </p>
                <p>
                  I love the way you laugh. I love how you listen, really{" "}
                  <em>listen</em>, when I talk about something I’m passionate
                  about. I love that you are endlessly kind, that you see the
                  good in people, that you face the world with such gentle
                  strength. You are, quite simply, the best person I know.
                </p>
                <p>
                  Thank you for being my safe place. Thank you for the
                  late-night conversations, the little gestures, the moments
                  where you made me feel seen and cherished. With you, I feel
                  like the truest version of myself — and that is the most
                  beautiful gift you could ever give me.
                </p>
                <p>
                  I don’t know what the future holds, but I know I want it to be
                  with you. Every adventure, every ordinary Tuesday, every quiet
                  evening — all of it, with you. You are my home, Krishna.
                </p>
              </div>
              <div className="mt-10 flex items-end justify-between">
                <div
                  className="text-3xl font-serif font-bold select-none"
                  style={{ color: "oklch(0.30 0.12 15 / 0.25)" }}
                  aria-hidden="true"
                >
                  K ♥ P
                </div>
                <div className="text-right">
                  <p
                    className="font-serif italic text-lg"
                    style={{ color: "oklch(0.45 0.07 35)" }}
                  >
                    Forever yours,
                  </p>
                  <p
                    className="font-serif font-bold text-2xl mt-0.5"
                    style={{ color: MAROON }}
                  >
                    Pavni 💕
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PHOTOS */}
      <section
        id="photos"
        data-ocid="photos.section"
        className="py-20 md:py-24"
        style={{ background: CREAM }}
      >
        <div className="max-w-5xl mx-auto px-6">
          <SectionTitle subtitle="A little gallery of our beautiful moments together">
            Our Moments
          </SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {PHOTO_CARDS.map((card) => (
              <div
                key={card.id}
                data-ocid={card.ocid}
                className="relative rounded-3xl overflow-hidden flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:scale-[1.04] cursor-pointer"
                style={{
                  background: card.bg,
                  boxShadow: "0 6px 28px oklch(0.30 0.12 15 / 0.14)",
                  aspectRatio: "4/3",
                }}
              >
                <div className="text-6xl">{card.emoji}</div>
                <p
                  className="font-serif italic text-base px-4 text-center"
                  style={{ color: "oklch(0.97 0.005 80)" }}
                >
                  {card.label}
                </p>
                {card.isLink && (
                  <a
                    href="#messages"
                    className="text-xs font-body underline opacity-80"
                    style={{ color: "oklch(0.95 0.01 80)" }}
                  >
                    Leave a note ↓
                  </a>
                )}
                <div
                  className="absolute inset-0 pointer-events-none opacity-10"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle, oklch(1 0 0 / 0.6) 1px, transparent 1px)",
                    backgroundSize: "18px 18px",
                  }}
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MESSAGES */}
      <MessagesSection />

      {/* FOOTER */}
      <footer
        data-ocid="footer.section"
        className="py-10"
        style={{
          background: "oklch(0.25 0.10 15)",
          borderTop: "1px solid oklch(0.35 0.10 15)",
        }}
      >
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p
              className="font-serif italic text-sm"
              style={{ color: "oklch(0.85 0.04 20)" }}
            >
              Designed with love by <strong>Pavni</strong> for{" "}
              <strong>Krishna</strong> | &copy; {new Date().getFullYear()}
            </p>
            <nav className="flex items-center gap-6">
              {FOOTER_NAV.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  data-ocid="nav.link"
                  className="font-body text-xs opacity-60 hover:opacity-100 transition-opacity duration-200"
                  style={{ color: "oklch(0.88 0.03 20)" }}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="text-center mt-6">
            <p
              className="font-body text-xs"
              style={{ color: "oklch(0.65 0.04 20)" }}
            >
              &copy; {new Date().getFullYear()}. Built with ♥ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.hostname : "",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:opacity-80 transition-opacity"
                style={{ color: "oklch(0.72 0.06 20)" }}
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

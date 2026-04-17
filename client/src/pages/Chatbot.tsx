import { useState } from "react";
import { AIChatBox, type Message } from "@/components/AIChatBox";
import { trpc } from "@/lib/trpc";
import { useScrollReveal, useRevealOnMount } from "@/hooks/useScrollReveal";
import { MessageCircle, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function ChatbotPage() {
  useScrollReveal();
  useRevealOnMount(300);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "system",
      content:
        "You are the RIVR Assistant, the official AI representative for RIVR Systems. You are professional, knowledgeable, concise, and helpful.",
    },
  ]);

  const chatMutation = trpc.chatbot.chat.useMutation({
    onSuccess: (response) => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.response,
        },
      ]);
    },
    onError: (error) => {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I encountered an error. Please try again or contact us at jonas@rivrsystems.com",
        },
      ]);
    },
  });

  const handleSendMessage = (content: string) => {
    const newMessages = [...messages, { role: "user" as const, content }];
    setMessages(newMessages);
    chatMutation.mutate({ messages: newMessages });
  };

  const suggestedPrompts = [
    "What services does RIVR offer?",
    "Tell me about your pricing",
    "How long does a project take?",
    "Can I be involved in the design process?",
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container">
          <div className="max-w-3xl fade-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-primary" />
              </div>
              <span className="text-sm font-semibold text-primary">RIVR Assistant</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Chat with the RIVR Assistant
            </h1>

            <p className="text-lg text-muted-foreground mb-8">
              Have questions about our services, pricing, or process? Ask the RIVR Assistant anything about web design, development, branding, and motion & 3D. Get instant answers powered by our knowledge base.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                  Start a Project <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
              <Link href="/">
                <button className="inline-flex items-center gap-2 px-6 py-3 border border-border rounded-lg font-semibold hover:bg-accent transition-colors">
                  Back to Home
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Chat Section */}
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="bg-card rounded-lg border shadow-sm overflow-hidden">
              <AIChatBox
                messages={messages}
                onSendMessage={handleSendMessage}
                isLoading={chatMutation.isPending}
                placeholder="Ask me anything about RIVR Systems..."
                emptyStateMessage="Welcome to the RIVR Assistant. Ask me about our services, pricing, or process."
                suggestedPrompts={suggestedPrompts}
                height="600px"
              />
            </div>

            {/* Info Box */}
            <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-lg">
              <h3 className="font-semibold text-foreground mb-2">💡 Pro Tip</h3>
              <p className="text-sm text-muted-foreground">
                For detailed project discussions or to get a custom quote, please{" "}
                <Link href="/contact">
                  <span className="text-primary font-semibold cursor-pointer hover:underline">
                    contact us directly
                  </span>
                </Link>
                . We respond within 1 business day.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

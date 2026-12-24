import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How NOVERTH collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#0D0D0D] text-[#F5F5F5] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="space-y-3 border-b border-[#363636]/70 pb-6">
          <span className="font-code text-xs uppercase tracking-[0.26em] text-[#BFC3C9]">
            LEGAL
          </span>
          <h1 className="font-display text-4xl font-bold uppercase">PRIVACY POLICY</h1>
        </div>

        <div className="space-y-6 text-sm text-[#BFC3C9] leading-relaxed">
          <p>
            NOVERTH respects your privacy. We collect only the information necessary to process and
            deliver your orders, provide customer support, and send newsletter updates when you
            explicitly opt in.
          </p>
          <p>
            We never sell your personal information to third parties, and we never store raw credit
            or debit card details on our servers. Payment receipts uploaded for Bank Transfer
            verification are accessible only to authorized store administrators.
          </p>
          <p>
            You may request access to, correction of, or deletion of your account data at any time
            by contacting NOVERTH support.
          </p>
        </div>
      </div>
    </div>
  );
}

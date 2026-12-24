import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Delivery Information",
  description: "Islandwide delivery and dispatch information for NOVERTH orders across Sri Lanka.",
};

export default function DeliveryPolicyPage() {
  return (
    <div className="bg-[#0D0D0D] text-[#F5F5F5] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="space-y-3 border-b border-[#363636]/70 pb-6">
          <span className="font-code text-xs uppercase tracking-[0.26em] text-[#BFC3C9]">
            CUSTOMER SUPPORT
          </span>
          <h1 className="font-display text-4xl font-bold uppercase">DELIVERY INFORMATION</h1>
        </div>

        <div className="space-y-6 text-sm text-[#BFC3C9] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold uppercase text-[#F5F5F5]">
              ISLANDWIDE SRI LANKA DELIVERY
            </h2>
            <p>
              NOVERTH delivers across all 25 districts of Sri Lanka via trusted domestic courier
              partners. Delivery charges are calculated at checkout based on current store settings.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold uppercase text-[#F5F5F5]">
              ORDER VERIFICATION &amp; DISPATCH
            </h2>
            <p>
              Bank Transfer orders are confirmed once the uploaded payment receipt is verified by
              our team. Once packed and dispatched, your courier name, waybill number, and tracking
              link are updated on the{" "}
              <Link href="/track-order" className="text-[#F5F5F5] underline">
                Track Order
              </Link>{" "}
              page.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold uppercase text-[#F5F5F5]">
              QUESTIONS ABOUT YOUR SHIPMENT
            </h2>
            <p>
              If you have any questions regarding delivery timelines or address updates, please
              reach out via our{" "}
              <Link href="/contact" className="text-[#F5F5F5] underline">
                Contact Page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

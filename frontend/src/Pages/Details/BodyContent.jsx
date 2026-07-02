export default function DetailBody() {
  return (
    <div>
      {/* content  */}
      <div className="bg-grap-400 text-[#545454] flex flex-col gap-3 w-[45vw] mb-[20px ] pt-[15px] text-[16px]">
        <h1 className="text-[18px] pt-[10px]">
          ⚡ Connect Paddle Billing to WooCommerce — In Under 5 Minutes
        </h1>

        <div className="border-[0.800px] border-[#d9d6d6]"></div>

        <div className="mb-[20px]">
          <span className="font-bold pr-1">Paddle Payment for WooCommerce</span>
          is the most seamless and feature-complete way to integrate Paddle
          Billing into your WooCommerce store. Just enter your API credentials,
          configure webhooks, and you’re live — the plugin handles everything
          else automatically.
        </div>

        <div className="mb-[20px]">
          No manual product mapping. No manual price configuration. No
          complicated setup wizards.
          <span className="font-bold pr-1">
            Your WooCommerce products are automatically synced to Paddle’s
            catalog{" "}
          </span>{" "}
          on first checkout — including product images, descriptions, tax
          categories, and pricing.
        </div>

        <div className="mb-[20px]">
          <span className="font-bold pr-1">
            {" "}
            Fully Compatible with WooCommerce’s Official Subscriptions Plugin —
          </span>
          Seamlessly works with the official WooCommerce Subscriptions plugin by
          <span className="font-bold pr-1">
            {" "}
            Woo. Manage the complete subscription{" "}
          </span>
          lifecycle — from creation to renewal to cancellation — all powered by
          Paddle Billing, right from your WooCommerce dashboard.
        </div>

        <h1 className="text-[18px] pt-[10px] font-semibold">
          What Makes This Plugin Different?{" "}
        </h1>
        <div className="border-[0.800px] border-[#d9d6d6] "></div>
        <div className="font-semibold">
          Fully Automatic Product & Price Sync
        </div>
        <div>
          This is where most Paddle plugins fall short. With our plugin, you
          <span className="font-bold pl-1 ">
            never need to manually create products or prices in your Paddle
            Dashboard.{" "}
          </span>{" "}
          The plugin automatically:
        </div>
        <div>
          <ul className="list-disc pl-10">
            <li>
              Creates products in your Paddle catalog at first checkout (with
              images, descriptions, tax settings)
            </li>
            <li>
              Creates matching price objects with the correct currency and
              amount
            </li>
            <li>
              <span className="font-bold  "> Auto-syncs price changes </span> —
              when you update a product price in WooCommerce, it’s instantly
              pushed to Paddle via the Prices API
            </li>
            <li>
              Caches Paddle product IDs and price data as post meta for
              lightning-fast subsequent checkouts
            </li>
          </ul>
        </div>

        <div className="font-semibold">Automatic Coupon & Discount Sync</div>
        <div>
          Apply a WooCommerce coupon at checkout and it’s  <span className="font-bold  "> automatically synced
          to Paddle as a discount.</span> No need to create discounts separately in
          Paddle Dashboard. Supports:
        </div>
        <div>
          <ul className="list-disc pl-10">
            <li>     <span className="font-bold  ">Percentage discounts</span> (percent → percentage)</li>
            <li> <span className="font-bold  ">Fixed cart discounts</span>  (fixed_cart → flat)</li>
            <li>
              <span className="font-bold  "> Fixed product discounts </span> —
              (fixed_product → flat_per_seat)
            </li>
            <li>
              Existing Paddle discounts are automatically matched by code — no
              duplicates created
            </li>
            <li>
              Discount IDs are stored on coupon meta for instant reuse on future
              orders
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

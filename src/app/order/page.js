import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'StelloTV Order: Buy an IPTV Subscription Online';
const description =
  'StelloTV order form: pick 3, 6 or 12 months, 1 to 3 screens and your device, then confirm on WhatsApp. 50,000+ channels, 4K, EPG and 24/7 support in every plan.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Pricing', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Place your StelloTV order"
        lead="Select a plan, the number of screens and your device, and StelloTV writes the WhatsApp message for you. A team member then confirms the total, the payment and the activation in the chat. Prefer to compare first? Check [all prices](/pricing/) or the [refund policy](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}

import Link from 'next/link';
import Img from '@/components/Img';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { graph, breadcrumbSchema, serviceSchema, faqSchema } from '@/lib/schema';

export const metadata = {
  title: 'Wedding Limo Service | Chauffeured Cars for Weddings',
  description: 'Chauffeured wedding cars and limos for the ceremony, photos and send-off. A timed plan built around your schedule, with the rate agreed before you book.',
  alternates: { canonical: '/services/wedding-limo-service' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Wedding Limo Service' },
];

const faqs = [
  {
    q: 'How far in advance should we book a wedding car?',
    a: 'Six to nine months for a Saturday in peak season. Wedding vehicles are booked earlier than any other kind of chauffeur work, and the good dates go first.',
  },
  {
    q: 'Can one car do the ceremony and the send-off?',
    a: 'Often yes, as an hourly booking that covers the whole day. Where the gap is long, two separate bookings usually cost less. We quote both.',
  },
  {
    q: 'What vehicle is easiest to get into in a wedding dress?',
    a: 'Usually an SUV or a Sprinter rather than a low saloon, because the seat is at hip height and the door opening is taller. Tell us about the dress and we will advise.',
  },
  {
    q: 'Can you move the whole wedding party, not just the couple?',
    a: 'Yes. Parents, bridesmaids and older guests usually travel in a van or a second vehicle on a slightly earlier schedule.',
  },
  {
    q: 'What if the ceremony runs late?',
    a: 'The plan carries slack, and the chauffeur holds. On an hourly booking a delay costs nothing beyond the block; on a point-to-point booking we will tell you the wait terms up front.',
  },
  {
    q: 'Do you decorate the car?',
    a: 'Ribbons and simple dressing, yes, if arranged at booking. Anything attached to the paintwork or the bonnet has to be agreed with the operator first.',
  },
];

export default function ServicesWeddingLimoServicePage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail), serviceSchema({ name: 'Wedding Limo Service', description: 'Chauffeured wedding cars and limos for the ceremony, photos and send-off. A timed plan built around your schedule, with the rate agreed before you book.', url: '/services/wedding-limo-service' }), faqSchema(faqs))} />
<Breadcrumb trail={trail} /><section className="bg-obsidian py-14 lg:py-20 border-b border-obsidian-border"><div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"><div className="lg:col-span-6 flex flex-col gap-5">
      <span className="text-xs font-semibold uppercase tracking-widest text-champagne">Weddings</span>
      <h1 className="font-display text-4xl lg:text-5xl font-semibold text-ivory leading-tight">Wedding Limo & Chauffeur Service</h1>
      <p className="text-base text-ivory-muted leading-relaxed">A wedding car booking is a timing job before it is a car job. The dress, the photographs, the ceremony, the party and the send-off all have to line up, and the vehicle is what holds them together.</p><p className="text-base text-ivory-muted leading-relaxed">We build the plan backwards from the ceremony time, then confirm it with whoever is running the day, so nobody is waiting on a car and no photograph is missed.</p>
      <div className="flex flex-wrap gap-3 pt-1">
        <Link href="/booking" className="bg-champagne hover:bg-champagne-hover text-obsidian font-semibold text-sm px-6 py-3 rounded-lg transition-colors">Get a flat rate</Link>
        <Link href="/contact" className="border border-obsidian-border hover:border-champagne text-ivory font-semibold text-sm px-6 py-3 rounded-lg transition-colors">Ask a question</Link>
      </div></div><div className="lg:col-span-6 grid grid-cols-2 gap-4 items-center"><Img src="/images/service-wedding-limo-service.webp" alt={'Wedding car dressed with flowers and ribbon at a venue'} className="w-full aspect-[3/4] object-cover rounded-2xl border border-obsidian-border animate-float-slow" ratio="" /><Img src="/images/service-wedding.webp" alt={'Stretch limousine at a wedding venue entrance'} className="w-full aspect-[3/4] object-cover rounded-2xl border border-obsidian-border" ratio="" /></div></div></section><section className="bg-pearl text-charcoal py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><div className="max-w-3xl flex flex-col gap-3 mb-10">
      <h2 className="font-display text-3xl lg:text-4xl font-semibold ">What a wedding booking actually involves</h2>
      <p className="text-base text-charcoal-muted leading-relaxed">The car is the easy part. These are the things that go wrong when they are not agreed in advance.</p></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">A timeline, not a pickup time</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">Hair and makeup overrun almost every time. The plan has slack built into it and a chauffeur who knows where the slack is.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">Getting in wearing the dress</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">A high-roofed vehicle or a wide-opening rear door matters more than the badge on the bonnet. Tell us about the dress.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">Photographs at the car</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">Most couples want them. That is ten to fifteen minutes that has to exist in the schedule, or it eats the ceremony slot.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">Moving the wedding party</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">Parents, bridesmaids and grandparents usually need a second vehicle or a van, and they travel on a different clock to the couple.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">The venue's own rules</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">Some venues restrict where a vehicle may stop or how long it may wait. We check before the day, not on it.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 card-hover-lift flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold ">The send-off</h3>
        <p className="text-sm text-charcoal-muted leading-relaxed">The last run of the night is the one most often forgotten at booking, and the hardest to arrange at 11pm.</p></div></div></div></section><section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><div className="max-w-3xl flex flex-col gap-4">
  <h2 className="font-display text-3xl lg:text-4xl font-semibold text-ivory">What we need from you to build the plan</h2>
  <p className="text-base text-ivory-muted leading-relaxed">Six things, and the rest we work out: the ceremony start time, every address involved, how many people need moving and from where, whether photographs at the car matter to you, whether anybody needs step assistance, and what happens at the end of the night.</p>
  <p className="text-base text-ivory-muted leading-relaxed">From that we write a timed plan, send it to you and to your planner if you have one, and the chauffeur works from the same sheet on the day.</p></div></div></section><section className="bg-pearl text-charcoal py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><h2 className="font-display text-3xl lg:text-4xl font-semibold  mb-8" id="faq">Common questions</h2><div className="grid grid-cols-1 lg:grid-cols-2 gap-5"><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold ">How far in advance should we book a wedding car?</h3>
      <p className="text-sm text-charcoal-muted leading-relaxed">Six to nine months for a Saturday in peak season. Wedding vehicles are booked earlier than any other kind of chauffeur work, and the good dates go first.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold ">Can one car do the ceremony and the send-off?</h3>
      <p className="text-sm text-charcoal-muted leading-relaxed">Often yes, as an hourly booking that covers the whole day. Where the gap is long, two separate bookings usually cost less. We quote both.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold ">What vehicle is easiest to get into in a wedding dress?</h3>
      <p className="text-sm text-charcoal-muted leading-relaxed">Usually an SUV or a Sprinter rather than a low saloon, because the seat is at hip height and the door opening is taller. Tell us about the dress and we will advise.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold ">Can you move the whole wedding party, not just the couple?</h3>
      <p className="text-sm text-charcoal-muted leading-relaxed">Yes. Parents, bridesmaids and older guests usually travel in a van or a second vehicle on a slightly earlier schedule.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold ">What if the ceremony runs late?</h3>
      <p className="text-sm text-charcoal-muted leading-relaxed">The plan carries slack, and the chauffeur holds. On an hourly booking a delay costs nothing beyond the block; on a point-to-point booking we will tell you the wait terms up front.</p></div><div className="bg-pearl-card border-pearl-border border rounded-2xl p-6 flex flex-col gap-2">
      <h3 className="font-display text-xl font-semibold ">Do you decorate the car?</h3>
      <p className="text-sm text-charcoal-muted leading-relaxed">Ribbons and simple dressing, yes, if arranged at booking. Anything attached to the paintwork or the bonnet has to be agreed with the operator first.</p></div></div></div></section><section className="bg-obsidian border-b border-obsidian-border py-14 lg:py-20 "><div className="max-w-7xl mx-auto px-6 lg:px-12"><h2 className="font-display text-2xl font-semibold text-ivory mb-6">Related</h2><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"><Link href="/services/sprinter-van-service" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Sprinter van service</span><p className="text-sm text-ivory-muted mt-1">Moving the wedding party together.</p></Link><Link href="/services/hourly-charter" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Hourly charter</span><p className="text-sm text-ivory-muted mt-1">Hold the car for the whole day.</p></Link><Link href="/fleet" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">The fleet</span><p className="text-sm text-ivory-muted mt-1">What each vehicle seats.</p></Link><Link href="/booking" className="bg-obsidian-elevated border border-obsidian-border rounded-xl p-5 card-hover-lift">
      <span className="font-semibold text-ivory">Get a flat rate</span><p className="text-sm text-ivory-muted mt-1">Start a wedding quote.</p></Link></div></div></section>
    </>
  );
}

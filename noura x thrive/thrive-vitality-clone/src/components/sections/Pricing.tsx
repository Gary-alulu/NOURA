import Link from 'next/link';
export default function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-offwhite to-sand">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-coffee mb-4">Our Services & Pricing</h2>
          <p className="text-xl text-taupe mb-12">Transformative therapies for your wellness</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-offwhite rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-coffee mb-4">IV Therapy</h3>
            <p className="text-3xl font-bold text-coffee mb-4">KES 8,500</p>
            <ul className="space-y-2 text-taupe">
              <li>✓ Custom nutrient blends</li>
              <li>✓ Energy boost therapy</li>
              <li>✓ Immune support</li>
            </ul>
            <Link href="/pricing">
              <button className="w-full bg-coffee text-offwhite py-3 rounded-lg mt-6">Book Now</button>
            </Link>
          </div>

          <div className="bg-gradient-to-br from-coffee to-coffee/90 text-offwhite rounded-2xl p-8 shadow-2xl scale-105">
            <div className="text-center mb-4">
              <span className="bg-sand text-coffee px-3 py-1 rounded-full text-sm font-bold">MOST POPULAR</span>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-sand">Fat Freezing</h3>
            <p className="text-3xl font-bold text-offwhite mb-4">KES 25,000</p>
            <ul className="space-y-2 text-offwhite">
              <li>✓ Non-invasive treatment</li>
              <li>✓ Permanent fat elimination</li>
              <li>✓ No downtime required</li>
            </ul>
            <Link href="/pricing">
              <button className="w-full bg-offwhite text-coffee py-3 rounded-lg mt-6">Start Now</button>
            </Link>
          </div>

          <div className="bg-offwhite rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-coffee mb-4">Wellness Package</h3>
            <p className="text-3xl font-bold text-coffee mb-4">KES 15,000</p>
            <ul className="space-y-2 text-taupe">
              <li>✓ Personalized plan</li>
              <li>✓ Multiple sessions</li>
              <li>✓ Ongoing support</li>
            </ul>
            <Link href="/pricing">
              <button className="w-full bg-coffee text-offwhite py-3 rounded-lg mt-6">Get Plan</button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
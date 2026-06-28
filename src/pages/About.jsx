import React from 'react';
import { Heart, ShieldCheck, Recycle, HelpCircle } from 'lucide-react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="animate-fade-in pb-16">
      
      {/* Banner / Header */}
      <section className="bg-brand-yellow-50/40 py-16 border-b border-brand-charcoal/5 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-green-600 bg-brand-green-100 px-3 py-1 rounded-full">
            Our Story
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-brand-charcoal">
            Farm-to-Cup, Zambian Grown
          </h1>
          <p className="text-sm sm:text-base text-brand-charcoal/60 leading-relaxed max-w-xl mx-auto">
            Discover the farm in Chongwe and our journey to bringing healthy, clean-label banana shakes to you.
          </p>
        </div>
      </section>

      {/* Main Narrative */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Column: Story text */}
        <div className="text-left space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-charcoal">
            The Greenfield Vision
          </h2>
          <p className="text-sm text-brand-charcoal/70 leading-relaxed">
            The Blend'd is a brand owned and operated by <strong>Nalu Greenfield Ventures</strong>, based in the fertile valleys of Chongwe, Zambia. It started as a simple realization: the local market was flooded with shakes containing artificial syrup, synthetic sweeteners, and chemical preservatives.
          </p>
          <p className="text-sm text-brand-charcoal/70 leading-relaxed">
            We wanted to create a product that honors the natural bounty of our soil. We began harvesting bananas from our own farm trees, maximizing natural sweetness before blending. 	
          </p>
          <p className="text-sm text-brand-charcoal/70 leading-relaxed">
            By avoiding artificial shelf-extenders, we maintain a strictly <strong>clean-label</strong> standard: only fresh fruit, local honey, pure spices, and farm dairy. What you get is raw, delicious energy just as nature intended.
          </p>
        </div>

        {/* Right Column: Visual display */}
        <div className="relative">
          <img
            src="/images/cover.png"
            alt="Farming in Chongwe"
            className="w-full object-cover rounded-3xl shadow-lg border-2 border-brand-charcoal/5"
          />
          <div className="absolute -bottom-6 -left-6 bg-brand-yellow-400 text-brand-charcoal font-black py-4 px-6 rounded-2xl shadow-xl text-xs max-w-xs text-left leading-normal border border-white">
            "We believe that premium nutrition shouldn't cost the planet. Every sip supports local Zambian agriculture."
          </div>
        </div>
      </section>

      {/* Sustainability Commitments */}
      <section className="bg-brand-charcoal text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-yellow-400">
              Caring for our Earth
            </span>
            <h2 className="text-3xl font-extrabold text-white mt-2 mb-4">
              Our Ecological Commitments
            </h2>
            <p className="text-xs sm:text-sm text-gray-300">
              Sustainability is not an afterthought; it is built into the fabric of Nalu Greenfield Ventures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl space-y-4 text-left">
              <div className="p-3 bg-brand-yellow-400 text-brand-charcoal w-fit rounded-xl">
                <Recycle className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Biodegradable Packaging</h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Traditional plastic cups take 500 years to decompose. Our cups, lids, and straws are made entirely of PLA (polylactic acid) derived from cornstarch and sugarcane. They break down completely within 90 days.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl space-y-4 text-left">
              <div className="p-3 bg-brand-yellow-400 text-brand-charcoal w-fit rounded-xl">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Zero Waste Circularity</h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                All agricultural organic waste—banana peels, avocado skins, pulps—from our operations goes right back into our organic composting bins to regenerate the soil of our orchard trees.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl space-y-4 text-left">
              <div className="p-3 bg-brand-yellow-400 text-brand-charcoal w-fit rounded-xl">
                <Heart className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Community & Growth</h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                We empower local farmers in Chongwe by purchasing excess produce and offering training in regenerative agriculture, keeping wealth circulating within local community boundaries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Farm Team / Photo Placeholders */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-brand-charcoal">The Greenfield Family</h2>
          <p className="text-sm text-brand-charcoal/60 mt-2">
            Meet the hands behind your fresh banana shake.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            { role: "Founder & Lead Grower", name: "Mwansa Greenfield", image: "/images/single-landscpae.png" },
            { role: "Head of Operations", name: "Chansa Greenfield", image: "/images/single.png" },
            { role: "Fulfillment & Delivery", name: "Lombe Greenfield", image: "/images/single-landscpae.png" }
          ].map((member, idx) => (
            <div key={idx} className="bg-white border border-brand-charcoal/5 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
              <div className="aspect-square bg-brand-cream overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="p-5 text-left">
                <h4 className="font-extrabold text-base text-brand-charcoal">{member.name}</h4>
                <p className="text-xs text-brand-green-600 font-bold mt-1 uppercase tracking-wider">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-4xl mx-auto px-4 py-8 text-center bg-brand-yellow-400 rounded-3xl border border-brand-charcoal/10 shadow-lg mx-4 sm:mx-auto">
        <div className="p-6 sm:p-10 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-brand-charcoal">Ready to Taste the Difference?</h2>
          <p className="text-sm text-brand-charcoal/80 max-w-md mx-auto leading-relaxed">
            Order now and experience the authentic, fresh flavor of Chongwe's finest clean-label banana shakes.
          </p>
          <Link to="/shop" className="inline-block">
            <Button variant="secondary" className="px-8 py-4">
              Explore Shakes Now
            </Button>
          </Link>
        </div>
      </section>

    </div>
  );
};

export default About;

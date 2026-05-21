import { Cake, Heart, Phone, Mail, MapPin, Instagram } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-gradient-to-r from-pink-50 to-rose-50 py-4 px-6 shadow-sm sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Cake className="text-pink-600" size={32} />
            <h1 className="text-2xl font-bold text-gray-900">Robyn's Bake&cake</h1>
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#home" className="text-gray-700 hover:text-pink-600 transition-colors">Home</a>
            <a href="#about" className="text-gray-700 hover:text-pink-600 transition-colors">About</a>
            <a href="#offerings" className="text-gray-700 hover:text-pink-600 transition-colors">What We Do</a>
            <a href="#contact" className="text-gray-700 hover:text-pink-600 transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      <section id="home" className="relative bg-gradient-to-br from-pink-100 via-rose-50 to-pink-50 py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-4">
            <div className="flex items-center gap-2 text-pink-600 mb-6">
              <Heart fill="currentColor" size={24} />
              <span className="text-sm font-medium tracking-wider uppercase">Baked Fresh Daily</span>
              <Heart fill="currentColor" size={24} />
            </div>
          </div>
          <h2 className="text-6xl md:text-7xl font-bold text-gray-900 mb-6">
            Sweet Moments,<br />
            <span className="text-pink-600">Perfectly Crafted</span>
          </h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Custom cakes and cupcakes for every celebration. Made with love, designed with care.
          </p>
          <a href="#contact" className="inline-block bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-900 transition-all transform hover:scale-105 shadow-lg">
            Order Your Cake Today
          </a>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      <section id="about" className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl font-bold text-gray-900 mb-6">About Robyn's Bakencake</h3>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            Every cake tells a story, and at Robyn's Bakencake, we're here to make yours unforgettable.
            With a passion for baking and an eye for design, we create custom cakes and cupcakes that taste as amazing as they look.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            From birthdays to weddings, baby showers to anniversaries, we bring your vision to life with
            premium ingredients and artistic flair. Let's make your celebration sweeter!
          </p>
        </div>
      </section>

      <section id="offerings" className="py-20 px-6 bg-gradient-to-b from-pink-50 to-white">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-4xl font-bold text-gray-900 text-center mb-4">What I Create</h3>
          <p className="text-center text-gray-600 mb-12">Perfect for any occasion</p>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-pink-100 hover:border-pink-300 transition-all transform hover:scale-105">
              <div className="bg-gradient-to-br from-pink-100 to-rose-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Cake className="text-pink-600" size={32} />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Custom Cakes</h4>
              <p className="text-gray-700 mb-4">
                Stunning custom cakes designed for your special moments. Whether it's a multi-tiered wedding cake
                or a fun birthday creation, we bring your dreams to life.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <Heart className="text-pink-600" size={16} fill="currentColor" />
                  <span>Wedding Cakes</span>
                </li>
                <li className="flex items-center gap-2">
                  <Heart className="text-pink-600" size={16} fill="currentColor" />
                  <span>Birthday Cakes</span>
                </li>
                <li className="flex items-center gap-2">
                  <Heart className="text-pink-600" size={16} fill="currentColor" />
                  <span>Anniversary Cakes</span>
                </li>
                <li className="flex items-center gap-2">
                  <Heart className="text-pink-600" size={16} fill="currentColor" />
                  <span>Special Occasions</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-black hover:border-pink-600 transition-all transform hover:scale-105">
              <div className="bg-gradient-to-br from-gray-900 to-gray-700 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Cake className="text-pink-200" size={32} />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Cupcakes</h4>
              <p className="text-gray-700 mb-4">
                Delicious cupcakes perfect for parties, events, or treating yourself. Beautifully decorated
                and bursting with flavor in every bite.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <Heart className="text-pink-600" size={16} fill="currentColor" />
                  <span>Party Assortments</span>
                </li>
                <li className="flex items-center gap-2">
                  <Heart className="text-pink-600" size={16} fill="currentColor" />
                  <span>Baby Showers</span>
                </li>
                <li className="flex items-center gap-2">
                  <Heart className="text-pink-600" size={16} fill="currentColor" />
                  <span>Corporate Events</span>
                </li>
                <li className="flex items-center gap-2">
                  <Heart className="text-pink-600" size={16} fill="currentColor" />
                  <span>Custom Flavors</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-6 bg-gradient-to-br from-gray-900 to-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl font-bold mb-4">Let's Create Something Sweet</h3>
          <p className="text-gray-300 text-lg mb-12">
            Ready to order? Get in touch and let's make your celebration unforgettable!
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="flex flex-col items-center gap-3">
              <div className="bg-pink-600 w-14 h-14 rounded-full flex items-center justify-center">
                <Phone size={24} />
              </div>
              <h4 className="font-semibold">Call Us</h4>
              <p className="text-gray-300">(082) 786-7329</p>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="bg-pink-600 w-14 h-14 rounded-full flex items-center justify-center">
                <Mail size={24} />
              </div>
              <h4 className="font-semibold">Email Us</h4>
              <p className="text-gray-300">hello@robynsbakencake.com</p>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="bg-pink-600 w-14 h-14 rounded-full flex items-center justify-center">
                <Instagram size={24} />
              </div>
              <h4 className="font-semibold">Follow Us</h4>
              <p className="text-gray-300">IG & TikTok@robyns_bakencake</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <MapPin className="text-pink-400 mx-auto mb-4" size={32} />
            <h4 className="text-xl font-semibold mb-2">Visit Our Bakery</h4>
            <p className="text-gray-300">Randfontein</p>
            <p className="text-gray-300 mb-4">Open Tuesday - Saturday, 8am - 6pm</p>
            <p className="text-sm text-gray-400">Please order custom cakes at least 3 days in advance</p>
          </div>
        </div>
      </section>

      <footer className="bg-black py-8 px-6 border-t border-pink-900">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Cake className="text-pink-600" size={24} />
            <span className="font-semibold text-white">Robyn's Bakencake</span>
          </div>
          <p className="text-sm">© 2024 Robyn's Bakencake. All rights reserved. Baked with love.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

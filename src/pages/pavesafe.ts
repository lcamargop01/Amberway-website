export function pavesafePage(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" type="image/svg+xml" href="/static/favicon.svg">
  <title>PaveSafe Pavers | Premium Recycled Rubber Equine Surfacing</title>
  <meta name="description" content="Millions of sq. ft. installed worldwide. 100% recycled rubber pavers for equine facilities. Churchill Downs, Keeneland, Santa Anita & more. Slip-resistant, shock-absorbing, eco-friendly.">
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            terra: { 50:'#fef2f2', 100:'#fee2e2', 200:'#fecaca', 300:'#fca5a5', 400:'#f87171', 500:'#ef4444', 600:'#dc2626', 700:'#b91c1c', 800:'#991b1b', 900:'#7f1d1d' },
          }
        }
      }
    }
  </script>
  <style>
    * { font-family: 'Inter', sans-serif; }
    .font-heading { font-family: 'Outfit', sans-serif; }
    .pave-hero { background: linear-gradient(135deg, #1c1917 0%, #44403c 40%, #292524 100%); }
    .pave-hero-img { position: relative; }
    .pave-hero-img::before { content: ''; position: absolute; inset: 0; background: url("https://sspark.genspark.ai/cfimages?u1=mt%2FR3c%2F4KHvB92JKobWiDp00A9N0ia6oeFEtRNlJ3PNotMyiXu9TSlMjoVh2ECplyH6b69B0cl%2BnMxskMFogvk4acbz%2FCk3RWKb2PLX6GPtfYX6DPW3CRCDrw0DdIk4YgPsel063MCCwht2WRTME&u2=dQVAiyRgQTtQo5LN&width=2560") center/cover no-repeat; opacity: 0.2; }
    .product-img { width: 100%; height: 100%; object-fit: cover; }
    .img-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.05) 60%); z-index: 1; }
    .terra-gradient { background: linear-gradient(135deg, #b91c1c 0%, #ef4444 100%); }
    .glass { backdrop-filter: blur(16px); background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); }
    .card-lift { transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
    .card-lift:hover { transform: translateY(-6px); box-shadow: 0 25px 60px rgba(0,0,0,0.12); }
    nav.scrolled { background: rgba(28,25,23,0.95); backdrop-filter: blur(20px); box-shadow: 0 4px 30px rgba(0,0,0,0.3); }
    .paver-pattern { 
      background-image: repeating-linear-gradient(90deg, transparent, transparent 18px, rgba(255,255,255,0.03) 18px, rgba(255,255,255,0.03) 20px),
                        repeating-linear-gradient(0deg, transparent, transparent 26px, rgba(255,255,255,0.03) 26px, rgba(255,255,255,0.03) 28px);
    }
    .color-swatch { width: 60px; height: 60px; border-radius: 12px; border: 3px solid white; box-shadow: 0 4px 15px rgba(0,0,0,0.15); transition: transform 0.3s; cursor: pointer; }
    .color-swatch:hover { transform: scale(1.15); }
    .ticker { animation: scroll-left 30s linear infinite; }
    @keyframes scroll-left { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
  </style>
</head>
<body class="bg-white text-gray-900">

  <!-- Navigation -->
  <nav id="nav" class="fixed top-0 w-full z-50 transition-all duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 rounded-xl terra-gradient flex items-center justify-center shadow-lg shadow-red-500/30">
            <i class="fas fa-border-all text-white text-xl"></i>
          </div>
          <div>
            <span class="font-heading text-xl font-bold text-white tracking-tight">PAVESAFE</span>
            <span class="text-red-300 text-[10px] block -mt-0.5 tracking-[0.15em] uppercase font-medium">Rubber Pavers</span>
          </div>
        </div>
        <div class="hidden md:flex items-center space-x-8">
          <a href="#products" class="text-white/70 hover:text-red-300 transition font-medium text-sm">Products</a>
          <a href="#specs" class="text-white/70 hover:text-red-300 transition font-medium text-sm">Specifications</a>
          <a href="#installations" class="text-white/70 hover:text-red-300 transition font-medium text-sm">Installations</a>
          <a href="#reviews" class="text-white/70 hover:text-red-300 transition font-medium text-sm">Reviews</a>
          <a href="#contact" class="px-6 py-2.5 terra-gradient text-white rounded-full font-semibold text-sm hover:opacity-90 transition shadow-lg shadow-red-500/30">Get Pricing</a>
        </div>
        <button id="mobBtn" class="md:hidden text-white text-2xl"><i class="fas fa-bars"></i></button>
      </div>
    </div>
    <div id="mobMenu" class="hidden md:hidden bg-stone-900/95 backdrop-blur-lg px-6 py-4 space-y-3 border-t border-white/10">
      <a href="#products" class="block text-white/80 py-2">Products</a>
      <a href="#specs" class="block text-white/80 py-2">Specifications</a>
      <a href="#installations" class="block text-white/80 py-2">Installations</a>
      <a href="#reviews" class="block text-white/80 py-2">Reviews</a>
      <a href="#contact" class="block px-6 py-2.5 terra-gradient text-white rounded-full text-sm text-center mt-3 font-semibold">Get Pricing</a>
    </div>
  </nav>

  <!-- Hero -->
  <section class="pave-hero pave-hero-img paver-pattern min-h-screen flex items-center relative overflow-hidden">
    <div class="absolute inset-0">
      <div class="absolute top-20 right-20 w-72 h-72 bg-red-500 rounded-full blur-[180px] opacity-10"></div>
      <div class="absolute bottom-20 left-20 w-60 h-60 bg-orange-500 rounded-full blur-[140px] opacity-10"></div>
    </div>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-32">
      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div class="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass mb-8">
            <i class="fas fa-globe-americas text-green-400 text-sm"></i>
            <span class="text-green-200 text-sm font-medium">Millions of Sq. Ft. Installed Worldwide</span>
          </div>
          <h1 class="font-heading text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
            The World's #1
            <span class="text-transparent bg-clip-text terra-gradient">Equine Paver</span>
          </h1>
          <p class="text-xl text-gray-300 leading-relaxed mb-10">Premium recycled rubber pavers trusted by Churchill Downs, Keeneland, Santa Anita, and the finest equestrian facilities worldwide. Superior slip-resistance, shock absorption, and lasting beauty.</p>
          <div class="flex flex-col sm:flex-row gap-4">
            <a href="#contact" class="px-8 py-4 terra-gradient text-white rounded-full font-semibold text-lg hover:opacity-90 transition shadow-lg shadow-red-500/30 text-center">
              <i class="fas fa-tag mr-2"></i>Request Pricing
            </a>
            <a href="#specs" class="px-8 py-4 border-2 border-white/20 text-white rounded-full font-semibold text-lg hover:border-red-400 hover:text-red-300 transition text-center">
              View Specifications
            </a>
          </div>
        </div>
        <div class="hidden lg:block">
          <div class="bg-gradient-to-br from-stone-700/50 to-stone-800/50 rounded-3xl p-10 border border-white/5">
            <div class="text-center mb-6">
              <div class="text-gray-400 text-sm font-medium uppercase tracking-widest mb-2">Available Colors</div>
            </div>
            <div class="flex justify-center gap-6 mb-8">
              <div>
                <div class="color-swatch" style="background-color: #c1440e;"></div>
                <div class="text-center text-gray-400 text-xs mt-2">Terra Cotta</div>
              </div>
              <div>
                <div class="color-swatch" style="background-color: #2d5a27;"></div>
                <div class="text-center text-gray-400 text-xs mt-2">Forest Green</div>
              </div>
              <div>
                <div class="color-swatch" style="background-color: #1a1a1a;"></div>
                <div class="text-center text-gray-400 text-xs mt-2">Black</div>
              </div>
              <div>
                <div class="color-swatch" style="background-color: #5c5c5c;"></div>
                <div class="text-center text-gray-400 text-xs mt-2">Slate Grey</div>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-4 mt-6">
              <div class="glass rounded-xl p-4 text-center">
                <div class="text-white font-bold text-lg">20+</div>
                <div class="text-gray-400 text-xs">Years Proven</div>
              </div>
              <div class="glass rounded-xl p-4 text-center">
                <div class="text-white font-bold text-lg">100%</div>
                <div class="text-gray-400 text-xs">Recycled Rubber</div>
              </div>
              <div class="glass rounded-xl p-4 text-center">
                <div class="text-white font-bold text-lg">Zero</div>
                <div class="text-gray-400 text-xs">Slip Incidents</div>
              </div>
              <div class="glass rounded-xl p-4 text-center">
                <div class="text-white font-bold text-lg">50+</div>
                <div class="text-gray-400 text-xs">Major Tracks</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Venue Ticker -->
  <section class="bg-gray-900 py-4 overflow-hidden">
    <div class="ticker flex whitespace-nowrap">
      <div class="flex items-center gap-8 px-4 text-gray-400 text-sm">
        <span class="text-white font-semibold">Churchill Downs</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Keeneland</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Belmont Park</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Santa Anita</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Saratoga</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Del Mar</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Gulfstream Park</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Woodbine</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Aqueduct</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Rosehill (Australia)</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Monmouth Park</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Arlington</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Meadowlands</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Fasig-Tipton</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Laurel Park</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Prairie Meadows</span><span class="text-red-500">|</span>
      </div>
      <div class="flex items-center gap-8 px-4 text-gray-400 text-sm">
        <span class="text-white font-semibold">Churchill Downs</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Keeneland</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Belmont Park</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Santa Anita</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Saratoga</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Del Mar</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Gulfstream Park</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Woodbine</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Aqueduct</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Rosehill (Australia)</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Monmouth Park</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Arlington</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Meadowlands</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Fasig-Tipton</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Laurel Park</span><span class="text-red-500">|</span>
        <span class="text-white font-semibold">Prairie Meadows</span><span class="text-red-500">|</span>
      </div>
    </div>
  </section>

  <!-- Products -->
  <section id="products" class="py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <span class="text-red-600 font-semibold text-sm uppercase tracking-[0.2em]">Our Products</span>
        <h2 class="font-heading text-4xl md:text-5xl font-bold mt-3">Premium Rubber Surfacing</h2>
        <p class="text-gray-500 mt-4 max-w-2xl mx-auto text-lg">Manufactured by a unique proprietary re-bonding process. 100% premium recycled rubber with superior physical properties.</p>
      </div>
      <div class="grid md:grid-cols-3 gap-8">
        <!-- Rubber Pavers -->
        <div class="card-lift bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
          <div class="h-52 relative overflow-hidden">
            <img src="https://sspark.genspark.ai/cfimages?u1=sNDWQIhexwGN2BxNK491jFqg0JKl2vaNJTYKkU60p0iIPjaMxe%2Bi4O0zwT8TQEwOg4anu%2FDfrbvtFBdwfpn9zKMu3q%2B7pfp%2BJliT4AuJ8dbHST0rT0Yex6T2vm0%3D&u2=bZZyjy8RyqZ3g2cO&width=2560" alt="PaveSafe Interlocking Rubber Pavers in barn aisle" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#991b1b,#450a0a)'">
            <div class="img-overlay"></div>
            <div class="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full z-10">#1 SELLER</div>
          </div>
          <div class="p-6">
            <h3 class="font-heading text-xl font-bold">Interlocking Rubber Pavers</h3>
            <p class="text-red-600 text-sm font-medium mt-1">Dog-Bone Interlocking Design</p>
            <p class="text-gray-500 text-sm mt-3 leading-relaxed">Signature interlocking pavers for aisle ways, paddocks, saddling areas, barn corridors, wash bays, grooming stalls, and breeding sheds.</p>
            <div class="mt-4 text-xs text-gray-400 space-y-1">
              <div><strong class="text-gray-600">Size:</strong> 7" x 6"</div>
              <div><strong class="text-gray-600">Thickness:</strong> 7/8" (1.17 lb) or 1" (2.49 lb)</div>
              <div><strong class="text-gray-600">Coverage:</strong> 3.42 pavers per sq. ft.</div>
              <div><strong class="text-gray-600">Colors:</strong> Terra Cotta, Forest Green, Black, Slate Grey</div>
            </div>
          </div>
        </div>
        <!-- Beveled Edges -->
        <div class="card-lift bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
          <div class="h-52 relative overflow-hidden">
            <img src="https://sspark.genspark.ai/cfimages?u1=mt%2FR3c%2F4KHvB92JKobWiDp00A9N0ia6oeFEtRNlJ3PNotMyiXu9TSlMjoVh2ECplyH6b69B0cl%2BnMxskMFogvk4acbz%2FCk3RWKb2PLX6GPtfYX6DPW3CRCDrw0DdIk4YgPsel063MCCwht2WRTME&u2=dQVAiyRgQTtQo5LN&width=2560" alt="PaveSafe Beveled Edge Transitions" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#44403c,#1c1917)'">
            <div class="img-overlay"></div>
          </div>
          <div class="p-6">
            <h3 class="font-heading text-xl font-bold">Beveled Edge Transitions</h3>
            <p class="text-stone-600 text-sm font-medium mt-1">Curbing & Reducer Strips</p>
            <p class="text-gray-500 text-sm mt-3 leading-relaxed">Professional edge transitions for a finished, safe installation. Beveled profile provides smooth transition between paver surface and existing flooring.</p>
            <div class="mt-4 text-xs text-gray-400 space-y-1">
              <div><strong class="text-gray-600">Size:</strong> 12" x 33"</div>
              <div><strong class="text-gray-600">Thickness:</strong> 13/16" to 1-11/16"</div>
              <div><strong class="text-gray-600">Weight:</strong> 5 lb or 11 lb per piece</div>
              <div><strong class="text-gray-600">Colors:</strong> Terra Cotta, Forest Green, Black, Slate Grey</div>
            </div>
          </div>
        </div>
        <!-- Wall Tiles -->
        <div class="card-lift bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
          <div class="h-52 relative overflow-hidden">
            <img src="https://sspark.genspark.ai/cfimages?u1=oTdKQ3DqY5CtiJ20QTF5v5AoVWcz2crfLDtL3lVWbbkDc6VL0k6nMHZCg3h9%2FEQ6GDOa%2Bl1CydQl%2BVZSbEC0IsrYyRsLwHZcSxIJ&u2=7b5i11YZG%2BTf18kX&width=2560" alt="PaveSafe Rubber Wall Tiles" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#166534,#052e16)'">
            <div class="img-overlay"></div>
          </div>
          <div class="p-6">
            <h3 class="font-heading text-xl font-bold">Rubber Wall Tiles</h3>
            <p class="text-emerald-600 text-sm font-medium mt-1">Wall Protection System</p>
            <p class="text-gray-500 text-sm mt-3 leading-relaxed">Protect stall walls from kicks, rubs, and general wear. Shock-absorbing wall tiles reduce noise and prevent injury to horses in their stalls.</p>
            <div class="mt-4 text-xs text-gray-400 space-y-1">
              <div><strong class="text-gray-600">Material:</strong> Premium Recycled Rubber</div>
              <div><strong class="text-gray-600">Installation:</strong> Adhesive or Mechanical</div>
              <div><strong class="text-gray-600">Colors:</strong> Terra Cotta, Forest Green, Black, Slate Grey</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Benefits -->
  <section class="py-24 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <span class="text-red-600 font-semibold text-sm uppercase tracking-[0.2em]">Why PaveSafe</span>
        <h2 class="font-heading text-4xl font-bold mt-3">Proven Benefits</h2>
      </div>
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:border-red-200 transition hover:shadow-md">
          <div class="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-4"><i class="fas fa-shield-alt text-red-500 text-xl"></i></div>
          <h3 class="font-heading font-bold text-sm">Slip Resistant</h3>
          <p class="text-gray-400 text-xs mt-2">Superior friction in wet and dry conditions</p>
        </div>
        <div class="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:border-red-200 transition hover:shadow-md">
          <div class="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center mx-auto mb-4"><i class="fas fa-recycle text-green-500 text-xl"></i></div>
          <h3 class="font-heading font-bold text-sm">100% Recycled</h3>
          <p class="text-gray-400 text-xs mt-2">Made from premium recycled tire rubber</p>
        </div>
        <div class="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:border-red-200 transition hover:shadow-md">
          <div class="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-4"><i class="fas fa-hand-holding-heart text-blue-500 text-xl"></i></div>
          <h3 class="font-heading font-bold text-sm">Shock Absorbing</h3>
          <p class="text-gray-400 text-xs mt-2">Protects joints, reduces fatigue</p>
        </div>
        <div class="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:border-red-200 transition hover:shadow-md">
          <div class="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center mx-auto mb-4"><i class="fas fa-bacteria text-purple-500 text-xl"></i></div>
          <h3 class="font-heading font-bold text-sm">Anti-Bacterial</h3>
          <p class="text-gray-400 text-xs mt-2">Controls bacteria and dust naturally</p>
        </div>
        <div class="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:border-red-200 transition hover:shadow-md">
          <div class="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center mx-auto mb-4"><i class="fas fa-tools text-amber-500 text-xl"></i></div>
          <h3 class="font-heading font-bold text-sm">Easy Install</h3>
          <p class="text-gray-400 text-xs mt-2">Adhered or loose-laid, your choice</p>
        </div>
        <div class="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:border-red-200 transition hover:shadow-md">
          <div class="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center mx-auto mb-4"><i class="fas fa-clock text-orange-500 text-xl"></i></div>
          <h3 class="font-heading font-bold text-sm">Long Lasting</h3>
          <p class="text-gray-400 text-xs mt-2">20+ year proven performance</p>
        </div>
        <div class="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:border-red-200 transition hover:shadow-md">
          <div class="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center mx-auto mb-4"><i class="fas fa-broom text-teal-500 text-xl"></i></div>
          <h3 class="font-heading font-bold text-sm">Low Maintenance</h3>
          <p class="text-gray-400 text-xs mt-2">Just hose off — virtually maintenance free</p>
        </div>
        <div class="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:border-red-200 transition hover:shadow-md">
          <div class="w-14 h-14 rounded-2xl bg-rose-50 flex items-center justify-center mx-auto mb-4"><i class="fas fa-palette text-rose-500 text-xl"></i></div>
          <h3 class="font-heading font-bold text-sm">Beautiful Finish</h3>
          <p class="text-gray-400 text-xs mt-2">Cobblestone aesthetic in 4 colors</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Specifications -->
  <section id="specs" class="py-24 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <span class="text-red-600 font-semibold text-sm uppercase tracking-[0.2em]">Technical Details</span>
        <h2 class="font-heading text-4xl font-bold mt-3">Specifications</h2>
      </div>
      <div class="grid lg:grid-cols-2 gap-12">
        <!-- Spec Table -->
        <div class="bg-gray-50 rounded-3xl p-8">
          <h3 class="font-heading text-xl font-bold mb-6">Rubber Pavers</h3>
          <table class="w-full text-sm">
            <tbody>
              <tr class="border-b border-gray-200"><td class="py-3 text-gray-500">Size</td><td class="py-3 font-medium text-right">7" x 6"</td></tr>
              <tr class="border-b border-gray-200"><td class="py-3 text-gray-500">Thickness</td><td class="py-3 font-medium text-right">7/8" or 1"</td></tr>
              <tr class="border-b border-gray-200"><td class="py-3 text-gray-500">Weight</td><td class="py-3 font-medium text-right">1.17 lb or 2.49 lb/pc</td></tr>
              <tr class="border-b border-gray-200"><td class="py-3 text-gray-500">Coverage</td><td class="py-3 font-medium text-right">3.42 pavers/sq. ft.</td></tr>
              <tr class="border-b border-gray-200"><td class="py-3 text-gray-500">Material</td><td class="py-3 font-medium text-right">100% Recycled Rubber</td></tr>
              <tr class="border-b border-gray-200"><td class="py-3 text-gray-500">Design</td><td class="py-3 font-medium text-right">Dog-Bone Interlock</td></tr>
              <tr><td class="py-3 text-gray-500">Colors</td><td class="py-3 font-medium text-right">4 Standard Colors</td></tr>
            </tbody>
          </table>
          <div class="mt-6 flex gap-3">
            <div class="color-swatch" style="background-color:#c1440e; width:40px; height:40px; border-radius:8px; border:2px solid #e5e7eb;" title="Terra Cotta"></div>
            <div class="color-swatch" style="background-color:#2d5a27; width:40px; height:40px; border-radius:8px; border:2px solid #e5e7eb;" title="Forest Green"></div>
            <div class="color-swatch" style="background-color:#1a1a1a; width:40px; height:40px; border-radius:8px; border:2px solid #e5e7eb;" title="Black"></div>
            <div class="color-swatch" style="background-color:#5c5c5c; width:40px; height:40px; border-radius:8px; border:2px solid #e5e7eb;" title="Slate Grey"></div>
          </div>
          <p class="text-gray-400 text-xs mt-3">*7/8" thickness not available in Slate Grey</p>
        </div>
        <!-- Applications -->
        <div>
          <h3 class="font-heading text-xl font-bold mb-6">Ideal Applications</h3>
          <div class="grid grid-cols-2 gap-4">
            <div class="bg-gray-50 rounded-xl p-4 flex items-center gap-3 border border-gray-100">
              <i class="fas fa-check-circle text-red-500"></i>
              <span class="text-sm font-medium">Barn Aisle Ways</span>
            </div>
            <div class="bg-gray-50 rounded-xl p-4 flex items-center gap-3 border border-gray-100">
              <i class="fas fa-check-circle text-red-500"></i>
              <span class="text-sm font-medium">Paddock Areas</span>
            </div>
            <div class="bg-gray-50 rounded-xl p-4 flex items-center gap-3 border border-gray-100">
              <i class="fas fa-check-circle text-red-500"></i>
              <span class="text-sm font-medium">Breeding Sheds</span>
            </div>
            <div class="bg-gray-50 rounded-xl p-4 flex items-center gap-3 border border-gray-100">
              <i class="fas fa-check-circle text-red-500"></i>
              <span class="text-sm font-medium">Wash Stalls</span>
            </div>
            <div class="bg-gray-50 rounded-xl p-4 flex items-center gap-3 border border-gray-100">
              <i class="fas fa-check-circle text-red-500"></i>
              <span class="text-sm font-medium">Grooming Stalls</span>
            </div>
            <div class="bg-gray-50 rounded-xl p-4 flex items-center gap-3 border border-gray-100">
              <i class="fas fa-check-circle text-red-500"></i>
              <span class="text-sm font-medium">Winners' Circles</span>
            </div>
            <div class="bg-gray-50 rounded-xl p-4 flex items-center gap-3 border border-gray-100">
              <i class="fas fa-check-circle text-red-500"></i>
              <span class="text-sm font-medium">Horse Paths</span>
            </div>
            <div class="bg-gray-50 rounded-xl p-4 flex items-center gap-3 border border-gray-100">
              <i class="fas fa-check-circle text-red-500"></i>
              <span class="text-sm font-medium">Saddling Areas</span>
            </div>
          </div>
          <div class="mt-8 bg-red-50 rounded-2xl p-6 border border-red-100">
            <div class="flex items-start gap-3">
              <i class="fas fa-trophy text-red-500 mt-1"></i>
              <div>
                <div class="font-heading font-bold text-gray-900">Industry #1 for 20+ Years</div>
                <p class="text-gray-500 text-sm mt-1">PaveSafe has been identified as the number one flooring choice in breeding barns for over two decades.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Notable Installations -->
  <section id="installations" class="py-24 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <span class="text-red-600 font-semibold text-sm uppercase tracking-[0.2em]">Installation Gallery</span>
        <h2 class="font-heading text-4xl font-bold mt-3">See PaveSafe In Action</h2>
        <p class="text-gray-500 mt-4 max-w-2xl mx-auto">From barn aisles to breeding sheds, see how PaveSafe pavers transform equestrian facilities worldwide.</p>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16">
        <div class="rounded-2xl overflow-hidden h-56 relative group">
          <img src="https://sspark.genspark.ai/cfimages?u1=sNDWQIhexwGN2BxNK491jFqg0JKl2vaNJTYKkU60p0iIPjaMxe%2Bi4O0zwT8TQEwOg4anu%2FDfrbvtFBdwfpn9zKMu3q%2B7pfp%2BJliT4AuJ8dbHST0rT0Yex6T2vm0%3D&u2=bZZyjy8RyqZ3g2cO&width=2560" alt="Barn aisle with rubber pavers" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition">
            <div class="absolute bottom-4 left-4 text-white font-heading font-bold">Barn Aisle Way</div>
          </div>
        </div>
        <div class="rounded-2xl overflow-hidden h-56 relative group">
          <img src="https://sspark.genspark.ai/cfimages?u1=mt%2FR3c%2F4KHvB92JKobWiDp00A9N0ia6oeFEtRNlJ3PNotMyiXu9TSlMjoVh2ECplyH6b69B0cl%2BnMxskMFogvk4acbz%2FCk3RWKb2PLX6GPtfYX6DPW3CRCDrw0DdIk4YgPsel063MCCwht2WRTME&u2=dQVAiyRgQTtQo5LN&width=2560" alt="Rubber pavers for equine facility" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition">
            <div class="absolute bottom-4 left-4 text-white font-heading font-bold">Paddock Surfacing</div>
          </div>
        </div>
        <div class="rounded-2xl overflow-hidden h-56 relative group">
          <img src="https://sspark.genspark.ai/cfimages?u1=oTdKQ3DqY5CtiJ20QTF5v5AoVWcz2crfLDtL3lVWbbkDc6VL0k6nMHZCg3h9%2FEQ6GDOa%2Bl1CydQl%2BVZSbEC0IsrYyRsLwHZcSxIJ&u2=7b5i11YZG%2BTf18kX&width=2560" alt="Interlocking rubber pavers close-up" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition">
            <div class="absolute bottom-4 left-4 text-white font-heading font-bold">Dog-Bone Interlock</div>
          </div>
        </div>
        <div class="rounded-2xl overflow-hidden h-56 relative group">
          <img src="https://sspark.genspark.ai/cfimages?u1=7hu%2FLAuke%2BkqF5Q0F%2BKsVHAT1DprZE4eAXbHwRJ91ppQtMos39HGiOHBIamdiTwqdsQFoYnu6p4nJIPuxi%2FLnw3YaGHw%2BM0JJzmOl9vciFdDPjxV7SM%3D&u2=u%2Fiae1JrCBdSbaQp&width=2560" alt="Paver installation at barn" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition">
            <div class="absolute bottom-4 left-4 text-white font-heading font-bold">Tru-Step Installation</div>
          </div>
        </div>
        <div class="rounded-2xl overflow-hidden h-56 relative group">
          <img src="https://sspark.genspark.ai/cfimages?u1=uspPz89cjRq8rXeJjV8XS9lV9J7EmYiG4NcclgTipPge9WKi1bztYdqwThtFNY9UKm7tbj7D2QBRbijLaCq%2BC8zJvgUR%2Fvz172j1&u2=EILoNMhmMr78tBz5&width=2560" alt="SureGrip rubber pavers" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition">
            <div class="absolute bottom-4 left-4 text-white font-heading font-bold">Wash Stall Installation</div>
          </div>
        </div>
        <div class="rounded-2xl overflow-hidden h-56 relative group">
          <img src="https://sspark.genspark.ai/cfimages?u1=gpqnI4AQU%2BYwpfv%2FsVbadfaxF3jztAw%2BmrFxCxJEe8T0%2FBDOZcATz92e3rf8houqEK98MES8z6W2YoIWxtjd%2B7FT9IDr&u2=7%2B4jsA%2FNgm7RwYWz&width=2560" alt="Horse walking on rubber pavers" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition">
            <div class="absolute bottom-4 left-4 text-white font-heading font-bold">Grooming Area</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Trusted Venues -->
  <section class="py-24 pave-hero relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="text-center mb-16">
        <span class="text-red-400 font-semibold text-sm uppercase tracking-[0.2em]">Trusted By The Best</span>
        <h2 class="font-heading text-4xl font-bold mt-3 text-white">Notable Installations</h2>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        ${['Churchill Downs','Keeneland','Belmont Park','Santa Anita','Saratoga','Del Mar','Gulfstream Park','Aqueduct','Arlington Intl.','Monmouth Park','Woodbine','Meadowlands','Fasig-Tipton','Laurel Park','Hollywood Park','Lone Star','Delta Downs','Prairie Meadows'].map(v => `
        <div class="glass rounded-xl p-4 text-center hover:bg-white/10 transition">
          <div class="text-white text-sm font-medium">${v}</div>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- Reviews -->
  <section id="reviews" class="py-24 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <span class="text-red-600 font-semibold text-sm uppercase tracking-[0.2em]">Testimonials</span>
        <h2 class="font-heading text-4xl font-bold mt-3">Client Reviews</h2>
        <div class="flex items-center justify-center gap-2 mt-4">
          <div class="flex text-amber-400"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div>
          <span class="font-bold text-gray-900">4.9</span>
          <span class="text-gray-400 text-sm">from 150+ reviews</span>
        </div>
      </div>
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6" id="reviewGrid"></div>
    </div>
  </section>

  <!-- Contact -->
  <section id="contact" class="py-24 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-2 gap-16">
        <div>
          <span class="text-red-600 font-semibold text-sm uppercase tracking-[0.2em]">Get Started</span>
          <h2 class="font-heading text-4xl font-bold mt-3">Request Pricing</h2>
          <p class="text-gray-500 mt-4 text-lg leading-relaxed">Tell us about your project and we'll provide a detailed quote. We work with facilities of all sizes — from private barns to world-class racetracks.</p>
          <div class="mt-10 space-y-5">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center shrink-0"><i class="fas fa-phone text-red-600"></i></div>
              <div>
                <div class="font-semibold text-gray-900">Call Us</div>
                <div class="text-gray-500">(248) 431-1875</div>
                <div class="text-gray-400 text-sm">Available 7 days a week</div>
              </div>
            </div>
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center shrink-0"><i class="fas fa-envelope text-red-600"></i></div>
              <div>
                <div class="font-semibold text-gray-900">Email</div>
                <div class="text-gray-500">info@pavesafepavers.com</div>
              </div>
            </div>
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center shrink-0"><i class="fas fa-file-pdf text-red-600"></i></div>
              <div>
                <div class="font-semibold text-gray-900">Installation Guide</div>
                <div class="text-gray-500 text-sm">Download our detailed installation PDF</div>
              </div>
            </div>
          </div>
        </div>
        <div class="bg-gray-50 rounded-3xl p-8">
          <form onsubmit="handlePSSubmit(event)" class="space-y-5">
            <div class="grid sm:grid-cols-2 gap-5">
              <input type="text" placeholder="Your Name" class="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-400" required>
              <input type="email" placeholder="Email" class="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-400" required>
            </div>
            <div class="grid sm:grid-cols-2 gap-5">
              <input type="tel" placeholder="Phone" class="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-400">
              <input type="text" placeholder="Estimated Sq. Ft." class="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-400">
            </div>
            <select class="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-400 text-gray-600">
              <option>Application Type</option>
              <option>Barn Aisle Way</option>
              <option>Wash / Grooming Stalls</option>
              <option>Breeding Shed</option>
              <option>Paddock Area</option>
              <option>Walking Ring / Winners Circle</option>
              <option>Horse Paths</option>
              <option>Wall Protection</option>
              <option>Other</option>
            </select>
            <textarea rows="4" placeholder="Tell us about your project..." class="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-400"></textarea>
            <button type="submit" class="w-full py-4 terra-gradient text-white rounded-xl font-semibold text-lg hover:opacity-90 transition shadow-lg shadow-red-500/25">
              <i class="fas fa-paper-plane mr-2"></i>Request Quote
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>

  <!-- Also Recommended -->
  <section class="py-16 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-10">
        <span class="text-gray-400 text-sm font-medium uppercase tracking-widest">Also Recommended By Our Clients</span>
      </div>
      <div class="grid md:grid-cols-3 gap-6">
        <a href="/" class="flex items-center gap-4 p-5 bg-white rounded-2xl hover:bg-amber-50 transition group border border-gray-100">
          <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shrink-0"><i class="fas fa-horse text-white text-xl"></i></div>
          <div>
            <div class="font-heading font-bold text-gray-900 group-hover:text-amber-700">Amberway Equine</div>
            <div class="text-gray-400 text-xs">Complete Barn Solutions</div>
          </div>
          <i class="fas fa-arrow-right text-gray-300 ml-auto group-hover:text-amber-500 transition"></i>
        </a>
        <a href="/coolbarns" class="flex items-center gap-4 p-5 bg-white rounded-2xl hover:bg-cyan-50 transition group border border-gray-100">
          <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center shrink-0"><i class="fas fa-fan text-white text-xl"></i></div>
          <div>
            <div class="font-heading font-bold text-gray-900 group-hover:text-cyan-700">Cool Barns</div>
            <div class="text-gray-400 text-xs">Ventilation & Climate</div>
          </div>
          <i class="fas fa-arrow-right text-gray-300 ml-auto group-hover:text-cyan-500 transition"></i>
        </a>
        <a href="/equilumination" class="flex items-center gap-4 p-5 bg-white rounded-2xl hover:bg-indigo-50 transition group border border-gray-100">
          <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shrink-0"><i class="fas fa-lightbulb text-white text-xl"></i></div>
          <div>
            <div class="font-heading font-bold text-gray-900 group-hover:text-indigo-700">EquiLumination</div>
            <div class="text-gray-400 text-xs">Equine Lighting</div>
          </div>
          <i class="fas fa-arrow-right text-gray-300 ml-auto group-hover:text-indigo-500 transition"></i>
        </a>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="bg-gray-900 text-white py-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid md:grid-cols-3 gap-10">
        <div>
          <div class="flex items-center space-x-3 mb-4">
            <div class="w-9 h-9 rounded-lg terra-gradient flex items-center justify-center"><i class="fas fa-border-all text-white"></i></div>
            <span class="font-heading text-lg font-bold">PAVESAFE</span>
          </div>
          <p class="text-gray-400 text-sm">The world's #1 equine rubber paver. Millions of sq. ft. installed worldwide since 2000.</p>
        </div>
        <div>
          <h4 class="font-semibold mb-4">Products</h4>
          <ul class="space-y-2 text-gray-400 text-sm">
            <li>Interlocking Rubber Pavers</li>
            <li>Beveled Edge Transitions</li>
            <li>Rubber Wall Tiles</li>
          </ul>
        </div>
        <div>
          <h4 class="font-semibold mb-4">Contact</h4>
          <ul class="space-y-2 text-gray-400 text-sm">
            <li><i class="fas fa-phone mr-2 text-red-400"></i>(248) 431-1875</li>
            <li><i class="fas fa-envelope mr-2 text-red-400"></i>info@pavesafepavers.com</li>
            <li><i class="fas fa-globe mr-2 text-red-400"></i>www.pavesafepavers.com</li>
          </ul>
        </div>
      </div>
      <div class="border-t border-gray-800 mt-10 pt-8 text-center text-gray-500 text-sm">
        &copy; 2026 PaveSafe Pavers. All rights reserved.
      </div>
    </div>
  </footer>

  <script>
    window.addEventListener('scroll', () => { document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 50); });
    document.getElementById('mobBtn').addEventListener('click', () => { document.getElementById('mobMenu').classList.toggle('hidden'); });
    async function loadReviews() {
      try {
        const res = await fetch('/api/reviews/pavesafe');
        const reviews = await res.json();
        document.getElementById('reviewGrid').innerHTML = reviews.map(r => \`
          <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
            <div class="flex items-center gap-1 mb-3">
              \${Array(5).fill(0).map((_, i) => \`<i class="fas fa-star text-\${i < r.rating ? 'amber-400' : 'gray-200'} text-sm"></i>\`).join('')}
              \${r.verified ? '<span class="ml-2 text-xs text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full"><i class="fas fa-check-circle mr-1"></i>Verified</span>' : ''}
            </div>
            <p class="text-gray-600 text-sm leading-relaxed mb-4">"\${r.text}"</p>
            <div class="flex items-center justify-between">
              <div><div class="font-semibold text-gray-900 text-sm">\${r.name}</div><div class="text-gray-400 text-xs">\${r.location}</div></div>
              <div class="text-gray-300 text-xs">\${new Date(r.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</div>
            </div>
          </div>\`).join('');
      } catch(e) { console.error(e); }
    }
    function handlePSSubmit(e) {
      e.preventDefault();
      const btn = e.target.querySelector('button[type="submit"]');
      btn.innerHTML = '<i class="fas fa-check-circle mr-2"></i>Quote Requested!';
      btn.style.background = 'linear-gradient(135deg, #16a34a, #22c55e)';
      setTimeout(() => { btn.innerHTML = '<i class="fas fa-paper-plane mr-2"></i>Request Quote'; btn.style.background = ''; e.target.reset(); }, 3000);
    }
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', (e) => { e.preventDefault(); const t = document.querySelector(a.getAttribute('href')); if (t) t.scrollIntoView({ behavior: 'smooth' }); document.getElementById('mobMenu').classList.add('hidden'); });
    });
    loadReviews();
  </script>
</body>
</html>`;
}

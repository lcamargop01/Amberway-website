export function amberwayPage(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" type="image/svg+xml" href="/static/favicon.svg">
  <title>Amberway Equine | Premium Equine Products & Solutions</title>
  <meta name="description" content="Everything for the barn, but the barn. Premium equine products for private facilities, boarding operations, and racing. StableComfort, Stall Grid, Fencing, Arena Footing & more.">
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            amber: { 50:'#fdf8f0', 100:'#f9eddb', 200:'#f2d7b0', 300:'#e9bc7d', 400:'#df9a48', 500:'#d68025', 600:'#c46a1b', 700:'#a35118', 800:'#85411b', 900:'#6e3719' },
            forest: { 50:'#f3f6f3', 100:'#e3e9e3', 200:'#c7d4c8', 300:'#a0b7a2', 400:'#759478', 500:'#56785a', 600:'#436045', 700:'#374e39', 800:'#2e3f30', 900:'#263528' },
          },
          fontFamily: {
            display: ['Playfair Display', 'serif'],
            body: ['Inter', 'sans-serif'],
          }
        }
      }
    }
  </script>
  <style>
    * { font-family: 'Inter', sans-serif; }
    .font-display { font-family: 'Playfair Display', serif; }
    .hero-gradient { background: linear-gradient(135deg, #1a1a2e 0%, #2d1810 50%, #1a1a2e 100%); }
    .hero-bg { position: relative; }
    .hero-bg::before { content: ''; position: absolute; inset: 0; background: url("https://sspark.genspark.ai/cfimages?u1=rW2W6uQjsZeCebBX4rzOQOdHGhgC1%2FMnx96ZeE9j9W14yf3XPoNmHE39kGoXARQgDNo2S6AulGUKSTUED2u%2FySlYmgtWEGRVHmGNxpuBQIrkBeNmimKS9alDmDJQRO8wkycz9ETw6Jhs%2B5Q%3D&u2=hnhTxEtJu4vikgbD&width=2560") center/cover no-repeat; opacity: 0.18; }
    .product-img { width: 100%; height: 100%; object-fit: cover; }
    .img-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.1) 60%); z-index: 1; }
    .img-card-content { position: relative; z-index: 2; }
    .gold-gradient { background: linear-gradient(135deg, #d68025 0%, #e9bc7d 50%, #d68025 100%); }
    .card-hover { transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
    .card-hover:hover { transform: translateY(-8px); box-shadow: 0 25px 60px rgba(0,0,0,0.15); }
    .fade-in { animation: fadeIn 0.6s ease-out; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    .review-card { transition: all 0.3s ease; }
    .review-card:hover { transform: scale(1.02); }
    .partner-badge { backdrop-filter: blur(12px); background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.12); }
    .scroll-indicator { animation: bounce 2s infinite; }
    @keyframes bounce { 0%, 20%, 50%, 80%, 100% { transform: translateY(0); } 40% { transform: translateY(-10px); } 60% { transform: translateY(-5px); } }
    .product-grid-item { position: relative; overflow: hidden; }
    .product-grid-item::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%); pointer-events: none; }
    .stat-card { background: linear-gradient(135deg, rgba(214,128,37,0.1) 0%, rgba(214,128,37,0.03) 100%); border: 1px solid rgba(214,128,37,0.15); }
    nav { transition: all 0.3s ease; }
    .nav-scrolled { background: rgba(26,26,46,0.98) !important; backdrop-filter: blur(20px); box-shadow: 0 4px 30px rgba(0,0,0,0.3); }
    .tab-active { border-bottom: 3px solid #d68025; color: #d68025; font-weight: 600; }
    .tab-inactive { border-bottom: 3px solid transparent; color: #6b7280; }
    .tab-inactive:hover { color: #d68025; border-bottom-color: #e9bc7d; }
    .partner-card { transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94); border: 2px solid transparent; }
    .partner-card:hover { border-color: #d68025; transform: translateY(-4px); }
  </style>
</head>
<body class="bg-white text-gray-900">

  <!-- Navigation -->
  <nav id="mainNav" class="fixed top-0 w-full z-50 bg-transparent">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 rounded-full gold-gradient flex items-center justify-center">
            <i class="fas fa-horse text-white text-lg"></i>
          </div>
          <div>
            <span class="font-display text-xl font-bold text-white tracking-wide">AMBERWAY</span>
            <span class="text-amber-400 text-xs block -mt-1 tracking-[0.2em] uppercase">Equine Solutions</span>
          </div>
        </div>
        <div class="hidden md:flex items-center space-x-8">
          <a href="#products" class="text-white/80 hover:text-amber-400 transition font-medium text-sm tracking-wide uppercase">Products</a>
          <a href="#reviews" class="text-white/80 hover:text-amber-400 transition font-medium text-sm tracking-wide uppercase">Reviews</a>
          <a href="#partners" class="text-white/80 hover:text-amber-400 transition font-medium text-sm tracking-wide uppercase">Partners</a>
          <a href="#contact" class="px-6 py-2.5 gold-gradient text-white rounded-full font-semibold text-sm hover:opacity-90 transition shadow-lg shadow-amber-500/25">Get A Quote</a>
        </div>
        <button id="mobileMenuBtn" class="md:hidden text-white text-2xl"><i class="fas fa-bars"></i></button>
      </div>
    </div>
    <!-- Mobile menu -->
    <div id="mobileMenu" class="hidden md:hidden bg-gray-900/95 backdrop-blur-lg border-t border-white/10">
      <div class="px-6 py-4 space-y-3">
        <a href="#products" class="block text-white/80 hover:text-amber-400 py-2">Products</a>
        <a href="#reviews" class="block text-white/80 hover:text-amber-400 py-2">Reviews</a>
        <a href="#partners" class="block text-white/80 hover:text-amber-400 py-2">Partners</a>
        <a href="#contact" class="block px-6 py-2.5 gold-gradient text-white rounded-full font-semibold text-sm text-center mt-3">Get A Quote</a>
      </div>
    </div>
  </nav>

  <!-- Hero Section -->
  <section class="hero-gradient hero-bg relative min-h-screen flex items-center overflow-hidden">
    <div class="absolute inset-0 opacity-20">
      <div class="absolute top-0 right-0 w-96 h-96 bg-amber-500 rounded-full blur-[150px]"></div>
      <div class="absolute bottom-0 left-0 w-80 h-80 bg-amber-700 rounded-full blur-[120px]"></div>
    </div>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-32">
      <div class="max-w-3xl">
        <div class="inline-flex items-center space-x-2 px-4 py-2 rounded-full partner-badge mb-8">
          <i class="fas fa-award text-amber-400 text-sm"></i>
          <span class="text-amber-200 text-sm font-medium">Trusted by 2,000+ Equestrian Facilities Nationwide</span>
        </div>
        <h1 class="font-display text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
          Everything for the Barn,
          <span class="text-transparent bg-clip-text gold-gradient">But the Barn.</span>
        </h1>
        <p class="text-xl text-gray-300 leading-relaxed mb-10 max-w-2xl">
          Premium equine products for private facilities, championship boarding operations, and world-class racing. From stall mattresses to arena footing — we outfit the finest barns in the country.
        </p>
        <div class="flex flex-col sm:flex-row gap-4">
          <a href="#products" class="px-8 py-4 gold-gradient text-white rounded-full font-semibold text-lg hover:opacity-90 transition shadow-lg shadow-amber-500/30 text-center">
            <i class="fas fa-th-large mr-2"></i>Browse Products
          </a>
          <a href="#contact" class="px-8 py-4 border-2 border-white/20 text-white rounded-full font-semibold text-lg hover:border-amber-400 hover:text-amber-400 transition text-center">
            <i class="fas fa-phone mr-2"></i>Talk to an Expert
          </a>
        </div>
      </div>
      <!-- Stats -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20">
        <div class="stat-card rounded-2xl p-5 text-center">
          <div class="text-3xl font-bold text-amber-400 font-display">25+</div>
          <div class="text-gray-400 text-sm mt-1">Years Experience</div>
        </div>
        <div class="stat-card rounded-2xl p-5 text-center">
          <div class="text-3xl font-bold text-amber-400 font-display">2,000+</div>
          <div class="text-gray-400 text-sm mt-1">Facilities Equipped</div>
        </div>
        <div class="stat-card rounded-2xl p-5 text-center">
          <div class="text-3xl font-bold text-amber-400 font-display">50+</div>
          <div class="text-gray-400 text-sm mt-1">Product Lines</div>
        </div>
        <div class="stat-card rounded-2xl p-5 text-center">
          <div class="text-3xl font-bold text-amber-400 font-display">98%</div>
          <div class="text-gray-400 text-sm mt-1">Client Satisfaction</div>
        </div>
      </div>
    </div>
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 scroll-indicator">
      <i class="fas fa-chevron-down text-amber-400/60 text-2xl"></i>
    </div>
  </section>

  <!-- Products Section -->
  <section id="products" class="py-24 bg-amber-50/30">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <span class="text-amber-600 font-semibold text-sm uppercase tracking-[0.2em]">Our Product Lines</span>
        <h2 class="font-display text-4xl md:text-5xl font-bold mt-3 text-gray-900">Premium Equine Products</h2>
        <p class="text-gray-500 mt-4 max-w-2xl mx-auto text-lg">Curated from the world's finest manufacturers. Every product we carry has been tested, proven, and trusted by top equestrian professionals.</p>
      </div>
      <!-- Product Category Tabs -->
      <div class="flex flex-wrap justify-center gap-2 mb-12 border-b border-gray-200 pb-0">
        <button onclick="filterProducts('all')" class="tab-active px-6 py-3 text-sm font-medium transition" id="tab-all">All Products</button>
        <button onclick="filterProducts('comfort')" class="tab-inactive px-6 py-3 text-sm font-medium transition" id="tab-comfort">Comfort & Flooring</button>
        <button onclick="filterProducts('stalls')" class="tab-inactive px-6 py-3 text-sm font-medium transition" id="tab-stalls">Stalls & Gates</button>
        <button onclick="filterProducts('arena')" class="tab-inactive px-6 py-3 text-sm font-medium transition" id="tab-arena">Arena & Footing</button>
        <button onclick="filterProducts('equipment')" class="tab-inactive px-6 py-3 text-sm font-medium transition" id="tab-equipment">Equipment</button>
        <button onclick="filterProducts('fencing')" class="tab-inactive px-6 py-3 text-sm font-medium transition" id="tab-fencing">Fencing & Safety</button>
      </div>
      <!-- Products Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8" id="productGrid">

        <!-- StableComfort -->
        <div class="card-hover bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 product-card" data-category="comfort">
          <div class="h-56 relative overflow-hidden">
            <img src="https://sspark.genspark.ai/cfimages?u1=yHmMnzMkpotlDr28zp786llzBoHe8fM7kPSShB1ZRyZ97cMsr%2BmXn4AbMXvwkXSPfYNVLPHbD16k8k%2BzwjkgwtQ9Fx3Mu6fNzt%2FLQ3MgKIGR0%2Fo9JzwZ&u2=%2F5m14PPKAEtp6Ilr&width=2560" alt="StableComfort Mattress" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#92400e,#451a03)'">
            <div class="img-overlay"></div>
            <div class="absolute bottom-4 left-4 img-card-content">
              <div class="text-amber-200 font-display text-lg font-semibold">StableComfort</div>
            </div>
            <div class="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full z-10">BESTSELLER</div>
          </div>
          <div class="p-6">
            <h3 class="font-display text-xl font-bold text-gray-900">StableComfort by Promat</h3>
            <p class="text-sm text-amber-600 font-medium mt-1">Premium Stall Mattress System</p>
            <p class="text-gray-500 mt-3 text-sm leading-relaxed">Orthopedic mattress system proven to reduce bedding costs by up to 75%. Provides superior joint support and comfort, reducing hock sores and promoting natural lying behavior.</p>
            <div class="flex flex-wrap gap-2 mt-4">
              <span class="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">Orthopedic</span>
              <span class="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">Saves Bedding</span>
              <span class="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">Easy Install</span>
            </div>
            <a href="#contact" class="mt-5 w-full py-3 bg-gray-900 text-white rounded-xl font-semibold text-sm hover:bg-amber-700 transition flex items-center justify-center gap-2">
              <i class="fas fa-info-circle"></i> Request Information
            </a>
          </div>
        </div>

        <!-- PaveSafe Pavers -->
        <div class="card-hover bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 product-card" data-category="comfort">
          <div class="h-56 relative overflow-hidden">
            <img src="https://sspark.genspark.ai/cfimages?u1=mt%2FR3c%2F4KHvB92JKobWiDp00A9N0ia6oeFEtRNlJ3PNotMyiXu9TSlMjoVh2ECplyH6b69B0cl%2BnMxskMFogvk4acbz%2FCk3RWKb2PLX6GPtfYX6DPW3CRCDrw0DdIk4YgPsel063MCCwht2WRTME&u2=dQVAiyRgQTtQo5LN&width=2560" alt="PaveSafe Rubber Pavers" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#7f1d1d,#450a0a)'">
            <div class="img-overlay"></div>
            <div class="absolute bottom-4 left-4 img-card-content">
              <div class="text-red-200 font-display text-lg font-semibold">PaveSafe</div>
            </div>
          </div>
          <div class="p-6">
            <h3 class="font-display text-xl font-bold text-gray-900">PaveSafe Rubber Pavers</h3>
            <p class="text-sm text-red-600 font-medium mt-1">Interlocking Equine Surfacing</p>
            <p class="text-gray-500 mt-3 text-sm leading-relaxed">Millions of sq. ft. installed at Churchill Downs, Keeneland, Santa Anita & more. 100% recycled rubber with superior slip resistance in wet and dry conditions.</p>
            <div class="flex flex-wrap gap-2 mt-4">
              <span class="px-3 py-1 bg-red-50 text-red-700 rounded-full text-xs font-medium">Slip-Resistant</span>
              <span class="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">Eco-Friendly</span>
              <span class="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">Shock Absorbing</span>
            </div>
            <a href="/pavesafe" class="mt-5 w-full py-3 bg-gray-900 text-white rounded-xl font-semibold text-sm hover:bg-red-800 transition flex items-center justify-center gap-2">
              <i class="fas fa-external-link-alt"></i> Visit PaveSafe
            </a>
          </div>
        </div>

        <!-- Stall Grid -->
        <div class="card-hover bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 product-card" data-category="comfort">
          <div class="h-56 relative overflow-hidden">
            <img src="https://sspark.genspark.ai/cfimages?u1=nQdXArqRsjCjbcO8D92GCN3t3TJazstdTV3JyCR3mtwZfZeRROm6Q%2Fr3EQ0CnUc1y5q3VRVyWiaPAeCbKcXun1W5oEBL2yYKsMuUDXAsVoNpG6%2F1x%2F0wdg2kcHxQqPX9fxNs&u2=ila0zO6SHVmm45bZ&width=2560" alt="Stall Grid System" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#1f2937,#030712)'">
            <div class="img-overlay"></div>
            <div class="absolute bottom-4 left-4 img-card-content">
              <div class="text-gray-200 font-display text-lg font-semibold">Stall Grid</div>
            </div>
          </div>
          <div class="p-6">
            <h3 class="font-display text-xl font-bold text-gray-900">Stall Grid System</h3>
            <p class="text-sm text-gray-600 font-medium mt-1">Interlocking Stall Base System</p>
            <p class="text-gray-500 mt-3 text-sm leading-relaxed">Engineered interlocking grid system that provides stable, level footing beneath bedding. Prevents digging, improves drainage, and extends mattress life dramatically.</p>
            <div class="flex flex-wrap gap-2 mt-4">
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">Drainage</span>
              <span class="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">Interlocking</span>
              <span class="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">Durable</span>
            </div>
            <a href="#contact" class="mt-5 w-full py-3 bg-gray-900 text-white rounded-xl font-semibold text-sm hover:bg-gray-700 transition flex items-center justify-center gap-2">
              <i class="fas fa-info-circle"></i> Request Information
            </a>
          </div>
        </div>

        <!-- Lucas Equine -->
        <div class="card-hover bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 product-card" data-category="stalls">
          <div class="h-56 relative overflow-hidden">
            <img src="https://sspark.genspark.ai/cfimages?u1=bcZvj%2BrJa7AicvIbV1vV1kCPCn9nEYzu5g3PRXduxMj2yLb5av8TxNPtxbVNs5iU%2BwGDZR5HNHuYiarlzCiAe91awOUlK%2FB5oNq6K7tT7T1wbXXzt2FK00yMThR6v280&u2=R7JCfja%2F8M655PfQ&width=2560" alt="Lucas Equine Horse Stalls" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#166534,#052e16)'">
            <div class="img-overlay"></div>
            <div class="absolute bottom-4 left-4 img-card-content">
              <div class="text-green-200 font-display text-lg font-semibold">Lucas Equine</div>
            </div>
            <div class="absolute top-4 right-4 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full z-10">PREMIUM</div>
          </div>
          <div class="p-6">
            <h3 class="font-display text-xl font-bold text-gray-900">Lucas Equine Stalls & Gates</h3>
            <p class="text-sm text-forest-600 font-medium mt-1">Custom Horse Stalls & Entry Systems</p>
            <p class="text-gray-500 mt-3 text-sm leading-relaxed">Handcrafted stalls and gates designed for safety, durability, and elegance. Custom configurations available for any barn layout with premium hardware and finishes.</p>
            <div class="flex flex-wrap gap-2 mt-4">
              <span class="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">Custom Built</span>
              <span class="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">Premium</span>
              <span class="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">Safety Rated</span>
            </div>
            <a href="#contact" class="mt-5 w-full py-3 bg-gray-900 text-white rounded-xl font-semibold text-sm hover:bg-forest-700 transition flex items-center justify-center gap-2">
              <i class="fas fa-info-circle"></i> Request Information
            </a>
          </div>
        </div>

        <!-- EquiLumination -->
        <div class="card-hover bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 product-card" data-category="equipment">
          <div class="h-56 relative overflow-hidden">
            <img src="https://sspark.genspark.ai/cfimages?u1=Alg%2BuhnP7c5xrzj8Hy42futpuBjkUAUeQz7ODcppjhyoPH%2BkizWImn%2BpvXa3XNCHk11pfHl%2F27J3kzxkA3n1Xv7714S3qshkXfEeRr9TCEqzoeyy8ogJCNUSAS%2FSsY2y3HuQiPgi&u2=dqifGNPiT4Uy%2BpKf&width=2560" alt="EquiLumination Barn Lighting" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#1e3a8a,#1e1b4b)'">
            <div class="img-overlay"></div>
            <div class="absolute bottom-4 left-4 img-card-content">
              <div class="text-blue-200 font-display text-lg font-semibold">EquiLumination</div>
            </div>
          </div>
          <div class="p-6">
            <h3 class="font-display text-xl font-bold text-gray-900">EquiLumination Lighting</h3>
            <p class="text-sm text-blue-600 font-medium mt-1">LED & Fluorescent Barn Lighting</p>
            <p class="text-gray-500 mt-3 text-sm leading-relaxed">The industry's most comprehensive equine lighting line. Specified by top architects and used by the best equestrian builders. Arenas, stalls, wash areas & more.</p>
            <div class="flex flex-wrap gap-2 mt-4">
              <span class="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">LED & Fluor.</span>
              <span class="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">Energy Saving</span>
              <span class="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-medium">Vapor Proof</span>
            </div>
            <a href="/equilumination" class="mt-5 w-full py-3 bg-gray-900 text-white rounded-xl font-semibold text-sm hover:bg-blue-800 transition flex items-center justify-center gap-2">
              <i class="fas fa-external-link-alt"></i> Visit EquiLumination
            </a>
          </div>
        </div>

        <!-- Cool Barns -->
        <div class="card-hover bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 product-card" data-category="equipment">
          <div class="h-56 relative overflow-hidden">
            <img src="https://sspark.genspark.ai/cfimages?u1=XbvNMdp77gFVNfPSEBXilU48TtpPyQak0xRVwFnVxueCNSbDM6EJs6llI6gHmzGMq7PKmPmBBvxCFlhtvCc5UfuUT1pDSRt2sqmYx4LScUCSPlXyCc%2Fgafrk34U%2Fao44qC%2BrFj3tVxYyBSbcXxi%2F6a5cXR3Ei4Ui8S3nd7O70dE8&u2=QzAX11AJV1jQWrP%2F&width=2560" alt="Cool Barns Ventilation" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#155e75,#134e4a)'">
            <div class="img-overlay"></div>
            <div class="absolute bottom-4 left-4 img-card-content">
              <div class="text-cyan-200 font-display text-lg font-semibold">Cool Barns</div>
            </div>
          </div>
          <div class="p-6">
            <h3 class="font-display text-xl font-bold text-gray-900">Cool Barns Ventilation</h3>
            <p class="text-sm text-cyan-600 font-medium mt-1">Fans, Heating & Cooling Solutions</p>
            <p class="text-gray-500 mt-3 text-sm leading-relaxed">Quiet, low-energy fans and climate control for every barn configuration. Individual stall solutions, evaporative cooling, spot heating, and full barn ventilation systems.</p>
            <div class="flex flex-wrap gap-2 mt-4">
              <span class="px-3 py-1 bg-cyan-50 text-cyan-700 rounded-full text-xs font-medium">Low Energy</span>
              <span class="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">Quiet</span>
              <span class="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">Custom Solutions</span>
            </div>
            <a href="/coolbarns" class="mt-5 w-full py-3 bg-gray-900 text-white rounded-xl font-semibold text-sm hover:bg-teal-700 transition flex items-center justify-center gap-2">
              <i class="fas fa-external-link-alt"></i> Visit Cool Barns
            </a>
          </div>
        </div>

        <!-- Arena Footing -->
        <div class="card-hover bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 product-card" data-category="arena">
          <div class="h-56 relative overflow-hidden">
            <img src="https://images.unsplash.com/photo-1509114397022-ed747cca3f65?w=800&q=80" alt="Premium Arena Footing" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#854d0e,#422006)'">
            <div class="img-overlay"></div>
            <div class="absolute bottom-4 left-4 img-card-content">
              <div class="text-yellow-200 font-display text-lg font-semibold">Arena Footing</div>
            </div>
          </div>
          <div class="p-6">
            <h3 class="font-display text-xl font-bold text-gray-900">Premium Arena Footing</h3>
            <p class="text-sm text-yellow-700 font-medium mt-1">Professional Grade Arena Surfaces</p>
            <p class="text-gray-500 mt-3 text-sm leading-relaxed">Engineered footing solutions for dressage, jumping, and all-purpose arenas. Optimal cushion, stability, and drainage for peak performance and injury prevention.</p>
            <div class="flex flex-wrap gap-2 mt-4">
              <span class="px-3 py-1 bg-yellow-50 text-yellow-700 rounded-full text-xs font-medium">All Disciplines</span>
              <span class="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">Drainage</span>
              <span class="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">Low Dust</span>
            </div>
            <a href="#contact" class="mt-5 w-full py-3 bg-gray-900 text-white rounded-xl font-semibold text-sm hover:bg-yellow-800 transition flex items-center justify-center gap-2">
              <i class="fas fa-info-circle"></i> Request Information
            </a>
          </div>
        </div>

        <!-- HDPE Fencing -->
        <div class="card-hover bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 product-card" data-category="fencing">
          <div class="h-56 relative overflow-hidden">
            <img src="https://images.unsplash.com/photo-1606567595334-d39972c85dbe?w=800&q=80" alt="HDPE Fencing" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#166534,#052e16)'">
            <div class="img-overlay"></div>
            <div class="absolute bottom-4 left-4 img-card-content">
              <div class="text-emerald-200 font-display text-lg font-semibold">HDPE Fencing</div>
            </div>
          </div>
          <div class="p-6">
            <h3 class="font-display text-xl font-bold text-gray-900">HDPE Fencing</h3>
            <p class="text-sm text-emerald-600 font-medium mt-1">High-Density Polyethylene Fencing</p>
            <p class="text-gray-500 mt-3 text-sm leading-relaxed">Maintenance-free, UV-resistant fencing that won't splinter, rot, or crack. Safe flex-on-impact design protects horses while maintaining a classic equestrian aesthetic.</p>
            <div class="flex flex-wrap gap-2 mt-4">
              <span class="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-medium">Maintenance Free</span>
              <span class="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">UV Resistant</span>
              <span class="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">Flex-Safe</span>
            </div>
            <a href="#contact" class="mt-5 w-full py-3 bg-gray-900 text-white rounded-xl font-semibold text-sm hover:bg-emerald-700 transition flex items-center justify-center gap-2">
              <i class="fas fa-info-circle"></i> Request Information
            </a>
          </div>
        </div>

        <!-- Kraft Horse Walker -->
        <div class="card-hover bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 product-card" data-category="equipment">
          <div class="h-56 relative overflow-hidden">
            <img src="https://images.unsplash.com/photo-1534361960057-19889db9621e?w=800&q=80" alt="Kraft Horse Walker" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#5b21b6,#2e1065)'">
            <div class="img-overlay"></div>
            <div class="absolute bottom-4 left-4 img-card-content">
              <div class="text-violet-200 font-display text-lg font-semibold">Kraft</div>
            </div>
          </div>
          <div class="p-6">
            <h3 class="font-display text-xl font-bold text-gray-900">Kraft Horse Walkers</h3>
            <p class="text-sm text-violet-600 font-medium mt-1">Automated Exercise & Therapy</p>
            <p class="text-gray-500 mt-3 text-sm leading-relaxed">European-engineered horse walkers for consistent, controlled exercise. Variable speed, reverse direction capability, and remote operation for professional training programs.</p>
            <div class="flex flex-wrap gap-2 mt-4">
              <span class="px-3 py-1 bg-violet-50 text-violet-700 rounded-full text-xs font-medium">Automated</span>
              <span class="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">Variable Speed</span>
              <span class="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">Remote Control</span>
            </div>
            <a href="#contact" class="mt-5 w-full py-3 bg-gray-900 text-white rounded-xl font-semibold text-sm hover:bg-violet-700 transition flex items-center justify-center gap-2">
              <i class="fas fa-info-circle"></i> Request Information
            </a>
          </div>
        </div>

        <!-- Treadmills -->
        <div class="card-hover bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 product-card" data-category="equipment">
          <div class="h-56 relative overflow-hidden">
            <img src="https://images.unsplash.com/photo-1598974357801-cbca100e65d3?w=800&q=80" alt="Equine Treadmill" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#be123c,#4c0519)'">
            <div class="img-overlay"></div>
            <div class="absolute bottom-4 left-4 img-card-content">
              <div class="text-rose-200 font-display text-lg font-semibold">Treadmills</div>
            </div>
          </div>
          <div class="p-6">
            <h3 class="font-display text-xl font-bold text-gray-900">Equine Treadmills</h3>
            <p class="text-sm text-rose-600 font-medium mt-1">Professional Training Equipment</p>
            <p class="text-gray-500 mt-3 text-sm leading-relaxed">High-performance equine treadmills for conditioning, rehabilitation, and fitness programs. Incline capability, speed control, and safety features for professional use.</p>
            <div class="flex flex-wrap gap-2 mt-4">
              <span class="px-3 py-1 bg-rose-50 text-rose-700 rounded-full text-xs font-medium">Rehab</span>
              <span class="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">Conditioning</span>
              <span class="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">Incline</span>
            </div>
            <a href="#contact" class="mt-5 w-full py-3 bg-gray-900 text-white rounded-xl font-semibold text-sm hover:bg-rose-700 transition flex items-center justify-center gap-2">
              <i class="fas fa-info-circle"></i> Request Information
            </a>
          </div>
        </div>

        <!-- Therapeutic Solutions -->
        <div class="card-hover bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 product-card" data-category="equipment">
          <div class="h-56 relative overflow-hidden">
            <img src="https://images.pexels.com/photos/1730760/pexels-photo-1730760.jpeg?auto=compress&w=800" alt="Equine Therapeutic Solutions" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#0f766e,#042f2e)'">
            <div class="img-overlay"></div>
            <div class="absolute bottom-4 left-4 img-card-content">
              <div class="text-teal-200 font-display text-lg font-semibold">Therapy</div>
            </div>
          </div>
          <div class="p-6">
            <h3 class="font-display text-xl font-bold text-gray-900">Therapeutic Solutions</h3>
            <p class="text-sm text-teal-600 font-medium mt-1">Recovery & Wellness Equipment</p>
            <p class="text-gray-500 mt-3 text-sm leading-relaxed">Advanced therapeutic equipment including cold therapy systems, vibration platforms, and recovery tools designed to keep your horses performing at their peak.</p>
            <div class="flex flex-wrap gap-2 mt-4">
              <span class="px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-medium">Cold Therapy</span>
              <span class="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">Recovery</span>
              <span class="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">Performance</span>
            </div>
            <a href="#contact" class="mt-5 w-full py-3 bg-gray-900 text-white rounded-xl font-semibold text-sm hover:bg-teal-700 transition flex items-center justify-center gap-2">
              <i class="fas fa-info-circle"></i> Request Information
            </a>
          </div>
        </div>

        <!-- Fly Spray System -->
        <div class="card-hover bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 product-card" data-category="fencing">
          <div class="h-56 relative overflow-hidden">
            <img src="https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=800&q=80" alt="Automated Fly Spray System" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#4d7c0f,#1a2e05)'">
            <div class="img-overlay"></div>
            <div class="absolute bottom-4 left-4 img-card-content">
              <div class="text-lime-200 font-display text-lg font-semibold">Fly Control</div>
            </div>
          </div>
          <div class="p-6">
            <h3 class="font-display text-xl font-bold text-gray-900">Fly Spray Systems</h3>
            <p class="text-sm text-lime-700 font-medium mt-1">Automated Pest Control</p>
            <p class="text-gray-500 mt-3 text-sm leading-relaxed">Automated fly spray systems that keep your barn pest-free around the clock. Programmable timers, adjustable spray zones, and eco-friendly formulations available.</p>
            <div class="flex flex-wrap gap-2 mt-4">
              <span class="px-3 py-1 bg-lime-50 text-lime-700 rounded-full text-xs font-medium">Automated</span>
              <span class="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">Eco-Friendly</span>
              <span class="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">Programmable</span>
            </div>
            <a href="#contact" class="mt-5 w-full py-3 bg-gray-900 text-white rounded-xl font-semibold text-sm hover:bg-lime-800 transition flex items-center justify-center gap-2">
              <i class="fas fa-info-circle"></i> Request Information
            </a>
          </div>
        </div>

      </div>
    </div>
  </section>

  <!-- Reviews Section -->
  <section id="reviews" class="py-24 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <span class="text-amber-600 font-semibold text-sm uppercase tracking-[0.2em]">Client Testimonials</span>
        <h2 class="font-display text-4xl md:text-5xl font-bold mt-3 text-gray-900">Trusted by the Best</h2>
        <p class="text-gray-500 mt-4 max-w-2xl mx-auto text-lg">Hear from equestrian professionals, facility managers, and horse owners who trust Amberway for their barn needs.</p>
        <!-- Overall Rating -->
        <div class="flex items-center justify-center gap-3 mt-6">
          <div class="flex text-amber-400 text-2xl">
            <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
          </div>
          <span class="text-2xl font-bold text-gray-900">4.9</span>
          <span class="text-gray-400">|</span>
          <span class="text-gray-500">Based on 200+ verified reviews</span>
        </div>
      </div>
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6" id="reviewGrid">
        <!-- Reviews loaded dynamically -->
      </div>
    </div>
  </section>

  <!-- Trusted Partners / Sister Companies -->
  <section id="partners" class="py-24 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <span class="text-amber-600 font-semibold text-sm uppercase tracking-[0.2em]">Industry Partners</span>
        <h2 class="font-display text-4xl md:text-5xl font-bold mt-3 text-gray-900">Brands We Recommend</h2>
        <p class="text-gray-500 mt-4 max-w-2xl mx-auto text-lg">We work with leading equine specialists to ensure every aspect of your facility meets the highest standards.</p>
      </div>
      <div class="grid md:grid-cols-3 gap-8">
        <!-- Cool Barns -->
        <a href="/coolbarns" class="partner-card bg-white rounded-3xl p-8 shadow-sm text-center group">
          <div class="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center mb-6 group-hover:scale-110 transition">
            <i class="fas fa-fan text-white text-3xl"></i>
          </div>
          <h3 class="font-display text-xl font-bold text-gray-900">Cool Barns</h3>
          <p class="text-cyan-600 font-medium text-sm mt-1">Ventilation & Climate Specialists</p>
          <p class="text-gray-500 mt-3 text-sm leading-relaxed">Industry-leading barn fans, evaporative cooling, and heating solutions. Keep your horses cool, comfortable, and healthy year-round.</p>
          <div class="mt-5 text-amber-600 font-semibold text-sm group-hover:text-amber-700">
            Visit CoolBarns.com <i class="fas fa-arrow-right ml-1 group-hover:ml-2 transition-all"></i>
          </div>
        </a>
        <!-- EquiLumination -->
        <a href="/equilumination" class="partner-card bg-white rounded-3xl p-8 shadow-sm text-center group">
          <div class="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-6 group-hover:scale-110 transition">
            <i class="fas fa-lightbulb text-white text-3xl"></i>
          </div>
          <h3 class="font-display text-xl font-bold text-gray-900">EquiLumination</h3>
          <p class="text-blue-600 font-medium text-sm mt-1">Equine Lighting Experts</p>
          <p class="text-gray-500 mt-3 text-sm leading-relaxed">The most comprehensive equine lighting solutions on the market. LED and fluorescent fixtures designed specifically for horse facilities.</p>
          <div class="mt-5 text-amber-600 font-semibold text-sm group-hover:text-amber-700">
            Visit EquiLumination.com <i class="fas fa-arrow-right ml-1 group-hover:ml-2 transition-all"></i>
          </div>
        </a>
        <!-- PaveSafe -->
        <a href="/pavesafe" class="partner-card bg-white rounded-3xl p-8 shadow-sm text-center group">
          <div class="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center mb-6 group-hover:scale-110 transition">
            <i class="fas fa-border-all text-white text-3xl"></i>
          </div>
          <h3 class="font-display text-xl font-bold text-gray-900">PaveSafe Pavers</h3>
          <p class="text-red-600 font-medium text-sm mt-1">Premium Rubber Surfacing</p>
          <p class="text-gray-500 mt-3 text-sm leading-relaxed">Millions of sq. ft. installed at the world's top racetracks and equestrian facilities. 100% recycled rubber, unmatched slip resistance.</p>
          <div class="mt-5 text-amber-600 font-semibold text-sm group-hover:text-amber-700">
            Visit PaveSafePavers.com <i class="fas fa-arrow-right ml-1 group-hover:ml-2 transition-all"></i>
          </div>
        </a>
      </div>
    </div>
  </section>

  <!-- Design Center CTA -->
  <section class="py-24 hero-gradient relative overflow-hidden" style="background-image: linear-gradient(rgba(26,26,46,0.85), rgba(45,24,16,0.9)), url('https://sspark.genspark.ai/cfimages?u1=39f4BAN3fZwWcDbRzeKRpUOZlF%2BWSwWzjQi768uXx89FRAhe2MREdbk7ptyeD2CrnjPkf7wwFYsUwOgA7jrOzMwszef%2BdCvozQX3iDqZ%2BVG0DsWchXpOlgPFfdMrZMGjXnnqJ3wYo8za&u2=iR%2FFU6s1gZP5CNZo&width=2560'); background-size: cover; background-position: center;">
    <div class="absolute inset-0 opacity-10">
      <div class="absolute top-0 right-0 w-96 h-96 bg-amber-500 rounded-full blur-[150px]"></div>
    </div>
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
      <div class="inline-flex items-center space-x-2 px-4 py-2 rounded-full partner-badge mb-6">
        <i class="fas fa-map-marker-alt text-amber-400 text-sm"></i>
        <span class="text-amber-200 text-sm font-medium">Wellington, FL & Lexington, KY</span>
      </div>
      <h2 class="font-display text-4xl md:text-5xl font-bold text-white mb-6">Visit Our Design Centers</h2>
      <p class="text-xl text-gray-300 leading-relaxed mb-10 max-w-2xl mx-auto">Experience our products firsthand. Collaborate with our team, your contractor, and your architect to design the perfect barn or arena.</p>
      <a href="#contact" class="inline-block px-10 py-4 gold-gradient text-white rounded-full font-semibold text-lg hover:opacity-90 transition shadow-lg shadow-amber-500/30">
        <i class="fas fa-calendar-alt mr-2"></i>Schedule a Visit
      </a>
    </div>
  </section>

  <!-- Contact Section -->
  <section id="contact" class="py-24 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-2 gap-16">
        <div>
          <span class="text-amber-600 font-semibold text-sm uppercase tracking-[0.2em]">Get In Touch</span>
          <h2 class="font-display text-4xl font-bold mt-3 text-gray-900">Let's Build Your Dream Barn</h2>
          <p class="text-gray-500 mt-4 text-lg leading-relaxed">Whether you need a single product or a complete facility outfitting, our team is here to help. We work with you from conception to installation.</p>
          <div class="mt-10 space-y-6">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
                <i class="fas fa-phone text-amber-600"></i>
              </div>
              <div>
                <div class="font-semibold text-gray-900">Call Us</div>
                <div class="text-gray-500">(248) 431-1875</div>
                <div class="text-gray-400 text-sm">Available 7 days a week</div>
              </div>
            </div>
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
                <i class="fas fa-envelope text-amber-600"></i>
              </div>
              <div>
                <div class="font-semibold text-gray-900">Email</div>
                <div class="text-gray-500">info@amberwayequine.com</div>
              </div>
            </div>
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center shrink-0">
                <i class="fas fa-map-marker-alt text-amber-600"></i>
              </div>
              <div>
                <div class="font-semibold text-gray-900">Design Centers</div>
                <div class="text-gray-500">Wellington, FL | Lexington, KY</div>
                <div class="text-gray-400 text-sm">Plus horse shows across the country</div>
              </div>
            </div>
          </div>
        </div>
        <div class="bg-gray-50 rounded-3xl p-8">
          <form onsubmit="handleSubmit(event)" class="space-y-5">
            <div class="grid sm:grid-cols-2 gap-5">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                <input type="text" class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent" required>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                <input type="text" class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent" required>
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input type="email" class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent" required>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Phone</label>
              <input type="tel" class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Products of Interest</label>
              <select class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent">
                <option>Select a product category...</option>
                <option>StableComfort Mattresses</option>
                <option>PaveSafe Rubber Pavers</option>
                <option>Stall Grid Systems</option>
                <option>Lucas Equine Stalls & Gates</option>
                <option>Arena Footing</option>
                <option>EquiLumination Lighting</option>
                <option>Cool Barns Ventilation</option>
                <option>HDPE Fencing</option>
                <option>Kraft Horse Walkers</option>
                <option>Treadmills</option>
                <option>Therapeutic Solutions</option>
                <option>Fly Spray Systems</option>
                <option>Complete Facility Outfitting</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Message</label>
              <textarea rows="4" class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent" placeholder="Tell us about your project..."></textarea>
            </div>
            <button type="submit" class="w-full py-4 gold-gradient text-white rounded-xl font-semibold text-lg hover:opacity-90 transition shadow-lg shadow-amber-500/25">
              <i class="fas fa-paper-plane mr-2"></i>Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="bg-gray-900 text-white py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid md:grid-cols-4 gap-10">
        <div class="md:col-span-1">
          <div class="flex items-center space-x-3 mb-4">
            <div class="w-10 h-10 rounded-full gold-gradient flex items-center justify-center">
              <i class="fas fa-horse text-white text-lg"></i>
            </div>
            <div>
              <span class="font-display text-lg font-bold text-white">AMBERWAY</span>
              <span class="text-amber-400 text-xs block -mt-1">Equine Solutions</span>
            </div>
          </div>
          <p class="text-gray-400 text-sm leading-relaxed">Everything for the barn, but the barn. Premium equine products since 2000.</p>
        </div>
        <div>
          <h4 class="font-semibold text-white mb-4">Products</h4>
          <ul class="space-y-2 text-gray-400 text-sm">
            <li><a href="#products" class="hover:text-amber-400 transition">StableComfort</a></li>
            <li><a href="/pavesafe" class="hover:text-amber-400 transition">PaveSafe Pavers</a></li>
            <li><a href="#products" class="hover:text-amber-400 transition">Stall Grid</a></li>
            <li><a href="#products" class="hover:text-amber-400 transition">Lucas Equine Stalls</a></li>
            <li><a href="#products" class="hover:text-amber-400 transition">Arena Footing</a></li>
            <li><a href="#products" class="hover:text-amber-400 transition">HDPE Fencing</a></li>
          </ul>
        </div>
        <div>
          <h4 class="font-semibold text-white mb-4">Partner Brands</h4>
          <ul class="space-y-2 text-gray-400 text-sm">
            <li><a href="/coolbarns" class="hover:text-amber-400 transition">Cool Barns Ventilation</a></li>
            <li><a href="/equilumination" class="hover:text-amber-400 transition">EquiLumination Lighting</a></li>
            <li><a href="/pavesafe" class="hover:text-amber-400 transition">PaveSafe Pavers</a></li>
          </ul>
        </div>
        <div>
          <h4 class="font-semibold text-white mb-4">Contact</h4>
          <ul class="space-y-2 text-gray-400 text-sm">
            <li><i class="fas fa-phone mr-2 text-amber-500"></i>(248) 431-1875</li>
            <li><i class="fas fa-envelope mr-2 text-amber-500"></i>info@amberwayequine.com</li>
            <li><i class="fas fa-map-marker-alt mr-2 text-amber-500"></i>Wellington, FL</li>
            <li><i class="fas fa-map-marker-alt mr-2 text-amber-500"></i>Lexington, KY</li>
          </ul>
        </div>
      </div>
      <div class="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
        &copy; 2026 Amberway Equine Solutions. All rights reserved.
      </div>
    </div>
  </footer>

  <script>
    // Nav scroll effect
    window.addEventListener('scroll', () => {
      const nav = document.getElementById('mainNav');
      if (window.scrollY > 50) nav.classList.add('nav-scrolled');
      else nav.classList.remove('nav-scrolled');
    });

    // Mobile menu toggle
    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
      document.getElementById('mobileMenu').classList.toggle('hidden');
    });

    // Product filtering
    function filterProducts(category) {
      document.querySelectorAll('[id^="tab-"]').forEach(t => {
        t.className = t.id === 'tab-' + category ? 'tab-active px-6 py-3 text-sm font-medium transition' : 'tab-inactive px-6 py-3 text-sm font-medium transition';
      });
      document.querySelectorAll('.product-card').forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
          card.style.display = '';
          card.classList.add('fade-in');
        } else {
          card.style.display = 'none';
        }
      });
    }

    // Load reviews
    async function loadReviews() {
      try {
        const res = await fetch('/api/reviews/amberway');
        const reviews = await res.json();
        const grid = document.getElementById('reviewGrid');
        grid.innerHTML = reviews.map(r => \`
          <div class="review-card bg-gray-50 rounded-2xl p-6 border border-gray-100">
            <div class="flex items-center gap-1 mb-3">
              \${Array(5).fill(0).map((_, i) => \`<i class="fas fa-star text-\${i < r.rating ? 'amber-400' : 'gray-200'} text-sm"></i>\`).join('')}
              \${r.verified ? '<span class="ml-2 text-xs text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full"><i class="fas fa-check-circle mr-1"></i>Verified</span>' : ''}
            </div>
            <p class="text-gray-700 text-sm leading-relaxed mb-4">"\${r.text}"</p>
            <div class="flex items-center justify-between">
              <div>
                <div class="font-semibold text-gray-900 text-sm">\${r.name}</div>
                <div class="text-gray-400 text-xs">\${r.location}</div>
              </div>
              <div class="text-gray-300 text-xs">\${new Date(r.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</div>
            </div>
          </div>
        \`).join('');
      } catch (e) {
        console.error('Failed to load reviews:', e);
      }
    }

    // Form handler
    function handleSubmit(e) {
      e.preventDefault();
      const btn = e.target.querySelector('button[type="submit"]');
      btn.innerHTML = '<i class="fas fa-check-circle mr-2"></i>Message Sent!';
      btn.classList.remove('gold-gradient');
      btn.classList.add('bg-green-600');
      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-paper-plane mr-2"></i>Send Message';
        btn.classList.add('gold-gradient');
        btn.classList.remove('bg-green-600');
        e.target.reset();
      }, 3000);
    }

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(a.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        document.getElementById('mobileMenu').classList.add('hidden');
      });
    });

    // Init
    loadReviews();
  </script>
</body>
</html>`;
}

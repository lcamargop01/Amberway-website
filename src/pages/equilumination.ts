export function equiluminationPage(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" type="image/svg+xml" href="/static/favicon.svg">
  <title>EquiLumination | Premium Equine Lighting Solutions - LED & Fluorescent</title>
  <meta name="description" content="The most comprehensive equine lighting line on the market. LED and fluorescent fixtures designed specifically for horse facilities. Arena, barn, stall, and wet location lighting.">
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            lux: { 50:'#eef2ff', 100:'#e0e7ff', 200:'#c7d2fe', 300:'#a5b4fc', 400:'#818cf8', 500:'#6366f1', 600:'#4f46e5', 700:'#4338ca', 800:'#3730a3', 900:'#312e81' },
          }
        }
      }
    }
  </script>
  <style>
    * { font-family: 'DM Sans', sans-serif; }
    .font-heading { font-family: 'Space Grotesk', sans-serif; }
    .lux-hero { background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 40%, #0c4a6e 100%); }
    .lux-hero-img { position: relative; }
    .lux-hero-img::before { content: ''; position: absolute; inset: 0; background: url("https://sspark.genspark.ai/cfimages?u1=Alg%2BuhnP7c5xrzj8Hy42futpuBjkUAUeQz7ODcppjhyoPH%2BkizWImn%2BpvXa3XNCHk11pfHl%2F27J3kzxkA3n1Xv7714S3qshkXfEeRr9TCEqzoeyy8ogJCNUSAS%2FSsY2y3HuQiPgi&u2=dqifGNPiT4Uy%2BpKf&width=2560") center/cover no-repeat; opacity: 0.15; }
    .product-img { width: 100%; height: 100%; object-fit: cover; }
    .img-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.05) 60%); z-index: 1; }
    .lux-gradient { background: linear-gradient(135deg, #4f46e5 0%, #818cf8 100%); }
    .glass { backdrop-filter: blur(16px); background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); }
    .glow { box-shadow: 0 0 60px rgba(99,102,241,0.15); }
    .card-lift { transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
    .card-lift:hover { transform: translateY(-6px); box-shadow: 0 25px 60px rgba(0,0,0,0.12); }
    .light-pulse { animation: pulse-glow 3s ease-in-out infinite; }
    @keyframes pulse-glow { 0%, 100% { filter: brightness(1); box-shadow: 0 0 20px rgba(99,102,241,0.2); } 50% { filter: brightness(1.1); box-shadow: 0 0 40px rgba(99,102,241,0.4); } }
    .light-ray { position: absolute; width: 2px; height: 200px; background: linear-gradient(to bottom, rgba(255,255,200,0.6), transparent); transform-origin: top center; }
    nav.scrolled { background: rgba(15,23,42,0.95); backdrop-filter: blur(20px); box-shadow: 0 4px 30px rgba(0,0,0,0.3); }
  </style>
</head>
<body class="bg-white text-gray-900">

  <!-- Navigation -->
  <nav id="nav" class="fixed top-0 w-full z-50 transition-all duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 rounded-xl lux-gradient flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <i class="fas fa-lightbulb text-white text-xl"></i>
          </div>
          <div>
            <span class="font-heading text-xl font-bold text-white tracking-tight">EQUILUMINATION</span>
            <span class="text-indigo-300 text-[10px] block -mt-0.5 tracking-[0.15em] uppercase font-medium">Lighting Solutions</span>
          </div>
        </div>
        <div class="hidden md:flex items-center space-x-8">
          <a href="#fixtures" class="text-white/70 hover:text-indigo-300 transition font-medium text-sm">Fixtures</a>
          <a href="#applications" class="text-white/70 hover:text-indigo-300 transition font-medium text-sm">Applications</a>
          <a href="#reviews" class="text-white/70 hover:text-indigo-300 transition font-medium text-sm">Reviews</a>
          <a href="#contact" class="px-6 py-2.5 lux-gradient text-white rounded-full font-semibold text-sm hover:opacity-90 transition shadow-lg shadow-indigo-500/30">Design My Lighting</a>
        </div>
        <button id="mobBtn" class="md:hidden text-white text-2xl"><i class="fas fa-bars"></i></button>
      </div>
    </div>
    <div id="mobMenu" class="hidden md:hidden bg-slate-900/95 backdrop-blur-lg px-6 py-4 space-y-3 border-t border-white/10">
      <a href="#fixtures" class="block text-white/80 py-2">Fixtures</a>
      <a href="#applications" class="block text-white/80 py-2">Applications</a>
      <a href="#reviews" class="block text-white/80 py-2">Reviews</a>
      <a href="#contact" class="block px-6 py-2.5 lux-gradient text-white rounded-full text-sm text-center mt-3 font-semibold">Design My Lighting</a>
    </div>
  </nav>

  <!-- Hero -->
  <section class="lux-hero lux-hero-img min-h-screen flex items-center relative overflow-hidden">
    <div class="absolute inset-0">
      <div class="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500 rounded-full blur-[200px] opacity-15"></div>
      <div class="absolute bottom-0 right-0 w-72 h-72 bg-blue-500 rounded-full blur-[150px] opacity-10"></div>
      <!-- Light rays -->
      <div class="absolute top-0 left-1/3 light-ray" style="transform: rotate(15deg); opacity:0.1;"></div>
      <div class="absolute top-0 left-1/2 light-ray" style="transform: rotate(-5deg); opacity:0.15;"></div>
      <div class="absolute top-0 right-1/3 light-ray" style="transform: rotate(-15deg); opacity:0.1;"></div>
    </div>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-32">
      <div class="max-w-3xl mx-auto text-center">
        <div class="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass mb-8">
          <i class="fas fa-medal text-indigo-400 text-sm"></i>
          <span class="text-indigo-200 text-sm font-medium">Specified by the Industry's Top Architects</span>
        </div>
        <h1 class="font-heading text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
          Brilliant Light.
          <br><span class="text-transparent bg-clip-text lux-gradient">Safer Barns.</span>
        </h1>
        <p class="text-xl text-gray-300 leading-relaxed mb-10 max-w-2xl mx-auto">The most complete equine lighting line on the market. LED and fluorescent fixtures designed specifically for horse facilities — from arenas to wash stalls.</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#fixtures" class="px-8 py-4 lux-gradient text-white rounded-full font-semibold text-lg hover:opacity-90 transition shadow-lg shadow-indigo-500/30 text-center">
            <i class="fas fa-lightbulb mr-2"></i>Explore Fixtures
          </a>
          <a href="#contact" class="px-8 py-4 border-2 border-white/20 text-white rounded-full font-semibold text-lg hover:border-indigo-400 hover:text-indigo-300 transition text-center">
            <i class="fas fa-drafting-compass mr-2"></i>Lighting Design
          </a>
        </div>
        <!-- Trust badges -->
        <div class="flex flex-wrap justify-center gap-6 mt-16">
          <div class="glass rounded-xl px-5 py-3 flex items-center gap-3">
            <i class="fas fa-bolt text-yellow-400"></i>
            <span class="text-gray-300 text-sm">60% Energy Savings</span>
          </div>
          <div class="glass rounded-xl px-5 py-3 flex items-center gap-3">
            <i class="fas fa-shield-alt text-green-400"></i>
            <span class="text-gray-300 text-sm">Equine-Safe Design</span>
          </div>
          <div class="glass rounded-xl px-5 py-3 flex items-center gap-3">
            <i class="fas fa-tint-slash text-blue-400"></i>
            <span class="text-gray-300 text-sm">Vapor-Proof Options</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Fixtures -->
  <section id="fixtures" class="py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <span class="text-indigo-600 font-semibold text-sm uppercase tracking-[0.2em]">Our Fixture Lines</span>
        <h2 class="font-heading text-4xl md:text-5xl font-bold mt-3">Designed for Horses</h2>
        <p class="text-gray-500 mt-4 max-w-2xl mx-auto text-lg">Every fixture engineered for the unique demands of equestrian environments — moisture, dust, ammonia, and the safety of horses and handlers.</p>
      </div>
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- LED Arena High Bay -->
        <div class="card-lift bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
          <div class="h-52 relative overflow-hidden">
            <img src="https://sspark.genspark.ai/cfimages?u1=Alg%2BuhnP7c5xrzj8Hy42futpuBjkUAUeQz7ODcppjhyoPH%2BkizWImn%2BpvXa3XNCHk11pfHl%2F27J3kzxkA3n1Xv7714S3qshkXfEeRr9TCEqzoeyy8ogJCNUSAS%2FSsY2y3HuQiPgi&u2=dqifGNPiT4Uy%2BpKf&width=2560" alt="LED Arena High Bay Lighting" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#4338ca,#312e81)'">
            <div class="img-overlay"></div>
            <div class="absolute top-4 right-4 bg-indigo-400 text-white text-xs font-bold px-3 py-1 rounded-full z-10">LED</div>
          </div>
          <div class="p-6">
            <h3 class="font-heading text-xl font-bold">LED Arena High Bays</h3>
            <p class="text-indigo-600 text-sm font-medium mt-1">Indoor & Covered Arena Lighting</p>
            <p class="text-gray-500 text-sm mt-3 leading-relaxed">High-output LED fixtures producing even, shadow-free illumination. Perfect for dressage, jumping, and all-purpose arenas. Zero flicker technology.</p>
            <div class="flex flex-wrap gap-2 mt-4">
              <span class="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-medium">Zero Flicker</span>
              <span class="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">50K Hours</span>
            </div>
          </div>
        </div>
        <!-- Fluorescent High Bay -->
        <div class="card-lift bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
          <div class="h-52 relative overflow-hidden">
            <img src="https://sspark.genspark.ai/cfimages?u1=39f4BAN3fZwWcDbRzeKRpUOZlF%2BWSwWzjQi768uXx89FRAhe2MREdbk7ptyeD2CrnjPkf7wwFYsUwOgA7jrOzMwszef%2BdCvozQX3iDqZ%2BVG0DsWchXpOlgPFfdMrZMGjXnnqJ3wYo8za&u2=iR%2FFU6s1gZP5CNZo&width=2560" alt="Fluorescent High Bay Fixtures" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#2563eb,#1e3a8a)'">
            <div class="img-overlay"></div>
          </div>
          <div class="p-6">
            <h3 class="font-heading text-xl font-bold">Fluorescent High Bays</h3>
            <p class="text-blue-600 text-sm font-medium mt-1">Arena & Barn High Bay Fixtures</p>
            <p class="text-gray-500 text-sm mt-3 leading-relaxed">Industry-leading fluorescent high bay with GE ballasts and Miro reflectors. Superior alternative to metal halides at a fraction of the operating cost.</p>
            <div class="flex flex-wrap gap-2 mt-4">
              <span class="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">GE Ballasts</span>
              <span class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">Miro Reflectors</span>
            </div>
          </div>
        </div>
        <!-- Vapor-Proof -->
        <div class="card-lift bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
          <div class="h-52 relative overflow-hidden">
            <img src="https://sspark.genspark.ai/cfimages?u1=6dygGbYmhEB4DRifjGq%2F0y%2BkoZHIjcpEctDqCpI2nQLqrCQk0katFi6u7AIbcWydWvc4QokKozkiObvbeFaqvkRaENTyJgy51SFZMbh6X0SzvJfoFxNKq3Chf97rTJdCHEtvx6PfqDbjBbvjq0hm&u2=XEXgPUsiMPcFOwlD&width=2560" alt="Vapor-Proof LED Barn Fixtures" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#0284c7,#0c4a6e)'">
            <div class="img-overlay"></div>
            <div class="absolute top-4 right-4 bg-sky-400 text-white text-xs font-bold px-3 py-1 rounded-full z-10">WET RATED</div>
          </div>
          <div class="p-6">
            <h3 class="font-heading text-xl font-bold">Vapor-Proof Fixtures</h3>
            <p class="text-sky-600 text-sm font-medium mt-1">Wet Location Rated</p>
            <p class="text-gray-500 text-sm mt-3 leading-relaxed">Fully sealed with gasket to lock out moisture, dust, and dirt. Perfect for wash stalls, grooming areas, breeding sheds, and any area you power-wash.</p>
            <div class="flex flex-wrap gap-2 mt-4">
              <span class="px-3 py-1 bg-sky-50 text-sky-700 rounded-full text-xs font-medium">IP65 Sealed</span>
              <span class="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">Power-Wash Safe</span>
            </div>
          </div>
        </div>
        <!-- Stall Lights -->
        <div class="card-lift bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
          <div class="h-52 relative overflow-hidden">
            <img src="https://sspark.genspark.ai/cfimages?u1=CZhd7WZoxpmx7sKDDu%2Fs1AT2De8SbNIWSqrm0%2BAXDaQNLjuaTZIsIg08tB5sUKNNmzbOw7gVj7MFwgLsNz4DOToFq6EE7QVnk2A1qC6ApZaXZrCBwTqCGKHtt2jlcDF3QW%2FiMWNraxTihNp1TINEO2yWm5REOS02okYHqs7jUB127w%3D%3D&u2=FQIZ%2F2fYaZ4Hx7A4&width=2560" alt="Equine Stall Lighting" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#7c3aed,#4c1d95)'">
            <div class="img-overlay"></div>
          </div>
          <div class="p-6">
            <h3 class="font-heading text-xl font-bold">Stall Lighting</h3>
            <p class="text-violet-600 text-sm font-medium mt-1">Individual Stall Fixtures</p>
            <p class="text-gray-500 text-sm mt-3 leading-relaxed">Designed for optimal illumination in individual stalls. Even light distribution, dust-resistant housing, and easy-to-clean surfaces for daily maintenance.</p>
            <div class="flex flex-wrap gap-2 mt-4">
              <span class="px-3 py-1 bg-violet-50 text-violet-700 rounded-full text-xs font-medium">Dust Resistant</span>
              <span class="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">Easy Clean</span>
            </div>
          </div>
        </div>
        <!-- Aisle Lighting -->
        <div class="card-lift bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
          <div class="h-52 relative overflow-hidden">
            <img src="https://sspark.genspark.ai/cfimages?u1=qHsOqM8DGYE7STOFB7R1nyDz8mld9uGxLbBTvMEiF07PAPk6JgHl9S0x3YYTQ5IGfVe81YpjJc6S0Hp%2F3zctCsZckf1oKjb%2Fq3SqAff6JsFPABJGeAaA&u2=xE3tekpLAGWxb%2FkB&width=2560" alt="Barn Aisle Way Lighting" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#059669,#064e3b)'">
            <div class="img-overlay"></div>
          </div>
          <div class="p-6">
            <h3 class="font-heading text-xl font-bold">Aisle Way Lighting</h3>
            <p class="text-emerald-600 text-sm font-medium mt-1">Corridor & Barn Aisle Fixtures</p>
            <p class="text-gray-500 text-sm mt-3 leading-relaxed">Uniform light distribution for safe passage through barn aisles. Available in LED and fluorescent, with options for dimming and daylight sensors.</p>
            <div class="flex flex-wrap gap-2 mt-4">
              <span class="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-medium">Dimmable</span>
              <span class="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">Sensors</span>
            </div>
          </div>
        </div>
        <!-- LED Retrofit -->
        <div class="card-lift bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
          <div class="h-52 relative overflow-hidden">
            <img src="https://sspark.genspark.ai/cfimages?u1=5RZ2K9pNRnZ7FaSysYBwkoex4ynmjxgfzWpLw84pnEsYqsHrE9bZF09UdLysJQxj0Y7gcqqfX939QNUKiu0wj6REgpgITJlY5CiAVrYPjOLqR8EOK49dkmFU5EjYFzww7tLzA164dHJbfMmJ2dtnUUHghpFF%2BLtCjTv0aYVlib3yqxwXYQ%3D%3D&u2=AgP%2F2EYzlenSMWjG&width=2560" alt="LED Retrofit Kits for barns" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#d97706,#78350f)'">
            <div class="img-overlay"></div>
            <div class="absolute top-4 right-4 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full z-10">SAVE 60%</div>
          </div>
          <div class="p-6">
            <h3 class="font-heading text-xl font-bold">LED Retrofit Kits</h3>
            <p class="text-amber-600 text-sm font-medium mt-1">Upgrade Existing Fixtures</p>
            <p class="text-gray-500 text-sm mt-3 leading-relaxed">Convert existing fluorescent or metal halide fixtures to LED without full replacement. Dramatically reduce energy costs while improving light quality.</p>
            <div class="flex flex-wrap gap-2 mt-4">
              <span class="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">Easy Upgrade</span>
              <span class="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">Cost Saver</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Applications -->
  <section id="applications" class="py-24 bg-slate-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <span class="text-indigo-600 font-semibold text-sm uppercase tracking-[0.2em]">Applications</span>
        <h2 class="font-heading text-4xl font-bold mt-3">We Light Every Space</h2>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div class="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:border-indigo-200 transition hover:shadow-md">
          <i class="fas fa-warehouse text-indigo-500 text-3xl mb-3"></i>
          <div class="font-heading font-bold text-sm">Indoor Arenas</div>
        </div>
        <div class="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:border-indigo-200 transition hover:shadow-md">
          <i class="fas fa-door-open text-indigo-500 text-3xl mb-3"></i>
          <div class="font-heading font-bold text-sm">Stalls</div>
        </div>
        <div class="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:border-indigo-200 transition hover:shadow-md">
          <i class="fas fa-shower text-indigo-500 text-3xl mb-3"></i>
          <div class="font-heading font-bold text-sm">Wash Stalls</div>
        </div>
        <div class="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:border-indigo-200 transition hover:shadow-md">
          <i class="fas fa-cut text-indigo-500 text-3xl mb-3"></i>
          <div class="font-heading font-bold text-sm">Grooming Areas</div>
        </div>
        <div class="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:border-indigo-200 transition hover:shadow-md">
          <i class="fas fa-road text-indigo-500 text-3xl mb-3"></i>
          <div class="font-heading font-bold text-sm">Aisle Ways</div>
        </div>
        <div class="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:border-indigo-200 transition hover:shadow-md">
          <i class="fas fa-heartbeat text-indigo-500 text-3xl mb-3"></i>
          <div class="font-heading font-bold text-sm">Vet Clinics</div>
        </div>
        <div class="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:border-indigo-200 transition hover:shadow-md">
          <i class="fas fa-horse text-indigo-500 text-3xl mb-3"></i>
          <div class="font-heading font-bold text-sm">Breeding Sheds</div>
        </div>
        <div class="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:border-indigo-200 transition hover:shadow-md">
          <i class="fas fa-boxes text-indigo-500 text-3xl mb-3"></i>
          <div class="font-heading font-bold text-sm">Feed & Hay Storage</div>
        </div>
      </div>
    </div>
  </section>

  <!-- Why EquiLumination -->
  <section class="py-24 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <div class="order-2 lg:order-1">
          <div class="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-3xl overflow-hidden border border-indigo-100 glow">
            <img src="https://sspark.genspark.ai/cfimages?u1=C42ra%2B%2BsD1sqwhl4mjXJwPH6qrN4UMKQICg7U%2FkLYCPtD%2BIGrjfO4CqP379AY3pO5t2tN7fsu4B%2FPp7ShkO3lnHpM6oRAG5uAKQXe5NQWlLUmZ50GZTPriIDZJ91HKBNNw%2B14aJv1zfBz1Y%3D&u2=kk%2FtfsC1S1SeseFl&width=2560" alt="Lit indoor riding arena" class="w-full h-52 object-cover">
            <div class="p-8">
            <div class="grid grid-cols-2 gap-6">
              <div class="bg-white rounded-2xl p-6 text-center shadow-sm">
                <div class="text-3xl font-bold text-indigo-600 font-heading">1,500+</div>
                <div class="text-gray-500 text-sm mt-1">Facilities Lit</div>
              </div>
              <div class="bg-white rounded-2xl p-6 text-center shadow-sm">
                <div class="text-3xl font-bold text-indigo-600 font-heading">60%</div>
                <div class="text-gray-500 text-sm mt-1">Energy Reduction</div>
              </div>
              <div class="bg-white rounded-2xl p-6 text-center shadow-sm">
                <div class="text-3xl font-bold text-indigo-600 font-heading">50K</div>
                <div class="text-gray-500 text-sm mt-1">Hour LED Lifespan</div>
              </div>
              <div class="bg-white rounded-2xl p-6 text-center shadow-sm">
                <div class="text-3xl font-bold text-indigo-600 font-heading">#1</div>
                <div class="text-gray-500 text-sm mt-1">Architect Spec'd</div>
              </div>
            </div>
            </div>
          </div>
        </div>
        <div class="order-1 lg:order-2">
          <span class="text-indigo-600 font-semibold text-sm uppercase tracking-[0.2em]">Demand the Highest Quality</span>
          <h2 class="font-heading text-4xl font-bold mt-3">Why Choose EquiLumination</h2>
          <p class="text-gray-500 mt-4 text-lg leading-relaxed">We combine the latest innovative technology with the highest grade components to produce the most effective, safest, equine-friendly fixtures available.</p>
          <div class="mt-8 space-y-4">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center shrink-0"><i class="fas fa-microchip text-indigo-600 text-sm"></i></div>
              <div class="text-sm"><strong class="text-gray-900">GE Ballasts Standard</strong> — Proven reliability in demanding environments</div>
            </div>
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center shrink-0"><i class="fas fa-mirror text-indigo-600 text-sm"></i></div>
              <div class="text-sm"><strong class="text-gray-900">Miro Reflectors</strong> — Maximum light efficiency and distribution</div>
            </div>
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center shrink-0"><i class="fas fa-link text-indigo-600 text-sm"></i></div>
              <div class="text-sm"><strong class="text-gray-900">Metal Clips Standard</strong> — Secure mounting in all conditions</div>
            </div>
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center shrink-0"><i class="fas fa-horse text-indigo-600 text-sm"></i></div>
              <div class="text-sm"><strong class="text-gray-900">Equine-Specific Design</strong> — No harsh flicker, no UV distress</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Reviews -->
  <section id="reviews" class="py-24 bg-slate-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <span class="text-indigo-600 font-semibold text-sm uppercase tracking-[0.2em]">Testimonials</span>
        <h2 class="font-heading text-4xl font-bold mt-3">What Clients Say</h2>
        <div class="flex items-center justify-center gap-2 mt-4">
          <div class="flex text-amber-400"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div>
          <span class="font-bold text-gray-900">4.9</span>
          <span class="text-gray-400 text-sm">from 90+ reviews</span>
        </div>
      </div>
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6" id="reviewGrid"></div>
    </div>
  </section>

  <!-- Contact -->
  <section id="contact" class="py-24 lux-hero relative overflow-hidden" style="background-image: linear-gradient(rgba(15,23,42,0.88), rgba(30,27,75,0.92)), url('https://sspark.genspark.ai/cfimages?u1=C42ra%2B%2BsD1sqwhl4mjXJwPH6qrN4UMKQICg7U%2FkLYCPtD%2BIGrjfO4CqP379AY3pO5t2tN7fsu4B%2FPp7ShkO3lnHpM6oRAG5uAKQXe5NQWlLUmZ50GZTPriIDZJ91HKBNNw%2B14aJv1zfBz1Y%3D&u2=kk%2FtfsC1S1SeseFl&width=2560'); background-size: cover; background-position: center;">
    <div class="absolute inset-0 opacity-15">
      <div class="absolute top-0 left-1/2 w-80 h-80 bg-indigo-500 rounded-full blur-[150px]"></div>
    </div>
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="text-center mb-12">
        <h2 class="font-heading text-4xl font-bold text-white">Design Your Lighting Solution</h2>
        <p class="text-gray-300 mt-4 text-lg">Tell us about your facility and we'll create a custom lighting plan.</p>
      </div>
      <div class="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
        <form onsubmit="handleELSubmit(event)" class="space-y-5">
          <div class="grid sm:grid-cols-2 gap-5">
            <input type="text" placeholder="Your Name" class="w-full px-5 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400" required>
            <input type="email" placeholder="Email Address" class="w-full px-5 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400" required>
          </div>
          <div class="grid sm:grid-cols-2 gap-5">
            <input type="tel" placeholder="Phone Number" class="w-full px-5 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400">
            <select class="w-full px-5 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white/70 focus:outline-none focus:ring-2 focus:ring-indigo-400">
              <option value="" class="text-gray-900">Facility Type</option>
              <option value="arena" class="text-gray-900">Indoor Arena</option>
              <option value="barn" class="text-gray-900">Barn / Stalls</option>
              <option value="wash" class="text-gray-900">Wash / Grooming Area</option>
              <option value="breeding" class="text-gray-900">Breeding Shed</option>
              <option value="vet" class="text-gray-900">Veterinary Facility</option>
              <option value="complete" class="text-gray-900">Complete Facility</option>
            </select>
          </div>
          <textarea rows="4" placeholder="Describe your facility and lighting needs..." class="w-full px-5 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400"></textarea>
          <button type="submit" class="w-full py-4 lux-gradient text-white rounded-xl font-semibold text-lg hover:opacity-90 transition shadow-lg shadow-indigo-500/30">
            <i class="fas fa-paper-plane mr-2"></i>Request Lighting Design
          </button>
        </form>
      </div>
      <div class="text-center mt-8">
        <p class="text-gray-400">Call us: <a href="tel:2484311875" class="text-indigo-400 font-semibold">(248) 431-1875</a> | Email: <a href="mailto:info@equilumination.com" class="text-indigo-400 font-semibold">info@equilumination.com</a></p>
      </div>
    </div>
  </section>

  <!-- Also Recommended -->
  <section class="py-16 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-10">
        <span class="text-gray-400 text-sm font-medium uppercase tracking-widest">Also Recommended By Our Clients</span>
      </div>
      <div class="grid md:grid-cols-3 gap-6">
        <a href="/" class="flex items-center gap-4 p-5 bg-gray-50 rounded-2xl hover:bg-amber-50 transition group border border-gray-100">
          <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shrink-0"><i class="fas fa-horse text-white text-xl"></i></div>
          <div>
            <div class="font-heading font-bold text-gray-900 group-hover:text-amber-700">Amberway Equine</div>
            <div class="text-gray-400 text-xs">Complete Barn Solutions</div>
          </div>
          <i class="fas fa-arrow-right text-gray-300 ml-auto group-hover:text-amber-500 transition"></i>
        </a>
        <a href="/coolbarns" class="flex items-center gap-4 p-5 bg-gray-50 rounded-2xl hover:bg-cyan-50 transition group border border-gray-100">
          <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center shrink-0"><i class="fas fa-fan text-white text-xl"></i></div>
          <div>
            <div class="font-heading font-bold text-gray-900 group-hover:text-cyan-700">Cool Barns</div>
            <div class="text-gray-400 text-xs">Ventilation & Climate</div>
          </div>
          <i class="fas fa-arrow-right text-gray-300 ml-auto group-hover:text-cyan-500 transition"></i>
        </a>
        <a href="/pavesafe" class="flex items-center gap-4 p-5 bg-gray-50 rounded-2xl hover:bg-red-50 transition group border border-gray-100">
          <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center shrink-0"><i class="fas fa-border-all text-white text-xl"></i></div>
          <div>
            <div class="font-heading font-bold text-gray-900 group-hover:text-red-700">PaveSafe Pavers</div>
            <div class="text-gray-400 text-xs">Rubber Surfacing</div>
          </div>
          <i class="fas fa-arrow-right text-gray-300 ml-auto group-hover:text-red-500 transition"></i>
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
            <div class="w-9 h-9 rounded-lg lux-gradient flex items-center justify-center"><i class="fas fa-lightbulb text-white"></i></div>
            <span class="font-heading text-lg font-bold">EQUILUMINATION</span>
          </div>
          <p class="text-gray-400 text-sm">The most comprehensive equine lighting line on the market. Designed for horses. Specified by architects.</p>
        </div>
        <div>
          <h4 class="font-semibold mb-4">Fixtures</h4>
          <ul class="space-y-2 text-gray-400 text-sm">
            <li>LED Arena High Bays</li>
            <li>Fluorescent High Bays</li>
            <li>Vapor-Proof Fixtures</li>
            <li>Stall & Aisle Lighting</li>
            <li>LED Retrofit Kits</li>
          </ul>
        </div>
        <div>
          <h4 class="font-semibold mb-4">Contact</h4>
          <ul class="space-y-2 text-gray-400 text-sm">
            <li><i class="fas fa-phone mr-2 text-indigo-400"></i>(248) 431-1875</li>
            <li><i class="fas fa-envelope mr-2 text-indigo-400"></i>info@equilumination.com</li>
            <li><i class="fas fa-globe mr-2 text-indigo-400"></i>www.equilumination.com</li>
          </ul>
        </div>
      </div>
      <div class="border-t border-gray-800 mt-10 pt-8 text-center text-gray-500 text-sm">
        &copy; 2026 EquiLumination. All rights reserved.
      </div>
    </div>
  </footer>

  <script>
    window.addEventListener('scroll', () => { document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 50); });
    document.getElementById('mobBtn').addEventListener('click', () => { document.getElementById('mobMenu').classList.toggle('hidden'); });
    async function loadReviews() {
      try {
        const res = await fetch('/api/reviews/equilumination');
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
    function handleELSubmit(e) {
      e.preventDefault();
      const btn = e.target.querySelector('button[type="submit"]');
      btn.innerHTML = '<i class="fas fa-check-circle mr-2"></i>Request Sent!';
      btn.style.background = '#16a34a';
      setTimeout(() => { btn.innerHTML = '<i class="fas fa-paper-plane mr-2"></i>Request Lighting Design'; btn.style.background = ''; e.target.reset(); }, 3000);
    }
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', (e) => { e.preventDefault(); const t = document.querySelector(a.getAttribute('href')); if (t) t.scrollIntoView({ behavior: 'smooth' }); document.getElementById('mobMenu').classList.add('hidden'); });
    });
    loadReviews();
  </script>
</body>
</html>`;
}

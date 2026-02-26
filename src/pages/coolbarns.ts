export function coolBarnsPage(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" type="image/svg+xml" href="/static/favicon.svg">
  <title>Cool Barns | Equine Ventilation, Cooling & Heating Solutions</title>
  <meta name="description" content="Keep your horses cool and comfortable with premium barn fans, evaporative cooling, and heating solutions. Custom ventilation design for every facility.">
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            cool: { 50:'#ecfeff', 100:'#cffafe', 200:'#a5f3fc', 300:'#67e8f9', 400:'#22d3ee', 500:'#06b6d4', 600:'#0891b2', 700:'#0e7490', 800:'#155e75', 900:'#164e63' },
          }
        }
      }
    }
  </script>
  <style>
    * { font-family: 'Inter', sans-serif; }
    .font-heading { font-family: 'Poppins', sans-serif; }
    .cool-gradient { background: linear-gradient(135deg, #0e7490 0%, #164e63 100%); }
    .cool-hero { background: linear-gradient(135deg, #042f2e 0%, #134e4a 40%, #0c4a6e 100%); }
    .frost-glass { backdrop-filter: blur(12px); background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); }
    .card-lift { transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
    .card-lift:hover { transform: translateY(-6px); box-shadow: 0 20px 50px rgba(0,0,0,0.12); }
    .product-img { width: 100%; height: 100%; object-fit: cover; }
    .img-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.05) 60%); z-index: 1; }
    .fan-spin { animation: spin 8s linear infinite; }
    .fan-spin-fast:hover .fan-icon { animation: spin 1s linear infinite; }
    @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    .wave-bg { position: relative; overflow: hidden; }
    .wave-bg::before { content: ''; position: absolute; bottom: -2px; left: 0; right: 0; height: 80px; background: white; clip-path: ellipse(55% 100% at 50% 100%); z-index: 1; }
    nav.scrolled { background: rgba(4,47,46,0.95); backdrop-filter: blur(20px); box-shadow: 0 4px 30px rgba(0,0,0,0.2); }
    .review-slide { scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch; }
    .review-slide > * { scroll-snap-align: start; }
  </style>
</head>
<body class="bg-white text-gray-900">

  <!-- Navigation -->
  <nav id="nav" class="fixed top-0 w-full z-50 transition-all duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 rounded-xl bg-cyan-500 flex items-center justify-center">
            <i class="fas fa-fan text-white text-xl fan-spin"></i>
          </div>
          <div>
            <span class="font-heading text-xl font-bold text-white">COOL BARNS</span>
            <span class="text-cyan-300 text-[10px] block -mt-0.5 tracking-[0.15em] uppercase font-medium">Climate Solutions</span>
          </div>
        </div>
        <div class="hidden md:flex items-center space-x-8">
          <a href="#solutions" class="text-white/70 hover:text-cyan-300 transition font-medium text-sm">Solutions</a>
          <a href="#products" class="text-white/70 hover:text-cyan-300 transition font-medium text-sm">Products</a>
          <a href="#reviews" class="text-white/70 hover:text-cyan-300 transition font-medium text-sm">Reviews</a>
          <a href="#quote" class="px-6 py-2.5 bg-cyan-500 text-white rounded-full font-semibold text-sm hover:bg-cyan-400 transition shadow-lg shadow-cyan-500/30">Get A Quote</a>
        </div>
        <button id="mobBtn" class="md:hidden text-white text-2xl"><i class="fas fa-bars"></i></button>
      </div>
    </div>
    <div id="mobMenu" class="hidden md:hidden bg-teal-900/95 backdrop-blur-lg px-6 py-4 space-y-3 border-t border-white/10">
      <a href="#solutions" class="block text-white/80 py-2">Solutions</a>
      <a href="#products" class="block text-white/80 py-2">Products</a>
      <a href="#reviews" class="block text-white/80 py-2">Reviews</a>
      <a href="#quote" class="block px-6 py-2.5 bg-cyan-500 text-white rounded-full text-sm text-center mt-3 font-semibold">Get A Quote</a>
    </div>
  </nav>

  <!-- Hero -->
  <section class="cool-hero wave-bg min-h-screen flex items-center relative" style="background-image: linear-gradient(rgba(4,47,46,0.82), rgba(14,116,144,0.75)), url('https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=1920&q=80'); background-size: cover; background-position: center;">
    <div class="absolute inset-0 opacity-20">
      <div class="absolute top-20 right-20 w-80 h-80 bg-cyan-500 rounded-full blur-[140px]"></div>
      <div class="absolute bottom-40 left-10 w-60 h-60 bg-teal-400 rounded-full blur-[100px]"></div>
    </div>
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-32">
      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div class="inline-flex items-center space-x-2 px-4 py-2 rounded-full frost-glass mb-8">
            <i class="fas fa-wind text-cyan-300 text-sm"></i>
            <span class="text-cyan-200 text-sm font-medium">Circulating Air is Healthy Air</span>
          </div>
          <h1 class="font-heading text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
            Keep Your Horses
            <span class="text-cyan-400">Cool & Healthy</span>
          </h1>
          <p class="text-xl text-gray-300 leading-relaxed mb-10">Quiet, energy-efficient ventilation solutions custom-designed for your barn. From single stall fans to complete climate control systems.</p>
          <div class="flex flex-col sm:flex-row gap-4">
            <a href="#quote" class="px-8 py-4 bg-cyan-500 text-white rounded-full font-semibold text-lg hover:bg-cyan-400 transition shadow-lg shadow-cyan-500/30 text-center">
              <i class="fas fa-wind mr-2"></i>Free Consultation
            </a>
            <a href="#solutions" class="px-8 py-4 border-2 border-white/20 text-white rounded-full font-semibold text-lg hover:border-cyan-400 hover:text-cyan-400 transition text-center">
              View Solutions
            </a>
          </div>
        </div>
        <div class="hidden lg:flex justify-center">
          <div class="relative">
            <div class="w-80 h-80 rounded-3xl overflow-hidden border-2 border-cyan-500/30 shadow-2xl shadow-cyan-500/20">
              <img src="https://sspark.genspark.ai/cfimages?u1=pZ%2FmaGfjm1FqpH1DmfTu9AkSvbaU4YuLkwF4NaNHkhup4u3%2FHr%2FHDo8yTHzUnkVaRoy%2B7bUqLWFCE5j1Ahp4SqzSTOhZe%2BlVKNfHsDBUQNlDnz%2BeaIOlcJL8ZmtkCQUxb9o8pTDx8QqxL1GMISeXzhpJdg%2BMFcDfsEcuOzWt&u2=KIExkTEs%2BMwTuqNS&width=2560" alt="Barn stall cooling fan" class="w-full h-full object-cover">
            </div>
            <div class="absolute -top-2 -right-2 frost-glass rounded-2xl px-4 py-3">
              <div class="text-cyan-300 text-xs font-medium">Energy Savings</div>
              <div class="text-white font-bold text-lg">Up to 60%</div>
            </div>
            <div class="absolute -bottom-2 -left-4 frost-glass rounded-2xl px-4 py-3">
              <div class="text-cyan-300 text-xs font-medium">Noise Level</div>
              <div class="text-white font-bold text-lg">Ultra Quiet</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Solutions -->
  <section id="solutions" class="py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <span class="text-cyan-600 font-semibold text-sm uppercase tracking-[0.2em]">Custom Solutions</span>
        <h2 class="font-heading text-4xl md:text-5xl font-bold mt-3">Every Horse is Different</h2>
        <p class="text-gray-500 mt-4 max-w-2xl mx-auto text-lg">Individual horses have unique needs. We design custom ventilation, cooling, and heating solutions tailored to each horse and each barn.</p>
      </div>
      <div class="grid md:grid-cols-3 gap-8">
        <div class="card-lift bg-gradient-to-br from-cyan-50 to-teal-50 rounded-3xl overflow-hidden border border-cyan-100">
          <img src="https://sspark.genspark.ai/cfimages?u1=3Dl0lB%2FplYcQPVZ8koeYRuA0zTdVtheu06mdYWBI3b%2BI26MY8e%2F2NVNUTn%2Bfzn9IIx12JDdcbXvSotvUw97kvcd5gf4iVoO02gxXL9zGI4BpQaCeiCbZVV5C1aDffsXZvA53RDMv%2FcmK&u2=1wnfMfIkrSR7yPL0&width=2560" alt="Barn mechanical ventilation system" class="w-full h-44 object-cover">
          <div class="p-8 pt-6">
          <h3 class="font-heading text-xl font-bold text-gray-900">Air Circulation</h3>
          <p class="text-gray-500 mt-3 text-sm leading-relaxed">Maximum airflow stall fans, overhead barn fans, and directional circulation systems. Keep air moving without creating drafts that stress horses.</p>
          <ul class="mt-5 space-y-2">
            <li class="flex items-center gap-2 text-sm text-gray-600"><i class="fas fa-check text-cyan-500 text-xs"></i> 12" & 18" Stall Fans</li>
            <li class="flex items-center gap-2 text-sm text-gray-600"><i class="fas fa-check text-cyan-500 text-xs"></i> HVLS Overhead Fans</li>
            <li class="flex items-center gap-2 text-sm text-gray-600"><i class="fas fa-check text-cyan-500 text-xs"></i> Directional Systems</li>
          </ul>
          </div>
        </div>
        <div class="card-lift bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl overflow-hidden border border-blue-100">
          <img src="https://sspark.genspark.ai/cfimages?u1=XbvNMdp77gFVNfPSEBXilU48TtpPyQak0xRVwFnVxueCNSbDM6EJs6llI6gHmzGMq7PKmPmBBvxCFlhtvCc5UfuUT1pDSRt2sqmYx4LScUCSPlXyCc%2Fgafrk34U%2Fao44qC%2BrFj3tVxYyBSbcXxi%2F6a5cXR3Ei4Ui8S3nd7O70dE8&u2=QzAX11AJV1jQWrP%2F&width=2560" alt="Well-ventilated horse barn" class="w-full h-44 object-cover">
          <div class="p-8 pt-6">
          <h3 class="font-heading text-xl font-bold text-gray-900">Cooling Solutions</h3>
          <p class="text-gray-500 mt-3 text-sm leading-relaxed">Evaporative cooling, misting systems, and spot cooling for hot climates. Reduce barn temperatures by up to 20 degrees naturally.</p>
          <ul class="mt-5 space-y-2">
            <li class="flex items-center gap-2 text-sm text-gray-600"><i class="fas fa-check text-blue-500 text-xs"></i> Evaporative Coolers</li>
            <li class="flex items-center gap-2 text-sm text-gray-600"><i class="fas fa-check text-blue-500 text-xs"></i> Misting Systems</li>
            <li class="flex items-center gap-2 text-sm text-gray-600"><i class="fas fa-check text-blue-500 text-xs"></i> Spot Cooling</li>
          </ul>
          </div>
        </div>
        <div class="card-lift bg-gradient-to-br from-orange-50 to-red-50 rounded-3xl overflow-hidden border border-orange-100">
          <img src="https://sspark.genspark.ai/cfimages?u1=InId2%2BiTn5CcOX52jXpF7GkUVU8JZDJigzADX9Ft928AyVJxEJ5cl%2Bh94q0JkkNeBgmXjxnrOx%2BPR1emAEM8YQWFfneKdYW%2Bs%2BkA8uSo%2FmZZ6vEsrB7oPxy4YL35hDWx7zVtga0s&u2=sf1oQw6NS4EdSLhU&width=2560" alt="Safe barn heating solutions" class="w-full h-44 object-cover">
          <div class="p-8 pt-6">
          <h3 class="font-heading text-xl font-bold text-gray-900">Heating Solutions</h3>
          <p class="text-gray-500 mt-3 text-sm leading-relaxed">Infrared heaters, radiant panels, and spot heating for winter comfort. Safe, horse-friendly warmth for stalls, wash areas, and grooming spaces.</p>
          <ul class="mt-5 space-y-2">
            <li class="flex items-center gap-2 text-sm text-gray-600"><i class="fas fa-check text-orange-500 text-xs"></i> Infrared Heaters</li>
            <li class="flex items-center gap-2 text-sm text-gray-600"><i class="fas fa-check text-orange-500 text-xs"></i> Radiant Panels</li>
            <li class="flex items-center gap-2 text-sm text-gray-600"><i class="fas fa-check text-orange-500 text-xs"></i> Spot Heating</li>
          </ul>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Products -->
  <section id="products" class="py-24 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <span class="text-cyan-600 font-semibold text-sm uppercase tracking-[0.2em]">Our Products</span>
        <h2 class="font-heading text-4xl md:text-5xl font-bold mt-3">Premium Equipment</h2>
      </div>
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="card-lift bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 fan-spin-fast">
          <div class="h-44 relative overflow-hidden bg-gradient-to-br from-cyan-700 to-teal-900">
            <img src="https://sspark.genspark.ai/cfimages?u1=YRxxDjxbSZvbCQHj5xVXOMOC1WFckOVMn3daKwhyQUNvcPhu%2BbVz4n2bpsbvAcDLz0xlMxKNTC%2BsKdS4BlTjLm4peGnCANw3hsHtH5Kgwg8q4qZSArrs0HkV&u2=SXVKN4AzOgz4w49p&width=2560" alt="12 inch Stall Fan" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#0e7490,#134e4a)'">
            <div class="img-overlay"></div>
          </div>
          <div class="p-5">
            <h3 class="font-heading font-bold text-gray-900">12" Stall Fan</h3>
            <p class="text-gray-400 text-xs mt-1">Individual Stall Circulation</p>
            <p class="text-gray-500 text-sm mt-2">Ultra-quiet, high-airflow fan designed for individual stall mounting. Low energy consumption.</p>
            <div class="flex items-center gap-1 mt-3 text-amber-400 text-xs">
              <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
              <span class="text-gray-400 ml-1">Bestseller</span>
            </div>
          </div>
        </div>
        <div class="card-lift bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 fan-spin-fast">
          <div class="h-44 relative overflow-hidden bg-gradient-to-br from-blue-700 to-blue-900">
            <img src="https://sspark.genspark.ai/cfimages?u1=Q2IJv5yNDHJF%2F9gtXYbvl56XD9knIE0GLvNE8DEZP2P7Zi0D5oSJ6F4fRjE%2BthdZSqZ7GPb6Iba38e4clK0umGU3XmKut0A%3D&u2=rx3k2SeZBWk18sYS&width=2560" alt="18 inch High-Flow Fan" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#1d4ed8,#1e3a5f)'">
            <div class="img-overlay"></div>
          </div>
          <div class="p-5">
            <h3 class="font-heading font-bold text-gray-900">18" High-Flow Fan</h3>
            <p class="text-gray-400 text-xs mt-1">Large Area Circulation</p>
            <p class="text-gray-500 text-sm mt-2">Heavy-duty fan for larger stalls, aisle ways, and open barn areas. Maximum airflow with whisper-quiet operation.</p>
            <div class="flex items-center gap-1 mt-3 text-amber-400 text-xs">
              <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star-half-alt"></i>
              <span class="text-gray-400 ml-1">Popular</span>
            </div>
          </div>
        </div>
        <div class="card-lift bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
          <div class="h-44 relative overflow-hidden bg-gradient-to-br from-green-700 to-green-900">
            <img src="https://sspark.genspark.ai/cfimages?u1=IZ7OoosBdYip%2FfnN3TmVhVjgCDByS3%2FzxWNUn8uKP9V5hHeMkiVJ7pFcVmXNTmwnORRzhxTVuXD1s6u88enUmIyCFUe62NzdoMXVvJtRVFPYVAhWcYEa%2Fy69MM2bRkHN%2BWV%2BrlvLdRuRSsu0wHS6qR4H7jTmffuvg3mYjyePrCWXqNJ%2F2xbkr44m9GM%3D&u2=lrS3oJLZNZnfDoHU&width=2560" alt="Equine Evaporative Cooler" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#15803d,#14532d)'">
            <div class="img-overlay"></div>
          </div>
          <div class="p-5">
            <h3 class="font-heading font-bold text-gray-900">Evaporative Cooler</h3>
            <p class="text-gray-400 text-xs mt-1">Natural Cooling System</p>
            <p class="text-gray-500 text-sm mt-2">Eco-friendly evaporative cooling drops temperatures up to 20°F. Perfect for hot, dry climates.</p>
            <div class="flex items-center gap-1 mt-3 text-green-500 text-xs">
              <i class="fas fa-leaf"></i>
              <span class="text-gray-400 ml-1">Eco-Friendly</span>
            </div>
          </div>
        </div>
        <div class="card-lift bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
          <div class="h-44 relative overflow-hidden bg-gradient-to-br from-orange-700 to-orange-900">
            <img src="https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=600&q=80" alt="Horse barn with climate control" class="product-img" onerror="this.parentElement.style.background='linear-gradient(135deg,#c2410c,#7c2d12)'">
            <div class="img-overlay"></div>
          </div>
          <div class="p-5">
            <h3 class="font-heading font-bold text-gray-900">Infrared Heater</h3>
            <p class="text-gray-400 text-xs mt-1">Safe Spot Heating</p>
            <p class="text-gray-500 text-sm mt-2">Horse-safe infrared heating for stalls, wash areas, and grooming spaces. No open flame, no exposed elements.</p>
            <div class="flex items-center gap-1 mt-3 text-amber-400 text-xs">
              <i class="fas fa-shield-alt"></i>
              <span class="text-gray-400 ml-1">Horse-Safe</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Why Cool Barns -->
  <section class="py-24 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span class="text-cyan-600 font-semibold text-sm uppercase tracking-[0.2em]">Why Cool Barns</span>
          <h2 class="font-heading text-4xl font-bold mt-3">Healthy Air, Happy Horses</h2>
          <p class="text-gray-500 mt-4 text-lg leading-relaxed">Fresh, well-circulated air is crucial to equine well-being and performance. Poor ventilation leads to respiratory issues, dust accumulation, and heat stress.</p>
          <div class="mt-8 space-y-4">
            <div class="flex items-start gap-4 p-4 bg-cyan-50/50 rounded-xl">
              <div class="w-10 h-10 rounded-lg bg-cyan-100 flex items-center justify-center shrink-0"><i class="fas fa-volume-mute text-cyan-600"></i></div>
              <div>
                <div class="font-semibold text-gray-900 text-sm">Ultra-Quiet Operation</div>
                <div class="text-gray-500 text-sm">Won't startle even the most sensitive horses</div>
              </div>
            </div>
            <div class="flex items-start gap-4 p-4 bg-green-50/50 rounded-xl">
              <div class="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center shrink-0"><i class="fas fa-bolt text-green-600"></i></div>
              <div>
                <div class="font-semibold text-gray-900 text-sm">Low Energy Consumption</div>
                <div class="text-gray-500 text-sm">Maximum airflow with minimum power draw</div>
              </div>
            </div>
            <div class="flex items-start gap-4 p-4 bg-amber-50/50 rounded-xl">
              <div class="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center shrink-0"><i class="fas fa-drafting-compass text-amber-600"></i></div>
              <div>
                <div class="font-semibold text-gray-900 text-sm">Custom Design</div>
                <div class="text-gray-500 text-sm">Every solution tailored to your specific barn layout</div>
              </div>
            </div>
            <div class="flex items-start gap-4 p-4 bg-blue-50/50 rounded-xl">
              <div class="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center shrink-0"><i class="fas fa-lungs text-blue-600"></i></div>
              <div>
                <div class="font-semibold text-gray-900 text-sm">Vet Recommended</div>
                <div class="text-gray-500 text-sm">Reduces respiratory issues and heat stress</div>
              </div>
            </div>
          </div>
        </div>
        <div class="bg-gradient-to-br from-cyan-50 to-teal-50 rounded-3xl p-12 text-center border border-cyan-100">
          <img src="https://thehorse.com/wp-content/uploads/2022/09/iStock-524384104-900x600.jpg" alt="Well-ventilated barn interior" class="w-full h-48 object-cover rounded-2xl mb-8">
          <div class="grid grid-cols-2 gap-6">
            <div class="bg-white rounded-2xl p-5 shadow-sm">
              <div class="text-3xl font-bold text-cyan-600 font-heading">500+</div>
              <div class="text-gray-500 text-sm mt-1">Barns Equipped</div>
            </div>
            <div class="bg-white rounded-2xl p-5 shadow-sm">
              <div class="text-3xl font-bold text-cyan-600 font-heading">60%</div>
              <div class="text-gray-500 text-sm mt-1">Energy Savings</div>
            </div>
            <div class="bg-white rounded-2xl p-5 shadow-sm">
              <div class="text-3xl font-bold text-cyan-600 font-heading">20°F</div>
              <div class="text-gray-500 text-sm mt-1">Temperature Drop</div>
            </div>
            <div class="bg-white rounded-2xl p-5 shadow-sm">
              <div class="text-3xl font-bold text-cyan-600 font-heading">97%</div>
              <div class="text-gray-500 text-sm mt-1">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Reviews -->
  <section id="reviews" class="py-24 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <span class="text-cyan-600 font-semibold text-sm uppercase tracking-[0.2em]">Testimonials</span>
        <h2 class="font-heading text-4xl font-bold mt-3">What Our Clients Say</h2>
        <div class="flex items-center justify-center gap-2 mt-4">
          <div class="flex text-amber-400"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div>
          <span class="font-bold text-gray-900">4.8</span>
          <span class="text-gray-400 text-sm">from 120+ reviews</span>
        </div>
      </div>
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6" id="reviewGrid"></div>
    </div>
  </section>

  <!-- Contact/Quote -->
  <section id="quote" class="py-24 cool-hero relative overflow-hidden">
    <div class="absolute inset-0 opacity-15">
      <div class="absolute top-0 right-0 w-80 h-80 bg-cyan-500 rounded-full blur-[140px]"></div>
    </div>
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="text-center mb-12">
        <h2 class="font-heading text-4xl font-bold text-white">Get Your Free Consultation</h2>
        <p class="text-gray-300 mt-4 text-lg">Tell us about your barn and we'll design the perfect ventilation solution.</p>
      </div>
      <div class="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
        <form onsubmit="handleCBSubmit(event)" class="space-y-5">
          <div class="grid sm:grid-cols-2 gap-5">
            <input type="text" placeholder="Your Name" class="w-full px-5 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-400" required>
            <input type="email" placeholder="Email Address" class="w-full px-5 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-400" required>
          </div>
          <div class="grid sm:grid-cols-2 gap-5">
            <input type="tel" placeholder="Phone Number" class="w-full px-5 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-400">
            <select class="w-full px-5 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white/70 focus:outline-none focus:ring-2 focus:ring-cyan-400">
              <option value="" class="text-gray-900">Number of Stalls</option>
              <option value="1-10" class="text-gray-900">1-10 Stalls</option>
              <option value="11-24" class="text-gray-900">11-24 Stalls</option>
              <option value="25-50" class="text-gray-900">25-50 Stalls</option>
              <option value="50+" class="text-gray-900">50+ Stalls</option>
            </select>
          </div>
          <textarea rows="4" placeholder="Tell us about your barn and ventilation needs..." class="w-full px-5 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-400"></textarea>
          <button type="submit" class="w-full py-4 bg-cyan-500 text-white rounded-xl font-semibold text-lg hover:bg-cyan-400 transition shadow-lg shadow-cyan-500/30">
            <i class="fas fa-paper-plane mr-2"></i>Request Free Quote
          </button>
        </form>
      </div>
      <div class="text-center mt-8">
        <p class="text-gray-400">Or call us directly: <a href="tel:2484311875" class="text-cyan-400 font-semibold">(248) 431-1875</a></p>
        <p class="text-gray-500 text-sm mt-2">Available 7 days a week</p>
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
          <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shrink-0">
            <i class="fas fa-horse text-white text-xl"></i>
          </div>
          <div>
            <div class="font-heading font-bold text-gray-900 group-hover:text-amber-700 transition">Amberway Equine</div>
            <div class="text-gray-400 text-xs">Complete Barn Solutions</div>
          </div>
          <i class="fas fa-arrow-right text-gray-300 ml-auto group-hover:text-amber-500 transition"></i>
        </a>
        <a href="/equilumination" class="flex items-center gap-4 p-5 bg-gray-50 rounded-2xl hover:bg-blue-50 transition group border border-gray-100">
          <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shrink-0">
            <i class="fas fa-lightbulb text-white text-xl"></i>
          </div>
          <div>
            <div class="font-heading font-bold text-gray-900 group-hover:text-blue-700 transition">EquiLumination</div>
            <div class="text-gray-400 text-xs">Equine Lighting</div>
          </div>
          <i class="fas fa-arrow-right text-gray-300 ml-auto group-hover:text-blue-500 transition"></i>
        </a>
        <a href="/pavesafe" class="flex items-center gap-4 p-5 bg-gray-50 rounded-2xl hover:bg-red-50 transition group border border-gray-100">
          <div class="w-14 h-14 rounded-xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center shrink-0">
            <i class="fas fa-border-all text-white text-xl"></i>
          </div>
          <div>
            <div class="font-heading font-bold text-gray-900 group-hover:text-red-700 transition">PaveSafe Pavers</div>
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
            <div class="w-9 h-9 rounded-lg bg-cyan-500 flex items-center justify-center"><i class="fas fa-fan text-white"></i></div>
            <span class="font-heading text-lg font-bold">COOL BARNS</span>
          </div>
          <p class="text-gray-400 text-sm">Circulating air is healthy air. Premium ventilation solutions for equestrian facilities.</p>
        </div>
        <div>
          <h4 class="font-semibold mb-4">Solutions</h4>
          <ul class="space-y-2 text-gray-400 text-sm">
            <li>Barn Fans & Circulation</li>
            <li>Evaporative Cooling</li>
            <li>Spot Heating & Infrared</li>
            <li>Complete Climate Systems</li>
          </ul>
        </div>
        <div>
          <h4 class="font-semibold mb-4">Contact</h4>
          <ul class="space-y-2 text-gray-400 text-sm">
            <li><i class="fas fa-phone mr-2 text-cyan-500"></i>(248) 431-1875</li>
            <li><i class="fas fa-envelope mr-2 text-cyan-500"></i>info@coolbarns.com</li>
            <li><i class="fas fa-globe mr-2 text-cyan-500"></i>www.coolbarns.com</li>
          </ul>
        </div>
      </div>
      <div class="border-t border-gray-800 mt-10 pt-8 text-center text-gray-500 text-sm">
        &copy; 2026 Cool Barns. All rights reserved.
      </div>
    </div>
  </footer>

  <script>
    window.addEventListener('scroll', () => {
      document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 50);
    });
    document.getElementById('mobBtn').addEventListener('click', () => {
      document.getElementById('mobMenu').classList.toggle('hidden');
    });
    async function loadReviews() {
      try {
        const res = await fetch('/api/reviews/coolbarns');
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
    function handleCBSubmit(e) {
      e.preventDefault();
      const btn = e.target.querySelector('button[type="submit"]');
      btn.innerHTML = '<i class="fas fa-check-circle mr-2"></i>Request Sent!';
      btn.classList.replace('bg-cyan-500', 'bg-green-600');
      setTimeout(() => { btn.innerHTML = '<i class="fas fa-paper-plane mr-2"></i>Request Free Quote'; btn.classList.replace('bg-green-600', 'bg-cyan-500'); e.target.reset(); }, 3000);
    }
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', (e) => { e.preventDefault(); const t = document.querySelector(a.getAttribute('href')); if (t) t.scrollIntoView({ behavior: 'smooth' }); document.getElementById('mobMenu').classList.add('hidden'); });
    });
    loadReviews();
  </script>
</body>
</html>`;
}

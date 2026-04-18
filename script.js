const ANIMALS = [
  {
    id: 'jaguar',
    name: 'Jaguar',
    scientificName: 'Panthera onca',
    description: 'The jaguar is the largest cat species in the Americas and the third-largest in the world. It is a powerful predator with a distinctive spotted coat.',
    images: [
      'https://images.unsplash.com/photo-1541414779316-956a5084c0d4?q=80&w=1200',
      'https://images.unsplash.com/photo-1579201123af6-6b2164436577?q=80&w=1200',
      'https://images.unsplash.com/photo-1629851759654-e74c5545a6c3?q=80&w=1200'
    ],
    location: 'Central & South America',
    status: 'Vulnerable',
    diet: 'Carnivore (Deer, peccaries, caimans, turtles)',
    habitat: 'Tropical rainforests, swamps, and grasslands',
    conservation: 'Protected through wildlife corridors and anti-poaching laws.'
  },
  {
    id: 'golden-tamarin',
    name: 'Golden Lion Tamarin',
    scientificName: 'Leontopithecus rosalia',
    description: 'A small New World monkey of the family Callitrichidae. It is native to the Atlantic coastal forests of Brazil and is famous for its vibrant orange-red coat.',
    images: [
      'https://images.unsplash.com/photo-1582260661125-9f5b80e55134?q=80&w=1200',
      'https://images.unsplash.com/photo-1517482813511-6677469a8421?q=80&w=1200',
      'https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=1200'
    ],
    location: 'Brazil (Atlantic Forest)',
    status: 'Endangered',
    diet: 'Omnivore (Fruits, insects, small lizards)',
    habitat: 'Lowland Atlantic coastal forests',
    conservation: 'Intensive captive breeding and reintroduction programs.'
  },
  {
    id: 'giant-panda',
    name: 'Giant Panda',
    scientificName: 'Ailuropoda melanoleuca',
    description: 'Characterized by its bold black-and-white coat and rotund body, the giant panda is a bear native to south central China. It primarily eats bamboo.',
    images: [
      'https://images.unsplash.com/photo-1564349683136-77e08bef1ef1?q=80&w=1200',
      'https://images.unsplash.com/photo-1598111953243-7fdf733158c4?q=80&w=1200',
      'https://images.unsplash.com/photo-1527118732049-c88155f51000?q=80&w=1200'
    ],
    location: 'Central China',
    status: 'Vulnerable',
    diet: 'Herbivore (Bamboo shoots and leaves)',
    habitat: 'Cool, wet bamboo forests in mountainous areas',
    conservation: 'Giant Panda National Park establishment and habitat restoration.'
  },
  {
    id: 'dodo',
    name: 'Dodo Bird',
    scientificName: 'Raphus cucullatus',
    description: 'The dodo was a flightless bird endemic to the island of Mauritius. It became extinct in the late 17th century after being discovered by sailors.',
    images: [
      'https://picsum.photos/seed/dodo-1/1200/800',
      'https://picsum.photos/seed/dodo-2/1200/800',
      'https://picsum.photos/seed/dodo-3/1200/800'
    ],
    location: 'Mauritius (Extinct)',
    status: 'Extinct',
    diet: 'Frugivore (Fallen fruits, seeds, bulbs)',
    habitat: 'Coastal plains and forests of Mauritius',
    conservation: 'No active effort (Extinct). Used as a symbol of human-induced extinction.'
  },
  {
    id: 'pink-dolphin',
    name: 'Pink River Dolphin',
    scientificName: 'Inia geoffrensis',
    description: 'Also known as the Boto, this is a species of toothed whale classified in the family Iniidae. They are known for their striking pink skin.',
    images: [
      'https://images.unsplash.com/photo-1589307304345-3103986eb493?q=80&w=1200',
      'https://images.unsplash.com/photo-1554629947-334ff61d85dc?q=80&w=1200',
      'https://images.unsplash.com/photo-1510340351717-380ff9ba4181?q=80&w=1200'
    ],
    location: 'Amazon & Orinoco Basins',
    status: 'Endangered',
    diet: 'Carnivore (Fish, turtles, crabs)',
    habitat: 'Freshwater rivers and flooded forests',
    conservation: 'Regulations on dam construction and mercury pollution control.'
  },
  {
    id: 'anomalocaris',
    name: 'Anomalocaris',
    scientificName: 'Anomalocaris canadensis',
    description: 'A terrifying prehistoric predator from the Cambrian period. It was one of the first giant predators on Earth, using its circular mouth and segmented arms to hunt.',
    images: [
      'https://picsum.photos/seed/anomalocaris-sky/1200/800',
      'https://picsum.photos/seed/fossils/1200/800',
      'https://picsum.photos/seed/primitive/1200/800'
    ],
    location: 'Ancient Oceans (Prehistoric)',
    status: 'Extinct',
    diet: 'Carnivore (Trilobites and soft-bodied prey)',
    habitat: 'Marine (Benthic and Pelagic zones)',
    conservation: 'Extinct for over 500 million years.'
  },
  {
    id: 'goliath-birdeater',
    name: 'Goliath Birdeater',
    scientificName: 'Theraphosa blondi',
    description: 'The largest spider in the world by mass and size. Despite its name, it rarely eats birds, but it is a formidable hunter of the rainforest floor.',
    images: [
      'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=1200',
      'https://images.unsplash.com/photo-1558980335-8e0c25ad7574?q=80&w=1200',
      'https://images.unsplash.com/photo-1582260661125-9f5b80e55134?q=80&w=1200'
    ],
    location: 'Northern South America',
    status: 'Common',
    diet: 'Carnivore (Insects, rodents, frogs, lizards)',
    habitat: 'Upland rainforests, living in deep burrows',
    conservation: 'Not currently endangered, but threatened by habitat loss.'
  }
];

const speak = (text) => {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.9;
  window.speechSynthesis.speak(utterance);
};

// State management
const carouselStates = {}; // {animalId: currentIndex}

function init() {
  const root = document.getElementById('root');
  if (!root) return;

  // Render Skeleton
  root.innerHTML = `
    <div class="min-h-screen pb-20 selection:bg-white selection:text-black shadow-2xl relative">
      <div id="modal-container"></div>
      
      <header class="relative h-[60vh] flex items-center justify-center overflow-hidden mb-20">
        <div class="absolute inset-0 z-0">
          <img 
            id="hero-image"
            src="https://images.unsplash.com/photo-1474511320723-9a56873867b5?q=80&w=2000" 
            class="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-[10000ms] scale-110"
            referrerpolicy="no-referrer"
          />
          <div class="absolute inset-0 bg-gradient-to-b from-transparent via-brand-950/80 to-brand-950"></div>
        </div>
        
        <div class="relative z-10 text-center max-w-4xl px-4">
          <div class="animate-fade-up">
            <span class="uppercase tracking-[0.3em] text-sm font-semibold mb-4 block text-white/60">
              English Presentation Project 
            </span>
            <h1 class="text-6xl md:text-8xl font-serif font-bold mb-6">
              Wild <span class="italic text-white/40">Wonders</span>
            </h1>
            <p class="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
              Explore the fascinating world of exotic and endangered species. 
              Improve your vocabulary while discovering nature's secrets.
            </p>
          </div>
        </div>
      </header>

      <main class="max-w-7xl mx-auto px-6 space-y-32" id="gallery-container"></main>

      <footer class="mt-40 pt-20 border-t border-white/5 bg-brand-900 px-6">
        <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 pb-20">
          <div class="space-y-4">
            <h4 class="text-2xl font-serif font-bold">Wild Wonders</h4>
            <p class="text-white/50 max-w-xs">
              A student project designed for English language studies and nature conservation awareness.
            </p>
          </div>
          <div class="space-y-4">
            <h5 class="font-semibold uppercase tracking-widest text-sm opacity-40">Categories</h5>
            <ul class="space-y-2 text-white/70">
              <li>Mammals</li>
              <li>Birds</li>
              <li>Marine Life</li>
              <li>Prehistoric</li>
            </ul>
          </div>
          <div class="space-y-4">
            <h5 class="font-semibold uppercase tracking-widest text-sm opacity-40">Interactive Features</h5>
            <p class="text-sm text-white/40">Voice synthesis, dynamic carousels, and detailed study modals.</p>
          </div>
        </div>
        <div class="max-w-7xl mx-auto py-8 border-t border-white/5 flex flex-col md:row items-center justify-between gap-4 text-white/30 text-xs text-center md:text-left">
          <p>© 2026 Wild Wonders Educational Project. Created for English Course.</p>
        </div>
      </footer>
    </div>
  `;

  renderGallery();
  
  // Hero Animation Trigger
  setTimeout(() => {
    const heroImage = document.getElementById('hero-image');
    if (heroImage) {
      heroImage.classList.remove('scale-110');
      heroImage.classList.add('scale-100');
    }
  }, 100);
}

function renderGallery() {
  const container = document.getElementById('gallery-container');
  if (!container) return;

  container.innerHTML = ANIMALS.map((animal, idx) => {
    carouselStates[animal.id] = 0;
    return `
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center opacity-0 transform translate-y-10 transition-all duration-1000 gallery-section" data-id="${animal.id}">
        <div class="lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-last' : ''}">
          <div class="relative w-full h-[400px] group overflow-hidden rounded-2xl carousel" id="carousel-${animal.id}">
            <img src="${animal.images[0]}" class="w-full h-full object-cover transition-opacity duration-700" id="img-${animal.id}" referrerpolicy="no-referrer">
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            
            <button class="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all opacity-0 group-hover:opacity-100 prev-btn" data-id="${animal.id}">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            
            <button class="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all opacity-0 group-hover:opacity-100 next-btn" data-id="${animal.id}">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </div>
        </div>
        
        <div class="lg:col-span-5 space-y-6">
          <div class="space-y-2">
            <div class="flex items-center gap-2 text-white/40 text-sm font-medium uppercase tracking-widest">
               ${animal.location}
            </div>
            <div class="flex items-center gap-4 group/name">
              <h3 class="text-4xl font-serif font-bold">${animal.name}</h3>
              <button onclick="window.speak('${animal.name}')" class="p-2 bg-white/5 hover:bg-white text-white hover:text-black rounded-lg transition-all opacity-40 group-hover/name:opacity-100">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L4.22 9.682a1 1 0 0 1-.708.293H2a1 1 0 0 0-1 1v2.05a1 1 0 0 0 1 1h1.512a1 1 0 0 1 .708.293l5.577 5.478a.705.705 0 0 0 1.203-.498z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
              </button>
            </div>
            <p class="text-xl italic text-white/50 font-serif">${animal.scientificName}</p>
          </div>

          <p class="text-lg text-white/70 leading-relaxed font-light">${animal.description}</p>

          <div class="pt-6 grid grid-cols-2 gap-4">
            <div class="p-4 glass-card">
              <p class="text-xs uppercase tracking-tighter opacity-50 mb-1">Vocabulary</p>
              <p class="text-sm font-medium">${getVocab(animal.id)}</p>
            </div>
            <div class="p-4 glass-card">
              <p class="text-xs uppercase tracking-tighter opacity-50 mb-1">Fun Fact</p>
              <p class="text-sm font-medium">${getFunFact(animal.id)}</p>
            </div>
          </div>

          <div class="pt-4">
            <button onclick="window.openModal('${animal.id}')" class="flex items-center gap-3 text-white/70 hover:text-white transition-all transform hover:translate-x-2">
              <span class="font-semibold uppercase tracking-widest text-sm">View Full Explorer</span>
              <div class="p-2 bg-white/5 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              </div>
            </button>
          </div>
        </div>
      </section>
    `;
  }).join('');

  setupCarouselInteractions();
  setupScrollAnimation();
}

function getVocab(id) {
  const vocabs = {
    jaguar: 'Apex predator',
    'golden-tamarin': 'Arboreal primate',
    'giant-panda': 'Bamboo diet',
    dodo: 'Endemic species',
    'pink-dolphin': 'Skilled echolocation',
    anomalocaris: 'Cambrian hunter',
    'goliath-birdeater': 'Arachnid power'
  };
  return vocabs[id] || 'Learning term';
}

function getFunFact(id) {
  const facts = {
    jaguar: 'Strongest bite force',
    'golden-tamarin': 'Twins are common',
    'giant-panda': 'Six fingers to hold bamboo',
    dodo: 'Related to pigeons',
    'pink-dolphin': 'Brains 40% larger than humans',
    anomalocaris: '360 degree vision',
    'goliath-birdeater': 'Leg span up to 30cm'
  };
  return facts[id] || 'Unique feature';
}

function setupCarouselInteractions() {
  document.querySelectorAll('.next-btn').forEach(btn => {
    btn.onclick = (e) => {
      const id = e.currentTarget.dataset.id;
      updateCarousel(id, 1);
    };
  });
  document.querySelectorAll('.prev-btn').forEach(btn => {
    btn.onclick = (e) => {
      const id = e.currentTarget.dataset.id;
      updateCarousel(id, -1);
    };
  });

  // Auto-slide
  ANIMALS.forEach(animal => {
    setInterval(() => {
      updateCarousel(animal.id, 1);
    }, 5000 + Math.random() * 2000);
  });
}

function updateCarousel(id, delta) {
  const animal = ANIMALS.find(a => a.id === id);
  if (!animal) return;
  
  carouselStates[id] = (carouselStates[id] + delta + animal.images.length) % animal.images.length;
  const img = document.getElementById(`img-${id}`);
  if (img) {
    img.style.opacity = '0';
    setTimeout(() => {
      img.src = animal.images[carouselStates[id]];
      img.style.opacity = '1';
    }, 300);
  }
}

function setupScrollAnimation() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('opacity-0', 'translate-y-10');
        entry.target.classList.add('opacity-100', 'translate-y-0');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.gallery-section').forEach(section => observer.observe(section));
}

// Global functions for inline handlers
window.speak = speak;
window.openModal = (id) => {
  const animal = ANIMALS.find(a => a.id === id);
  if (!animal) return;
  
  const modalContainer = document.getElementById('modal-container');
  modalContainer.innerHTML = `
    <div class="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-xl animate-fade-in" id="modal-backdrop">
      <div class="glass-card max-w-2xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar relative animate-scale-up" id="modal-content">
        <button onclick="window.closeModal()" class="absolute top-6 right-6 p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors z-10">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>

        <div class="p-8 space-y-8">
          <div class="flex items-start justify-between gap-4">
            <div class="space-y-2">
              <h2 class="text-4xl font-serif font-bold">${animal.name}</h2>
              <p class="text-lg italic text-white/50">${animal.scientificName}</p>
            </div>
            <button onclick="window.speak('${animal.name}')" class="p-4 bg-white/5 hover:bg-white text-white hover:text-black rounded-2xl transition-all shadow-xl">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4.702a.705.705 0 0 0-1.203-.498L4.22 9.682a1 1 0 0 1-.708.293H2a1 1 0 0 0-1 1v2.05a1 1 0 0 0 1 1h1.512a1 1 0 0 1 .708.293l5.577 5.478a.705.705 0 0 0 1.203-.498z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="space-y-4">
              <div class="space-y-1">
                <span class="text-[10px] uppercase tracking-widest text-white/40 font-bold flex items-center gap-2">Dietary Habits</span>
                <p class="text-white/80">${animal.diet}</p>
              </div>
              <div class="space-y-1">
                <span class="text-[10px] uppercase tracking-widest text-white/40 font-bold flex items-center gap-2">Habitat</span>
                <p class="text-white/80">${animal.habitat}</p>
              </div>
            </div>
            <div class="space-y-1">
              <span class="text-[10px] uppercase tracking-widest text-white/40 font-bold flex items-center gap-2">Conservation</span>
              <p class="text-white/80 leading-relaxed text-sm">${animal.conservation}</p>
            </div>
          </div>

          <div class="p-6 bg-white/5 rounded-2xl border border-white/10 italic text-white/70">
            "The ${animal.name.toLowerCase()} plays a vital role in its natural ecosystem. Its preservation is essential for biodiversity."
          </div>

          <div class="flex justify-end pt-4">
            <button onclick="window.closeModal()" class="px-8 py-3 bg-white text-black font-bold rounded-xl hover:bg-white/90 transition-all">Close</button>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.style.overflow = 'hidden';
};

window.closeModal = () => {
  const modalContainer = document.getElementById('modal-container');
  modalContainer.innerHTML = '';
  document.body.style.overflow = 'auto';
};

// Start
init();

import React, { useState } from 'react';
import { Search, Heart, MapPin, Star, Phone, Globe, Info, Filter } from 'lucide-react';

const SalonFinder = () => {
  const [searchLocation, setSearchLocation] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedContinent, setSelectedContinent] = useState('all');
  const [selectedSalonType, setSelectedSalonType] = useState('all');
  const [showInfo, setShowInfo] = useState(false);

  const salons = [
    // North America
    {
      id: 1,
      name: "Gentle Touch Hair Studio",
      location: "New York, USA",
      country: "United States",
      continent: "North America",
      salonType: "Traditional",
      specialty: ["Trichotillomania", "Alopecia", "Cancer Care"],
      rating: 4.9,
      reviews: 127,
      phone: "+1 (212) 555-0123",
      website: "gentletouchhair.com",
      description: "Certified trich-friendly salon with private consultation rooms and compassionate stylists trained in hair loss support."
    },
    {
      id: 2,
      name: "Caring Hands Salon",
      location: "Toronto, Canada",
      country: "Canada",
      continent: "North America",
      salonType: "Traditional",
      specialty: ["Trichotillomania", "Medical Hair Loss"],
      rating: 4.8,
      reviews: 94,
      phone: "+1 (416) 555-0234",
      website: "caringhandssalon.ca",
      description: "Bilingual salon offering specialized care for hair pulling disorders with experienced, compassionate stylists."
    },
    {
      id: 3,
      name: "Esperanza Hair Care",
      location: "Mexico City, Mexico",
      country: "Mexico",
      continent: "North America",
      salonType: "Holistic",
      specialty: ["Trichotillomania", "Alopecia"],
      rating: 4.7,
      reviews: 81,
      phone: "+52 55 5555 0345",
      website: "esperanzahair.mx",
      description: "Holistic approach combining traditional Mexican herbal remedies with modern trich-friendly techniques and emotional support."
    },
    // South America
    {
      id: 4,
      name: "Cabelos com Carinho",
      location: "São Paulo, Brazil",
      country: "Brazil",
      continent: "South America",
      salonType: "Natural Hair Specialist",
      specialty: ["Trichotillomania", "Postpartum Hair Loss"],
      rating: 4.9,
      reviews: 103,
      phone: "+55 11 5555-0456",
      website: "cabeloscomcarinho.com.br",
      description: "Specialists in textured and natural hair with gentle treatments for trich and hair loss, focusing on emotional wellbeing."
    },
    {
      id: 5,
      name: "Salón Compasivo",
      location: "Buenos Aires, Argentina",
      country: "Argentina",
      continent: "South America",
      salonType: "Medical Hair Loss Center",
      specialty: ["Trichotillomania", "Alopecia", "Autoimmune Hair Loss"],
      rating: 4.8,
      reviews: 76,
      phone: "+54 11 5555-0567",
      website: "saloncompasivo.com.ar",
      description: "Medical-grade salon with dermatologist partnerships, offering clinical treatments alongside compassionate styling."
    },
    // Europe
    {
      id: 6,
      name: "Compassionate Cuts",
      location: "London, United Kingdom",
      country: "United Kingdom",
      continent: "Europe",
      salonType: "Traditional",
      specialty: ["Trichotillomania", "Alopecia", "Cancer Care"],
      rating: 5.0,
      reviews: 156,
      phone: "+44 20 5555 0678",
      website: "compassionatecuts.co.uk",
      description: "Award-winning London salon with stylists who have personal experience with hair pulling disorders."
    },
    {
      id: 7,
      name: "Salon Bienveillant",
      location: "Paris, France",
      country: "France",
      continent: "Europe",
      salonType: "Holistic",
      specialty: ["Trichotillomania", "Medical Hair Loss"],
      rating: 4.8,
      reviews: 112,
      phone: "+33 1 55 55 07 89",
      website: "salonbienveillant.fr",
      description: "Holistic Parisian salon using aromatherapy and mindfulness techniques alongside gentle hair care for trich sufferers."
    },
    {
      id: 8,
      name: "Sanfte Hände Salon",
      location: "Berlin, Germany",
      country: "Germany",
      continent: "Europe",
      salonType: "Eco-Friendly & Organic",
      specialty: ["Trichotillomania", "Alopecia"],
      rating: 4.9,
      reviews: 98,
      phone: "+49 30 5555 0890",
      website: "sanftehaende.de",
      description: "Eco-conscious Berlin salon using only organic, chemical-free products perfect for sensitive scalps recovering from trich."
    },
    {
      id: 9,
      name: "Cura dei Capelli",
      location: "Rome, Italy",
      country: "Italy",
      continent: "Europe",
      salonType: "Traditional",
      specialty: ["Trichotillomania", "Postpartum Hair Loss"],
      rating: 4.7,
      reviews: 87,
      phone: "+39 06 5555 0901",
      website: "curadeicapelli.it",
      description: "Italian salon combining traditional care with modern understanding of hair pulling disorders."
    },
    {
      id: 10,
      name: "Zorg & Stijl",
      location: "Amsterdam, Netherlands",
      country: "Netherlands",
      continent: "Europe",
      salonType: "Inclusive & Diverse",
      specialty: ["Trichotillomania", "Alopecia", "Cancer Care"],
      rating: 4.9,
      reviews: 121,
      phone: "+31 20 555 1012",
      website: "zorgenstijl.nl",
      description: "Progressive Dutch salon specializing in all hair types and textures with judgment-free approach to hair loss."
    },
    // Asia
    {
      id: 11,
      name: "Gentle Care Hair Studio",
      location: "Tokyo, Japan",
      country: "Japan",
      continent: "Asia",
      salonType: "Traditional",
      specialty: ["Trichotillomania", "Alopecia"],
      rating: 4.9,
      reviews: 134,
      phone: "+81 3-5555-1123",
      website: "gentlecare.jp",
      description: "Tokyo salon offering discreet, respectful service with stylists trained in trich awareness."
    },
    {
      id: 12,
      name: "Healing Hands Salon",
      location: "Singapore",
      country: "Singapore",
      continent: "Asia",
      salonType: "Medical Hair Loss Center",
      specialty: ["Trichotillomania", "Medical Hair Loss", "Alopecia"],
      rating: 4.8,
      reviews: 109,
      phone: "+65 6555 1234",
      website: "healinghandssalon.sg",
      description: "Advanced medical hair loss center with trichologists and stylists working together for comprehensive care."
    },
    {
      id: 13,
      name: "Tender Touch Hair Care",
      location: "Seoul, South Korea",
      country: "South Korea",
      continent: "Asia",
      salonType: "Holistic",
      specialty: ["Trichotillomania", "Alopecia"],
      rating: 4.9,
      reviews: 145,
      phone: "+82 2-555-1345",
      website: "tendertouchhair.kr",
      description: "Holistic Seoul salon integrating Korean traditional medicine with scalp treatments and trich-friendly styling."
    },
    {
      id: 14,
      name: "Compassion Hair Studio",
      location: "Mumbai, India",
      country: "India",
      continent: "Asia",
      salonType: "Natural Hair Specialist",
      specialty: ["Trichotillomania", "Postpartum Hair Loss", "Medical Hair Loss"],
      rating: 4.7,
      reviews: 92,
      phone: "+91 22 5555 1456",
      website: "compassionhairstudio.in",
      description: "Specialists in diverse hair types using Ayurvedic principles and modern techniques for hair loss conditions."
    },
    {
      id: 15,
      name: "Caring Touch Salon",
      location: "Bangkok, Thailand",
      country: "Thailand",
      continent: "Asia",
      salonType: "Holistic",
      specialty: ["Trichotillomania", "Alopecia"],
      rating: 4.8,
      reviews: 88,
      phone: "+66 2-555-1567",
      website: "caringtouchbkk.th",
      description: "Holistic Bangkok salon incorporating Thai massage and herbal treatments with compassionate trich-friendly care."
    },
    // Africa
    {
      id: 16,
      name: "Ubuntu Hair Care",
      location: "Cape Town, South Africa",
      country: "South Africa",
      continent: "Africa",
      salonType: "Natural Hair Specialist",
      specialty: ["Trichotillomania", "Alopecia", "Medical Hair Loss"],
      rating: 4.9,
      reviews: 86,
      phone: "+27 21 555 1678",
      website: "ubuntuhairecare.co.za",
      description: "Celebrating natural African hair textures while providing specialized trich-friendly care for all hair types."
    },
    {
      id: 17,
      name: "Oasis Hair Sanctuary",
      location: "Nairobi, Kenya",
      country: "Kenya",
      continent: "Africa",
      salonType: "Holistic",
      specialty: ["Trichotillomania", "Alopecia"],
      rating: 4.7,
      reviews: 73,
      phone: "+254 20 555 1789",
      website: "oasishairsanctuary.co.ke",
      description: "Holistic sanctuary combining African traditional hair care wisdom with modern trich treatment approaches."
    },
    {
      id: 18,
      name: "Soin Cheveux Salon",
      location: "Cairo, Egypt",
      country: "Egypt",
      continent: "Africa",
      salonType: "Traditional",
      specialty: ["Trichotillomania", "Medical Hair Loss"],
      rating: 4.6,
      reviews: 68,
      phone: "+20 2 5555 1890",
      website: "soincheveux.eg",
      description: "Cairo salon providing understanding care for trich and hair loss with bilingual staff."
    },
    // Oceania
    {
      id: 19,
      name: "Kindness Hair Studio",
      location: "Sydney, Australia",
      country: "Australia",
      continent: "Oceania",
      salonType: "Eco-Friendly & Organic",
      specialty: ["Trichotillomania", "Alopecia", "Cancer Care"],
      rating: 5.0,
      reviews: 167,
      phone: "+61 2 5555 1901",
      website: "kindnesshairstudio.com.au",
      description: "Eco-conscious Sydney studio using organic products and sustainable practices with exceptional trich care."
    },
    {
      id: 20,
      name: "Aroha Hair Care",
      location: "Auckland, New Zealand",
      country: "New Zealand",
      continent: "Oceania",
      salonType: "Holistic",
      specialty: ["Trichotillomania", "Alopecia", "Postpartum Hair Loss"],
      rating: 4.9,
      reviews: 104,
      phone: "+64 9 555 2012",
      website: "arohahaircare.nz",
      description: "Holistic Kiwi salon blending Māori healing traditions with modern trich-friendly techniques and aroha (love)."
    }
  ];

  const filteredSalons = salons.filter(salon => {
    const matchesLocation = searchLocation === '' || 
      salon.location.toLowerCase().includes(searchLocation.toLowerCase()) ||
      salon.country.toLowerCase().includes(searchLocation.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'all' || 
      salon.specialty.some(s => s.toLowerCase().includes(selectedSpecialty.toLowerCase()));
    const matchesContinent = selectedContinent === 'all' || 
      salon.continent === selectedContinent;
    const matchesSalonType = selectedSalonType === 'all' || 
      salon.salonType === selectedSalonType;
    return matchesLocation && matchesSpecialty && matchesContinent && matchesSalonType;
  });

  const continents = ['all', 'North America', 'South America', 'Europe', 'Asia', 'Africa', 'Oceania'];
  const salonTypes = ['all', 'Traditional', 'Holistic', 'Natural Hair Specialist', 'Medical Hair Loss Center', 'Eco-Friendly & Organic', 'Inclusive & Diverse'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-purple-100">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Heart className="w-8 h-8 text-purple-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Compassionate Hair Care Worldwide</h1>
                <p className="text-sm text-gray-600">Find understanding salons globally for hair loss & trichotillomania</p>
              </div>
            </div>
            <button 
              onClick={() => setShowInfo(!showInfo)}
              className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition"
            >
              <Info className="w-4 h-4" />
              About
            </button>
          </div>
        </div>
      </header>

      {/* Info Panel */}
      {showInfo && (
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="bg-white rounded-xl shadow-md p-6 border border-purple-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">About Trich-Friendly Salons</h3>
            <p className="text-gray-700 mb-4">
              Trichotillomania (trich) is a hair-pulling disorder that affects millions worldwide. Finding a salon that understands 
              and supports you can make all the difference. Our listed salons offer:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-1">•</span>
                <span>Judgment-free, compassionate environment</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-1">•</span>
                <span>Stylists trained in hair loss and trich awareness</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-1">•</span>
                <span>Gentle techniques for sensitive scalps and fragile hair</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 mt-1">•</span>
                <span>Private consultation spaces available</span>
              </li>
            </ul>
            <p className="text-sm text-gray-600 mt-4 italic">
              You deserve care that honors your journey. These salons are here to help.
            </p>
          </div>
        </div>
      )}

      {/* Search Section */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by city or country..."
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={selectedContinent}
                onChange={(e) => setSelectedContinent(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 appearance-none"
              >
                {continents.map(continent => (
                  <option key={continent} value={continent}>
                    {continent === 'all' ? 'All Continents' : continent}
                  </option>
                ))}
              </select>
            </div>
            <select
              value={selectedSalonType}
              onChange={(e) => setSelectedSalonType(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              {salonTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Salon Types' : type}
                </option>
              ))}
            </select>
            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="all">All Specialties</option>
              <option value="trichotillomania">Trichotillomania</option>
              <option value="alopecia">Alopecia</option>
              <option value="cancer">Cancer Care</option>
              <option value="medical">Medical Hair Loss</option>
            </select>
          </div>
        </div>

        {/* Results Summary */}
        <div className="mb-6 text-center">
          <p className="text-gray-700">
            Showing <span className="font-semibold text-purple-600">{filteredSalons.length}</span> compassionate salon{filteredSalons.length !== 1 ? 's' : ''} worldwide
          </p>
        </div>

        {/* Results */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredSalons.length === 0 ? (
            <div className="md:col-span-2 bg-white rounded-xl shadow-md p-12 text-center">
              <p className="text-gray-600">No salons found matching your criteria. Try adjusting your search.</p>
            </div>
          ) : (
            filteredSalons.map((salon) => (
              <div key={salon.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden border border-purple-50">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-800 mb-1">{salon.name}</h3>
                      <div className="flex items-center gap-2 text-gray-600 mb-1">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{salon.location}</span>
                      </div>
                      <div className="mb-2">
                        <span className="inline-block px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium">
                          {salon.salonType}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-semibold text-gray-800">{salon.rating}</span>
                        </div>
                        <span className="text-sm text-gray-600">({salon.reviews} reviews)</span>
                      </div>
                    </div>
                    <div className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold whitespace-nowrap">
                      {salon.continent}
                    </div>
                  </div>

                  <p className="text-gray-700 text-sm mb-4">{salon.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {salon.specialty.map((spec, idx) => (
                      <span key={idx} className="px-2 py-1 bg-purple-50 text-purple-700 rounded-full text-xs">
                        {spec}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-col gap-2 pt-4 border-t border-gray-100">
                    <a 
                      href={`tel:${salon.phone}`}
                      className="flex items-center gap-2 text-gray-700 hover:text-purple-600 transition text-sm"
                    >
                      <Phone className="w-4 h-4" />
                      <span>{salon.phone}</span>
                    </a>
                    <a 
                      href={`https://${salon.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-700 hover:text-purple-600 transition text-sm"
                    >
                      <Globe className="w-4 h-4" />
                      <span>{salon.website}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-purple-100 mt-12">
        <div className="max-w-6xl mx-auto px-4 py-8 text-center">
          <p className="text-gray-600 mb-2">Supporting the hair loss and trichotillomania community worldwide</p>
          <p className="text-sm text-gray-500">
            If you're struggling, you're not alone. Visit{' '}
            <a href="https://www.bfrb.org" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">
              TLC Foundation for BFRBs
            </a>
            {' '}for resources and support.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default SalonFinder;
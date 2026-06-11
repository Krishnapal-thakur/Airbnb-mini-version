

const sampleListings = [
  {
    title: "Luxury Beach Villa",
    description: "Beautiful beachfront villa with private pool and ocean view.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
    },
    price: 4500,
    location: "Goa",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [73.8278, 15.4989]
    }
  },
  {
    title: "Mountain Cabin Retreat",
    description: "Cozy wooden cabin surrounded by snowy mountains.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb"
    },
    price: 3200,
    location: "Manali",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [77.1892, 32.2432]
    }
  },
  {
    title: "Modern City Apartment",
    description: "Stylish apartment in the heart of the city.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1494526585095-c41746248156"
    },
    price: 2800,
    location: "Mumbai",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [72.8777, 19.076]
    }
  },
  {
    title: "Lake View Cottage",
    description: "Relaxing cottage with amazing lake views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
    },
    price: 2500,
    location: "Nainital",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [79.4636, 29.3919]
    }
  },
  {
    title: "Desert Camp",
    description: "Traditional desert stay with camel safari.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1"
    },
    price: 1800,
    location: "Jaisalmer",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [70.9083, 26.9157]
    }
  },
  {
    title: "Forest Treehouse",
    description: "Unique treehouse surrounded by greenery.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e"
    },
    price: 3900,
    location: "Wayanad",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [76.132, 11.6854]
    }
  },
  {
    title: "Luxury Palace Stay",
    description: "Royal palace experience with luxury interiors.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750"
    },
    price: 8000,
    location: "Jaipur",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [75.7873, 26.9124]
    }
  },
  {
    title: "Riverside Homestay",
    description: "Peaceful riverside home with natural beauty.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
    },
    price: 2100,
    location: "Rishikesh",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [78.2676, 30.0869]
    }
  },
  {
    title: "Hilltop Villa",
    description: "Scenic villa with panoramic hill views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688"
    },
    price: 5200,
    location: "Ooty",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [76.695, 11.4064]
    }
  },
  {
    title: "Beachside Resort",
    description: "Premium beach resort with sunset view.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
    },
    price: 6700,
    location: "Pondicherry",
    country: "India",
    geometry: {
      type: "Point",
      coordinates: [79.8083, 11.9416]
    }
  }
];

// Duplicate more listings quickly
const extraListings = Array.from({ length: 25 }, (_, i) => ({
  title: `Premium Stay ${i + 1}`,
  description: "Modern luxury stay with excellent amenities and beautiful interiors.",
  image: {
    filename: "listingimage",
    url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
  },
  price: 2000 + i * 150,
  location: `City ${i + 1}`,
  country: "India",
  geometry: {
    type: "Point",
    coordinates: [77.209, 28.6139]
  }
}));

module.exports = { data: [...sampleListings, ...extraListings] };

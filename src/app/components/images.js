function unsplash(id, width) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
}

export const HERO_IMAGE = {
  src: unsplash("photo-1741156386380-0236c72eb6f9", 2400),
  alt: "Homeowner holding house keys in front of their front door",
};

export const CONTACT_IMAGE = {
  src: unsplash("photo-1695579568647-4c7789c3d19c", 2400),
  alt: "Sunset over a Florida beach lined with palm trees",
};

export const TRUST_IMAGE = {
  src: unsplash("photo-1623424455593-da762bf80815", 1200),
  alt: "Palm tree silhouetted against a colorful Florida sunset",
};

const SERVICE_PHOTO_IDS = {
  locksmith: "photo-1749477417968-2bc986bc6a42",
  "garage-doors": "photo-1742715852372-47f67923c3c1",
  "doors-windows": "photo-1572851899307-3c130a64e831",
  cleaning: "photo-1550963295-019d8a8a61c5",
};

export const SERVICE_IMAGES = {
  Locksmith: {
    src: unsplash(SERVICE_PHOTO_IDS.locksmith, 900),
    hero: unsplash(SERVICE_PHOTO_IDS.locksmith, 2400),
    alt: "Locksmith workshop with key-cutting machines",
  },
  "Garage Doors": {
    src: unsplash(SERVICE_PHOTO_IDS["garage-doors"], 900),
    hero: unsplash(SERVICE_PHOTO_IDS["garage-doors"], 2400),
    alt: "Modern home with a teal garage door",
  },
  "Doors & Windows": {
    src: unsplash(SERVICE_PHOTO_IDS["doors-windows"], 900),
    hero: unsplash(SERVICE_PHOTO_IDS["doors-windows"], 2400),
    alt: "Clear glass window installation",
  },
  "Cleaning Services": {
    src: unsplash(SERVICE_PHOTO_IDS.cleaning, 900),
    hero: unsplash(SERVICE_PHOTO_IDS.cleaning, 2400),
    alt: "Cleaning technician holding a spray bottle wearing rubber gloves",
  },
};

export const CITY_IMAGES = {
  miami: {
    src: unsplash("photo-1741023705528-2953cb652705", 2400),
    alt: "Miami skyline by the water on a sunny day",
  },
  tampa: {
    src: unsplash("photo-1695579568647-4c7789c3d19c", 2400),
    alt: "Sunset over the Florida Gulf coastline near Tampa Bay",
  },
  orlando: {
    src: unsplash("photo-1609184889233-eff6dd93def4", 2400),
    alt: "Downtown Orlando skyline reflecting in Lake Eola",
  },
  jacksonville: {
    src: unsplash("photo-1618264037517-9b5c09157a4b", 2400),
    alt: "Jacksonville skyline across the St. Johns River",
  },
};

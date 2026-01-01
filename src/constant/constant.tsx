import { IProduct, ISlide, ITopSlide } from '@/types/Common'
export const avatar = 'https://i.pravatar.cc/150?img=7'

export const slides: ISlide[] = [
  {
    id: 1,
    title: 'APPLE',
    textColor: '#fff',
    btnColor: '#494949',
    logo: 'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735538769/Group_48_eggjrq.png',
    description: 'Up to 80% OFF',
    image:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735537927/phone-banner-3_apfhyg.png',
  },
  {
    id: 2,
    textColor: '#000',
    btnColor: '#F6De8d',
    logo: 'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735538769/Group_48_eggjrq.png',
    title: 'REALME',
    description: 'Track Your Steps & Calories',
    image:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735537928/phone-banner-2_fruyy4.png',
  },

  {
    id: 3,
    textColor: '#000',
    btnColor: '#ffd1b0',
    logo: 'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735538769/mi-xiaomi_1_n7zhf0.png',
    title: 'XIAOMI',
    description: 'Up to 80% Off on Wearables',
    image:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735537928/phone-banner-1_pcjdhl.png',
  },
  {
    id: 4,
    title: 'APPLE',
    textColor: '#fff',
    btnColor: '#494949',
    logo: 'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735538769/Group_48_eggjrq.png',
    description: 'Up to 80% OFF',
    image:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735537927/phone-banner-3_apfhyg.png',
  },

  {
    id: 5,
    textColor: '#000',
    btnColor: '#ffd1b0',
    logo: 'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735538769/mi-xiaomi_1_n7zhf0.png',
    title: 'XIAOMI',
    description: 'Up to 80% Off on Wearables',
    image:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735537928/phone-banner-1_pcjdhl.png',
  },
]

export const TopSlides: ITopSlide[] = [
  {
    id: 1,
    topTitle: 'Best Deal Online on Smart Watches',
    title: 'Smart Wearable',
    description: 'Up to 80% OFF',
    image:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735469255/Rectangle_5_kdg7xg.jpg',
  },
  {
    id: 2,
    topTitle: 'Stay Fit with Advanced Fitness Gear',
    title: 'New Fitness Gear',
    description: 'Track Your Steps & Calories',
    image:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735478816/freepik__candid-image-photography-natural-textures-highly-r__65264_yo3f20.jpg',
  },
  {
    id: 3,
    topTitle: 'Exclusive Offers Just for You',
    title: 'Exclusive Offers',
    description: 'Up to 80% Off on Wearables',
    image:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735478816/freepik__candid-image-photography-natural-textures-highly-r__65265_nmvigh.jpg',
  },
  {
    id: 4,
    topTitle: 'Revolutionize Your Fitness Journey',
    title: 'Fitness Revolution',
    description: 'Smart Watches at Incredible Prices',
    image:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735478816/freepik__candid-image-photography-natural-textures-highly-r__65263_czpyjp.jpg',
  },
  {
    id: 5,
    topTitle: 'Explore the Latest in Wearable Tech',
    title: 'Tech Evolution',
    description: 'Innovative Smart Watches & Trackers',
    image:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735478815/freepik__candid-image-photography-natural-textures-highly-r__65261_ffyurd.jpg',
  },
]

// Sample product data
// ------------------------------

export const products: IProduct[] = [
  {
    id: 'ipad-pro-m3',
    name: 'iPad Pro M3 12.9-inch',
    price: 1099.99,
    originalPrice: 1299.99,
    discount: 15,
    rating: 4.9,
    reviewsCount: 753,
    stock: 18,
    slug: 'ipad-pro-m3',
    categoryId: 'tablets',
    brand: 'Apple',
    isNew: true,
    isFeatured: true,
    tags: ['M3 Chip', 'ProMotion', 'Thunderbolt'],
    isBestSeller: true,
    status: 'ACTIVE',
    variants: [
      {
        id: 'asdwewerwer',
        imeiNumber: 'PHSK74189654',
        sku: 'ajsdfljsad',
        ram: '8',
        rom: '256',
        color: 'sky blue',
        price: 145.25,
        stock: 5,
      },
    ],
    description:
      'The iPad Pro with M3 chip brings desktop-class performance to the tablet form factor, featuring a stunning Liquid Retina XDR display and powerful creative capabilities.',
    features: [
      '12.9-inch Liquid Retina XDR display with ProMotion and True Tone',
      'M3 chip with 10-core CPU and 10-core GPU',
      '12MP Wide and 10MP Ultra Wide cameras with LiDAR Scanner',
      'Thunderbolt/USB 4 port for high-speed connections',
      'All-day battery life with fast charging',
    ],
    images: [
      'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg',
      'https://images.pexels.com/photos/1716763/pexels-photo-1716763.jpeg',
      'https://images.pexels.com/photos/38568/apple-imac-ipad-workplace-38568.jpeg',
      'https://images.pexels.com/photos/1716763/pexels-photo-1716763.jpeg',
    ],
    image: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg',
    featureImage:
      'https://images.pexels.com/photos/38568/apple-imac-ipad-workplace-38568.jpeg',
    reviews: [
      {
        id: '1',
        user: 'Michael J.',
        avatar: '',
        rating: 5,
        date: 'March 25, 2025',
        title: 'Desktop replacement in tablet form',
        content:
          "The M3 chip is incredibly powerful. I've replaced my laptop with this for most tasks including photo and video editing. The XDR display is absolutely stunning.",
        verified: true,
      },
      {
        id: '2',
        user: 'Sarah L.',
        avatar: '',
        rating: 5,
        date: 'March 22, 2025',
        title: 'Perfect for digital artists',
        content:
          'The combination of Apple Pencil and this display makes digital art creation a joy. The M3 chip handles large Procreate canvases without any lag.',
        verified: true,
      },
    ],
    faqs: [
      {
        id: '1',
        user: 'David K.',
        question: 'Does this support the new Apple Pencil Pro?',
        answers: [
          {
            id: '1-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the iPad Pro M3 is compatible with both the Apple Pencil Pro and the Apple Pencil (2nd generation).',
            date: 'March 23, 2025',
          },
        ],
        date: 'March 21, 2025',
      },
      {
        id: '2',
        user: 'Jessica M.',
        question: 'Can I connect an external display?',
        answers: [
          {
            id: '2-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the iPad Pro M3 supports external displays up to 6K resolution via its Thunderbolt/USB 4 port, including Apple Studio Display and Pro Display XDR.',
            date: 'March 24, 2025',
          },
        ],
        date: 'March 23, 2025',
      },
    ],
  },
  {
    id: 'xbox-series-x',
    name: 'Xbox Series X Console',
    price: 499.99,
    originalPrice: 499.99,
    discount: 0,
    rating: 4.8,
    reviewsCount: 2872,
    stock: 7,
    categoryId: 'Gaming',
    brand: 'Microsoft',
    isNew: false,
    isFeatured: true,
    tags: ['4K Gaming', '120fps', 'Ray Tracing'],
    isBestSeller: true,
    slug: '',
    status: 'ACTIVE',
    variants: [
      {
        id: '1',
        imeiNumber: 'PHSK788985296',
        ram: '1',
        rom: '16',
        color: 'pink',
        price: 451.5,
        stock: 5,
        size: 'l',
        sku: 'adfs',
      },
    ],
    description:
      'The Xbox Series X delivers true 4K gaming at up to 120 frames per second, with lightning-fast load times and ray tracing for the most immersive console gaming experience.',
    features: [
      'True 4K gaming at up to 120 frames per second',
      'Custom AMD Zen 2 processor with 12 teraflops of power',
      '1TB custom SSD for lightning-fast load times',
      'Hardware-accelerated ray tracing for realistic lighting',
      'Xbox Game Pass compatibility with thousands of games',
    ],
    images: [
      'https://images.pexels.com/photos/3945659/pexels-photo-3945659.jpeg',
      'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg',
      'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg',
      'https://images.pexels.com/photos/13861/IMG_3496bfree.jpg',
    ],
    image: 'https://images.pexels.com/photos/3945659/pexels-photo-3945659.jpeg',
    featureImage:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735469255/Rectangle_5_kdg7xg.jpg',
    reviews: [
      {
        id: '1',
        user: 'Robert S.',
        avatar: '',
        rating: 5,
        date: 'March 24, 2025',
        title: 'Next-gen gaming at its finest',
        content:
          'The load times are almost non-existent compared to previous generation. Ray tracing makes games like Cyberpunk look incredible. Game Pass is the best value in gaming.',
        verified: true,
      },
      {
        id: '2',
        user: 'Lisa J.',
        avatar: '',
        rating: 4,
        date: 'March 21, 2025',
        title: 'Great but limited storage',
        content:
          'The performance is amazing but the 1TB storage fills up quickly with modern games. Recommend getting the expansion card.',
        verified: true,
      },
    ],
    faqs: [
      {
        id: '1',
        user: 'Mark P.',
        question: 'Can I play my Xbox One games on this console?',
        answers: [
          {
            id: '1-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the Xbox Series X is backward compatible with thousands of games from Xbox One, Xbox 360, and original Xbox. Many games receive automatic enhancements on Series X.',
            date: 'March 22, 2025',
          },
        ],
        date: 'March 20, 2025',
      },
      {
        id: '2',
        user: 'Nicole C.',
        question: 'How many controllers come with the console?',
        answers: [
          {
            id: '2-1',
            user: 'MegaMart Support',
            answer:
              'The Xbox Series X comes with one wireless controller. Additional controllers can be purchased separately.',
            date: 'March 23, 2025',
          },
        ],
        date: 'March 22, 2025',
      },
    ],
  },
  {
    id: 'samsung-odyssey-g9',
    name: 'Samsung Odyssey G9 49-inch Curved Gaming Monitor',
    price: 1299.99,
    originalPrice: 1599.99,
    discount: 19,
    rating: 4.7,
    reviewsCount: 895,
    stock: 3,
    categoryId: 'Computer Accessories',
    brand: 'Samsung',
    isNew: false,
    isFeatured: true,
    tags: ['QLED', '240Hz', '1ms Response', 'G-Sync'],
    isBestSeller: false,
    status: 'INACTIVE',
    slug: 'asdfasdf',
    variants: [
      {
        id: '1',
        imeiNumber: 'PHSK789185296',
        ram: '2',
        rom: '64',
        color: 'blue',
        price: 54.44,
        stock: 548,
      },
    ],
    description:
      'The Samsung Odyssey G9 features an immersive 1000R curved QLED panel, 240Hz refresh rate, and 1ms response time for the ultimate gaming experience across a super ultrawide 49-inch screen.',
    features: [
      '49-inch 5120x1440 Super Ultrawide QLED Display',
      '1000R Curved Screen for maximum immersion',
      '240Hz refresh rate with 1ms (GTG) response time',
      'NVIDIA G-Sync and AMD FreeSync Premium Pro',
      'HDR1000 with Quantum Dot technology',
    ],
    images: [
      'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg',
      'https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg',
      'https://images.pexels.com/photos/4069199/pexels-photo-4069199.jpeg',
      'https://images.pexels.com/photos/5483077/pexels-photo-5483077.jpeg',
    ],
    image: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg',
    featureImage:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735469255/Rectangle_5_kdg7xg.jpg',
    reviews: [
      {
        id: '1',
        user: 'Thomas B.',
        avatar: '',
        rating: 5,
        date: 'March 23, 2025',
        title: 'Like having two 27-inch monitors without the bezel',
        content:
          'This monitor has completely transformed my setup. The curve is perfect for bringing everything into view, and the color accuracy is excellent for both gaming and professional work.',
        verified: true,
      },
      {
        id: '2',
        user: 'Jennifer K.',
        avatar: '',
        rating: 4,
        date: 'March 20, 2025',
        title: 'Amazing but requires powerful hardware',
        content:
          'Make sure your GPU can handle this resolution. Needed to upgrade my graphics card to fully appreciate the monitor. Colors and refresh rate are fantastic.',
        verified: true,
      },
    ],
    faqs: [
      {
        id: '1',
        user: 'Andrew L.',
        question: 'What inputs does this monitor have?',
        answers: [
          {
            id: '1-1',
            user: 'MegaMart Support',
            answer:
              'The Odyssey G9 has 1x DisplayPort 1.4, 2x HDMI 2.0, and 2x USB 3.0 ports. For 240Hz at full resolution, DisplayPort is recommended.',
            date: 'March 21, 2025',
          },
        ],
        date: 'March 19, 2025',
      },
      {
        id: '2',
        user: 'Michelle T.',
        question: 'Does this monitor support picture-by-picture mode?',
        answers: [
          {
            id: '2-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the Samsung Odyssey G9 supports Picture-by-Picture (PBP) mode, allowing you to display two input sources side by side at the same time.',
            date: 'March 22, 2025',
          },
        ],
        date: 'March 21, 2025',
      },
    ],
  },
  {
    id: 'sonos-arc-soundbar',
    name: 'Sonos Arc Premium Smart Soundbar',
    price: 799.99,
    originalPrice: 899.99,
    discount: 11,
    rating: 4.8,
    reviewsCount: 1356,
    stock: 16,
    categoryId: 'Audio',
    brand: 'Sonos',
    isNew: false,
    isFeatured: false,
    tags: ['Dolby Atmos', 'Voice Control', 'Trueplay'],
    isBestSeller: false,
    status: 'OUT_OF_STOCK',
    slug: 'asfwaewef',
    variants: [
      {
        id: '1',
        imeiNumber: 'PHSK74d185296',
        ram: '4',
        rom: '256',
        color: 'green',
        stock: 54,
        price: 4587.25,
      },
    ],
    description:
      'The Sonos Arc premium smart soundbar delivers immersive Dolby Atmos sound, voice control with Alexa and Google Assistant, and seamless integration with the Sonos ecosystem.',
    features: [
      'Dolby Atmos technology with 3D surround sound',
      'Eleven Class-D amplifiers with precisely tuned drivers',
      'Voice control with Amazon Alexa and Google Assistant',
      'Trueplay tuning technology for optimized sound',
      'HDMI eARC for high-quality audio from your TV',
    ],
    images: [
      'https://images.pexels.com/photos/1706694/pexels-photo-1706694.jpeg',
      'https://images.pexels.com/photos/376966/pexels-photo-376966.jpeg',
      'https://images.pexels.com/photos/3817675/pexels-photo-3817675.jpeg',
      'https://images.pexels.com/photos/2651794/pexels-photo-2651794.jpeg',
    ],
    image: 'https://images.pexels.com/photos/1706694/pexels-photo-1706694.jpeg',
    featureImage:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735469255/Rectangle_5_kdg7xg.jpg',
    reviews: [
      {
        id: '1',
        user: 'Daniel R.',
        avatar: '',
        rating: 5,
        date: 'March 24, 2025',
        title: 'Cinema-quality sound at home',
        content:
          'The Dolby Atmos makes a dramatic difference for movies. You can actually hear sounds moving above and around you. Integration with other Sonos speakers was effortless.',
        verified: true,
      },
      {
        id: '2',
        user: 'Katherine P.',
        avatar: '',
        rating: 4,
        date: 'March 21, 2025',
        title: 'Great but expensive ecosystem',
        content:
          "The soundbar itself is excellent, but to get the full surround experience you'll want to add the sub and rear speakers, which makes it quite an investment.",
        verified: true,
      },
    ],
    faqs: [
      {
        id: '1',
        user: 'Paul S.',
        question: 'Do I need other Sonos speakers for this to work?',
        answers: [
          {
            id: '1-1',
            user: 'MegaMart Support',
            answer:
              'No, the Sonos Arc works perfectly as a standalone soundbar. However, you can expand your system by adding a Sonos Sub and/or Sonos One SL speakers for surround sound.',
            date: 'March 22, 2025',
          },
        ],
        date: 'March 20, 2025',
      },
      {
        id: '2',
        user: 'Elizabeth W.',
        question: 'Can I stream music directly to this soundbar?',
        answers: [
          {
            id: '2-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the Sonos Arc can stream music directly from over 100 streaming services using the Sonos app. It also supports AirPlay 2, Spotify Connect, and voice commands.',
            date: 'March 23, 2025',
          },
        ],
        date: 'March 22, 2025',
      },
    ],
  },
  {
    id: 'philips-hue-starter-kit',
    name: 'Philips Hue White and Color Ambiance Starter Kit',
    price: 179.99,
    originalPrice: 199.99,
    discount: 10,
    rating: 4.7,
    reviewsCount: 2184,
    stock: 25,
    categoryId: 'mobile',
    brand: 'Philips',
    isNew: false,
    isFeatured: false,
    tags: ['Smart Lighting', 'Voice Control', '16 Million Colors'],
    isBestSeller: true,
    status: 'ACTIVE',
    slug: 'lasdjlasjfsa',
    variants: [
      {
        id: '1',
        imeiNumber: 'PHSK74185296',
        ram: '6',
        rom: '256',
        color: 'pink',
        price: 458.25,
        stock: 56,
      },

      {
        id: '2',
        imeiNumber: 'AFAW4848',
        ram: '8',
        rom: '256',
        color: 'orange',
        price: 988.25,
        stock: 56,
      },
    ],
    description:
      'Transform your home with the Philips Hue White and Color Ambiance Starter Kit, featuring smart bulbs capable of 16 million colors and the Hue Bridge for seamless smart home integration.',
    features: [
      'Three E26 smart bulbs with 16 million colors and adjustable white light',
      'Philips Hue Bridge for controlling up to 50 lights',
      'Works with Amazon Alexa, Google Assistant, and Apple HomeKit',
      'Create timers, routines, and scenes for any occasion',
      'Control via app or voice commands',
    ],
    images: [
      'https://images.pexels.com/photos/1034651/pexels-photo-1034651.jpeg',
      'https://images.pexels.com/photos/1329061/pexels-photo-1329061.jpeg',
      'https://images.pexels.com/photos/5081918/pexels-photo-5081918.jpeg',
      'https://images.pexels.com/photos/5708069/pexels-photo-5708069.jpeg',
    ],
    image: 'https://images.pexels.com/photos/1034651/pexels-photo-1034651.jpeg',
    featureImage:
      'https://images.pexels.com/photos/5708069/pexels-photo-5708069.jpeg',
    reviews: [
      {
        id: '1',
        user: 'Matthew C.',
        avatar: '',
        rating: 5,
        date: 'March 25, 2025',
        title: 'Game changer for home ambiance',
        content:
          'These lights have transformed my living space. The app is intuitive, and setting up scenes for different activities like movie watching or dinner parties is simple. Worth every penny.',
        verified: true,
      },
      {
        id: '2',
        user: 'Hannah B.',
        avatar: '',
        rating: 4,
        date: 'March 22, 2025',
        title: 'Great but expensive ecosystem',
        content:
          'The starter kit is excellent, but adding additional bulbs gets expensive. The integration with Google Home works perfectly. Colors are vibrant and the whites are adjustable from cool to warm.',
        verified: true,
      },
    ],
    faqs: [
      {
        id: '1',
        user: 'Jason K.',
        question: "Can I control these lights when I'm away from home?",
        answers: [
          {
            id: '1-1',
            user: 'MegaMart Support',
            answer:
              'Yes, with the Philips Hue Bridge connected to your home network, you can control your lights from anywhere using the Hue app on your smartphone.',
            date: 'March 23, 2025',
          },
        ],
        date: 'March 21, 2025',
      },
      {
        id: '2',
        user: 'Melissa N.',
        question: 'Do these bulbs work with standard lamps and fixtures?',
        answers: [
          {
            id: '2-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the bulbs in this starter kit use the standard E26 base that fits most common household fixtures and lamps in North America.',
            date: 'March 24, 2025',
          },
        ],
        date: 'March 23, 2025',
      },
    ],
  },
  {
    id: 'philips-hue-starter-kita',
    name: 'Philips Hue White and Color Ambiance Starter Kit',
    price: 179.99,
    originalPrice: 199.99,
    discount: 10,
    rating: 4.7,
    reviewsCount: 2184,
    stock: 25,
    categoryId: 'Smart Home',
    brand: 'Philips',
    isNew: false,
    isFeatured: true,
    tags: ['Smart Lighting', 'Voice Control', '16 Million Colors'],
    isBestSeller: true,
    status: 'ACTIVE',
    slug: 'asdjlasdjasdfasdsdf',
    variants: [
      {
        id: '1',
        imeiNumber: 'PHSK74185296',
        ram: '6',
        rom: '256',
        color: 'pink',
        price: 458.25,
        stock: 56,
      },

      {
        id: '2',
        imeiNumber: 'AFAW4848',
        ram: '8',
        rom: '256',
        color: 'orange',
        price: 458.25,
        stock: 56,
      },
    ],
    description:
      'Transform your home with the Philips Hue White and Color Ambiance Starter Kit, featuring smart bulbs capable of 16 million colors and the Hue Bridge for seamless smart home integration.',
    features: [
      'Three E26 smart bulbs with 16 million colors and adjustable white light',
      'Philips Hue Bridge for controlling up to 50 lights',
      'Works with Amazon Alexa, Google Assistant, and Apple HomeKit',
      'Create timers, routines, and scenes for any occasion',
      'Control via app or voice commands',
    ],
    images: [
      'https://images.pexels.com/photos/1034651/pexels-photo-1034651.jpeg',
      'https://images.pexels.com/photos/1329061/pexels-photo-1329061.jpeg',
      'https://images.pexels.com/photos/5081918/pexels-photo-5081918.jpeg',
      'https://images.pexels.com/photos/5708069/pexels-photo-5708069.jpeg',
    ],
    image: 'https://images.pexels.com/photos/1034651/pexels-photo-1034651.jpeg',
    featureImage:
      'https://images.pexels.com/photos/5708069/pexels-photo-5708069.jpeg',
    reviews: [
      {
        id: '1',
        user: 'Matthew C.',
        avatar: '',
        rating: 5,
        date: 'March 25, 2025',
        title: 'Game changer for home ambiance',
        content:
          'These lights have transformed my living space. The app is intuitive, and setting up scenes for different activities like movie watching or dinner parties is simple. Worth every penny.',
        verified: true,
      },
      {
        id: '2',
        user: 'Hannah B.',
        avatar: '',
        rating: 4,
        date: 'March 22, 2025',
        title: 'Great but expensive ecosystem',
        content:
          'The starter kit is excellent, but adding additional bulbs gets expensive. The integration with Google Home works perfectly. Colors are vibrant and the whites are adjustable from cool to warm.',
        verified: true,
      },
    ],
    faqs: [
      {
        id: '1',
        user: 'Jason K.',
        question: "Can I control these lights when I'm away from home?",
        answers: [
          {
            id: '1-1',
            user: 'MegaMart Support',
            answer:
              'Yes, with the Philips Hue Bridge connected to your home network, you can control your lights from anywhere using the Hue app on your smartphone.',
            date: 'March 23, 2025',
          },
        ],
        date: 'March 21, 2025',
      },
      {
        id: '2',
        user: 'Melissa N.',
        question: 'Do these bulbs work with standard lamps and fixtures?',
        answers: [
          {
            id: '2-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the bulbs in this starter kit use the standard E26 base that fits most common household fixtures and lamps in North America.',
            date: 'March 24, 2025',
          },
        ],
        date: 'March 23, 2025',
      },
    ],
  },

  {
    id: 'apple-watch-s8',
    name: 'Apple Watch Series 8',
    price: 399.99,
    originalPrice: 429.99,
    discount: 7,
    rating: 4.8,
    reviewsCount: 1245,
    image:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1743330063/1_pvnhdc.jpg',
    brand: 'Apple',
    features: ['ECG', 'Blood Oxygen', 'Fall Detection', 'Always-On Display'],

    specs: {
      display: '6.7-inch Super Retina XDR',
      ram: '8GB',
      storageOptions: ['256GB', '512GB', '1TB'],
      battery: '4422 mAh',
      os: 'iOS 17',
      colorOptions: ['Black', 'White', 'Blue'],
      healthFeatures: ['Heart Rate', 'Sleep Tracking', 'Activity Tracking'],
    },
    status: 'ACTIVE',
    slug: 'askdjsdajofjasdojfsdj',
    tags: ['asdf'],

    isFeatured: true,
    isBestSeller: true,

    reviews: [
      {
        id: '1',
        user: 'Robert S.',
        avatar: '',
        rating: 5,
        date: 'March 24, 2025',
        title: 'Next-gen gaming at its finest',
        content:
          'The load times are almost non-existent compared to previous generation. Ray tracing makes games like Cyberpunk look incredible. Game Pass is the best value in gaming.',
        verified: true,
      },
      {
        id: '2',
        user: 'Lisa J.',
        avatar: '',
        rating: 4,
        date: 'March 21, 2025',
        title: 'Great but limited storage',
        content:
          'The performance is amazing but the 1TB storage fills up quickly with modern games. Recommend getting the expansion card.',
        verified: true,
      },
    ],
    faqs: [
      {
        id: '1',
        user: 'Mark P.',
        question: 'Can I play my Xbox One games on this console?',
        answers: [
          {
            id: '1-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the Xbox Series X is backward compatible with thousands of games from Xbox One, Xbox 360, and original Xbox. Many games receive automatic enhancements on Series X.',
            date: 'March 22, 2025',
          },
        ],
        date: 'March 20, 2025',
      },
      {
        id: '2',
        user: 'Nicole C.',
        question: 'How many controllers come with the console?',
        answers: [
          {
            id: '2-1',
            user: 'MegaMart Support',
            answer:
              'The Xbox Series X comes with one wireless controller. Additional controllers can be purchased separately.',
            date: 'March 23, 2025',
          },
        ],
        date: 'March 22, 2025',
      },
    ],
    images: [
      'https://images.pexels.com/photos/3945659/pexels-photo-3945659.jpeg',
      'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg',
      'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg',
      'https://images.pexels.com/photos/13861/IMG_3496bfree.jpg',
    ],
    featureImage:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735469255/Rectangle_5_kdg7xg.jpg',
    stock: 0,
    categoryId: 'watch',
    isNew: false,
    description: '',
  },
  {
    id: 'galaxy-watch5',
    name: 'Samsung Galaxy Watch 5',
    price: 279.99,
    originalPrice: 299.99,
    discount: 7,
    rating: 4.6,
    reviewsCount: 876,
    image:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1744967482/1628523512_T500-Plus-Pro-Smart-Watch_utipwv.jpg',
    brand: 'Samsung',

    slug: 'asjoisadjkas',
    status: 'ACTIVE',
    tags: ['sdf'],

    specs: {
      os: 'Wear OS',
      features: [
        'Bioelectrical Impedance',
        'Sleep Coaching',
        'Advanced Workout Tracking',
      ],

      displayType: 'AMOLED',
      batteryLife: 2,
      waterResistance: true,
      cellular: false,
      healthFeatures: ['Heart Rate', 'Blood Pressure', 'Body Composition'],
      colorOptions: ['Graphite', 'Silver', 'Pink Gold'],
    },

    isNew: true,
    stock: 0,
    categoryId: 'watch',
    isFeatured: false,
    isBestSeller: false,
    description: '',

    reviews: [
      {
        id: '1',
        user: 'Robert S.',
        avatar: '',
        rating: 5,
        date: 'March 24, 2025',
        title: 'Next-gen gaming at its finest',
        content:
          'The load times are almost non-existent compared to previous generation. Ray tracing makes games like Cyberpunk look incredible. Game Pass is the best value in gaming.',
        verified: true,
      },
      {
        id: '2',
        user: 'Lisa J.',
        avatar: '',
        rating: 4,
        date: 'March 21, 2025',
        title: 'Great but limited storage',
        content:
          'The performance is amazing but the 1TB storage fills up quickly with modern games. Recommend getting the expansion card.',
        verified: true,
      },
    ],
    faqs: [
      {
        id: '1',
        user: 'Mark P.',
        question: 'Can I play my Xbox One games on this console?',
        answers: [
          {
            id: '1-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the Xbox Series X is backward compatible with thousands of games from Xbox One, Xbox 360, and original Xbox. Many games receive automatic enhancements on Series X.',
            date: 'March 22, 2025',
          },
        ],
        date: 'March 20, 2025',
      },
      {
        id: '2',
        user: 'Nicole C.',
        question: 'How many controllers come with the console?',
        answers: [
          {
            id: '2-1',
            user: 'MegaMart Support',
            answer:
              'The Xbox Series X comes with one wireless controller. Additional controllers can be purchased separately.',
            date: 'March 23, 2025',
          },
        ],
        date: 'March 22, 2025',
      },
    ],
    images: [
      'https://images.pexels.com/photos/3945659/pexels-photo-3945659.jpeg',
      'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg',
      'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg',
      'https://images.pexels.com/photos/13861/IMG_3496bfree.jpg',
    ],
    featureImage:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735469255/Rectangle_5_kdg7xg.jpg',
  },
  {
    id: 'fitbit-sense2',
    name: 'Fitbit Sense 2',
    price: 299.95,
    originalPrice: 329.95,
    discount: 9,
    rating: 4.5,
    reviewsCount: 543,
    image:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1744967489/1700482104_watch_9_max_4_kpfmal.jpg',
    brand: 'Fitbit',
    slug: 'asdfsadf',
    status: 'ACTIVE',
    tags: ['er'],
    specs: {
      os: 'Fitbit OS',
      features: ['Stress Management', 'Skin Temperature', 'EDA Scan'],
      displayType: 'AMOLED',
      batteryLife: 6,
      waterResistance: true,
      cellular: false,
      healthFeatures: ['Heart Rate', 'SpO2', 'Sleep Score'],
      colorOptions: ['Shadow Grey', 'Lunar White'],
    },
    isBestSeller: true,
    stock: 0,
    categoryId: 'watch',
    isNew: false,
    isFeatured: false,
    description: '',
    reviews: [
      {
        id: '1',
        user: 'Robert S.',
        avatar: '',
        rating: 5,
        date: 'March 24, 2025',
        title: 'Next-gen gaming at its finest',
        content:
          'The load times are almost non-existent compared to previous generation. Ray tracing makes games like Cyberpunk look incredible. Game Pass is the best value in gaming.',
        verified: true,
      },
      {
        id: '2',
        user: 'Lisa J.',
        avatar: '',
        rating: 4,
        date: 'March 21, 2025',
        title: 'Great but limited storage',
        content:
          'The performance is amazing but the 1TB storage fills up quickly with modern games. Recommend getting the expansion card.',
        verified: true,
      },
    ],
    faqs: [
      {
        id: '1',
        user: 'Mark P.',
        question: 'Can I play my Xbox One games on this console?',
        answers: [
          {
            id: '1-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the Xbox Series X is backward compatible with thousands of games from Xbox One, Xbox 360, and original Xbox. Many games receive automatic enhancements on Series X.',
            date: 'March 22, 2025',
          },
        ],
        date: 'March 20, 2025',
      },
      {
        id: '2',
        user: 'Nicole C.',
        question: 'How many controllers come with the console?',
        answers: [
          {
            id: '2-1',
            user: 'MegaMart Support',
            answer:
              'The Xbox Series X comes with one wireless controller. Additional controllers can be purchased separately.',
            date: 'March 23, 2025',
          },
        ],
        date: 'March 22, 2025',
      },
    ],
    images: [
      'https://images.pexels.com/photos/3945659/pexels-photo-3945659.jpeg',
      'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg',
      'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg',
      'https://images.pexels.com/photos/13861/IMG_3496bfree.jpg',
    ],
    featureImage:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735469255/Rectangle_5_kdg7xg.jpg',
  },
  {
    id: 'garmin-venu2',
    name: 'Garmin Venu 2',
    price: 349.99,
    originalPrice: 399.99,
    discount: 13,
    rating: 4.7,
    reviewsCount: 765,
    status: 'ACTIVE',
    slug: 'asfdsadf',
    tags: ['werr'],
    image:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1744967489/1700482104_watch_9_max_4_kpfmal.jpg',
    brand: 'Garmin',
    specs: {
      os: 'Garmin OS',
      features: ['Pulse Ox', 'Body Battery', 'Advanced Sleep Monitoring'],
      displayType: 'AMOLED',
      batteryLife: 11,
      waterResistance: true,
      cellular: false,
      healthFeatures: ['Heart Rate', 'Respiration', 'Hydration Tracking'],
      colorOptions: ['Slate', 'Silver'],
    },
    isFeatured: true,
    stock: 0,
    categoryId: 'watch',
    isNew: false,
    isBestSeller: false,
    description: '',
    reviews: [
      {
        id: '1',
        user: 'Robert S.',
        avatar: '',
        rating: 5,
        date: 'March 24, 2025',
        title: 'Next-gen gaming at its finest',
        content:
          'The load times are almost non-existent compared to previous generation. Ray tracing makes games like Cyberpunk look incredible. Game Pass is the best value in gaming.',
        verified: true,
      },
      {
        id: '2',
        user: 'Lisa J.',
        avatar: '',
        rating: 4,
        date: 'March 21, 2025',
        title: 'Great but limited storage',
        content:
          'The performance is amazing but the 1TB storage fills up quickly with modern games. Recommend getting the expansion card.',
        verified: true,
      },
    ],
    faqs: [
      {
        id: '1',
        user: 'Mark P.',
        question: 'Can I play my Xbox One games on this console?',
        answers: [
          {
            id: '1-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the Xbox Series X is backward compatible with thousands of games from Xbox One, Xbox 360, and original Xbox. Many games receive automatic enhancements on Series X.',
            date: 'March 22, 2025',
          },
        ],
        date: 'March 20, 2025',
      },
      {
        id: '2',
        user: 'Nicole C.',
        question: 'How many controllers come with the console?',
        answers: [
          {
            id: '2-1',
            user: 'MegaMart Support',
            answer:
              'The Xbox Series X comes with one wireless controller. Additional controllers can be purchased separately.',
            date: 'March 23, 2025',
          },
        ],
        date: 'March 22, 2025',
      },
    ],
    images: [
      'https://images.pexels.com/photos/3945659/pexels-photo-3945659.jpeg',
      'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg',
      'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg',
      'https://images.pexels.com/photos/13861/IMG_3496bfree.jpg',
    ],
    featureImage:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735469255/Rectangle_5_kdg7xg.jpg',
  },
  {
    id: 'huawei-watch-gt3',
    name: 'Huawei Watch GT 3',
    price: 199.99,
    originalPrice: 229.99,
    discount: 13,
    rating: 4.4,
    reviewsCount: 432,
    image:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1744967506/1700482104_watch_9_max_wcicmd.jpg',
    brand: 'Huawei',
    slug: 'asfsdfasdf',
    status: 'ACTIVE',
    tags: ['wer'],
    specs: {
      os: 'HarmonyOS',
      features: ['TruSeen 5.0+', 'TruSleep 2.0', 'Workout Modes'],
      displayType: 'AMOLED',
      batteryLife: 14,
      waterResistance: true,
      cellular: false,
      healthFeatures: ['Heart Rate', 'SpO2', 'Stress Monitoring'],
      colorOptions: ['Black', 'Brown', 'Silver'],
    },
    isNew: true,
    stock: 0,
    categoryId: 'watch',
    isFeatured: false,
    isBestSeller: false,
    description: '',
    reviews: [
      {
        id: '1',
        user: 'Robert S.',
        avatar: '',
        rating: 5,
        date: 'March 24, 2025',
        title: 'Next-gen gaming at its finest',
        content:
          'The load times are almost non-existent compared to previous generation. Ray tracing makes games like Cyberpunk look incredible. Game Pass is the best value in gaming.',
        verified: true,
      },
      {
        id: '2',
        user: 'Lisa J.',
        avatar: '',
        rating: 4,
        date: 'March 21, 2025',
        title: 'Great but limited storage',
        content:
          'The performance is amazing but the 1TB storage fills up quickly with modern games. Recommend getting the expansion card.',
        verified: true,
      },
    ],
    faqs: [
      {
        id: '1',
        user: 'Mark P.',
        question: 'Can I play my Xbox One games on this console?',
        answers: [
          {
            id: '1-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the Xbox Series X is backward compatible with thousands of games from Xbox One, Xbox 360, and original Xbox. Many games receive automatic enhancements on Series X.',
            date: 'March 22, 2025',
          },
        ],
        date: 'March 20, 2025',
      },
      {
        id: '2',
        user: 'Nicole C.',
        question: 'How many controllers come with the console?',
        answers: [
          {
            id: '2-1',
            user: 'MegaMart Support',
            answer:
              'The Xbox Series X comes with one wireless controller. Additional controllers can be purchased separately.',
            date: 'March 23, 2025',
          },
        ],
        date: 'March 22, 2025',
      },
    ],
    images: [
      'https://images.pexels.com/photos/3945659/pexels-photo-3945659.jpeg',
      'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg',
      'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg',
      'https://images.pexels.com/photos/13861/IMG_3496bfree.jpg',
    ],
    featureImage:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735469255/Rectangle_5_kdg7xg.jpg',
  },
  {
    id: 'amazfit-gtr4',
    name: 'Amazfit GTR 4',
    price: 199.99,
    originalPrice: 229.99,
    discount: 13,
    rating: 4.3,
    reviewsCount: 321,
    image:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1744967500/1744712990_x10_pro_max_chvzsa.jpg',
    brand: 'Amazfit',
    slug: 'asdfsafsdf',
    status: 'ACTIVE',
    tags: ['rrr'],
    specs: {
      os: 'Proprietary',
      features: ['150+ Sports Modes', 'Bluetooth Calls', 'Zepp OS 2.0'],
      displayType: 'AMOLED',
      batteryLife: 14,
      waterResistance: true,
      cellular: false,
      healthFeatures: ['Heart Rate', 'Blood Oxygen', 'Sleep Monitoring'],
      colorOptions: ['Infinite Black', 'Racetrack Grey'],
    },
    stock: 0,
    categoryId: 'watch',
    isNew: false,
    isFeatured: false,
    isBestSeller: false,
    description: '',
    reviews: [
      {
        id: '1',
        user: 'Robert S.',
        avatar: '',
        rating: 5,
        date: 'March 24, 2025',
        title: 'Next-gen gaming at its finest',
        content:
          'The load times are almost non-existent compared to previous generation. Ray tracing makes games like Cyberpunk look incredible. Game Pass is the best value in gaming.',
        verified: true,
      },
      {
        id: '2',
        user: 'Lisa J.',
        avatar: '',
        rating: 4,
        date: 'March 21, 2025',
        title: 'Great but limited storage',
        content:
          'The performance is amazing but the 1TB storage fills up quickly with modern games. Recommend getting the expansion card.',
        verified: true,
      },
    ],
    faqs: [
      {
        id: '1',
        user: 'Mark P.',
        question: 'Can I play my Xbox One games on this console?',
        answers: [
          {
            id: '1-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the Xbox Series X is backward compatible with thousands of games from Xbox One, Xbox 360, and original Xbox. Many games receive automatic enhancements on Series X.',
            date: 'March 22, 2025',
          },
        ],
        date: 'March 20, 2025',
      },
      {
        id: '2',
        user: 'Nicole C.',
        question: 'How many controllers come with the console?',
        answers: [
          {
            id: '2-1',
            user: 'MegaMart Support',
            answer:
              'The Xbox Series X comes with one wireless controller. Additional controllers can be purchased separately.',
            date: 'March 23, 2025',
          },
        ],
        date: 'March 22, 2025',
      },
    ],
    images: [
      'https://images.pexels.com/photos/3945659/pexels-photo-3945659.jpeg',
      'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg',
      'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg',
      'https://images.pexels.com/photos/13861/IMG_3496bfree.jpg',
    ],
    featureImage:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1735469255/Rectangle_5_kdg7xg.jpg',
  },

  {
    id: 'denim-jacket',
    name: 'Classic Denim Jacket',
    price: 59.99,
    originalPrice: 79.99,
    discount: 25,
    rating: 4.7,
    reviewsCount: 342,
    image:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294086/benjamin-r-SZoTel1Y4qc-unsplash_sfubon.jpg',
    categoryId: 'clothes',
    brand: 'aaa',
    isBestSeller: true,
    isFeatured: false,
    slug: 'sadlasdjasdfsdf',
    status: 'ACTIVE',
    tags: ['dddddd'],
    stock: 54,
    specs: {
      clotheType: 'Jeans',
      clotheSize: ['S', 'M', 'L', 'XL'],
      clotheColor: ['Blue', 'Black'],
      brand: "Levi's",
      stock: 15,
      isFeatured: true,
      isBestSeller: true,
      clotheSeason: ['Spring', 'Fall'],
    },
    isNew: false,
    description: '',

    features: [
      '12.9-inch Liquid Retina XDR display with ProMotion and True Tone',
      'M3 chip with 10-core CPU and 10-core GPU',
      '12MP Wide and 10MP Ultra Wide cameras with LiDAR Scanner',
      'Thunderbolt/USB 4 port for high-speed connections',
      'All-day battery life with fast charging',
    ],
    images: [
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294125/keagan-henman-xPJYL0l5Ii8-unsplash_ab956o.jpg',
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294107/bao-bao-mlKE8dEMc_8-unsplash_nyymxm.jpg',
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294104/christian-bolt-VW5VjskNXZ8-unsplash_ncxfeb.jpg',
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294103/brando-makes-branding-7WE1LbSc4zM-unsplash_airhsw.jpg',
    ],
    featureImage:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294094/geoffroy-danest-0fG6zACWGJY-unsplash_mtkqe6.jpg',
    reviews: [
      {
        id: '1',
        user: 'Michael J.',
        avatar: '',
        rating: 5,
        date: 'March 25, 2025',
        title: 'Desktop replacement in tablet form',
        content:
          "The M3 chip is incredibly powerful. I've replaced my laptop with this for most tasks including photo and video editing. The XDR display is absolutely stunning.",
        verified: true,
      },
      {
        id: '2',
        user: 'Sarah L.',
        avatar: '',
        rating: 5,
        date: 'March 22, 2025',
        title: 'Perfect for digital artists',
        content:
          'The combination of Apple Pencil and this display makes digital art creation a joy. The M3 chip handles large Procreate canvases without any lag.',
        verified: true,
      },
    ],
    faqs: [
      {
        id: '1',
        user: 'David K.',
        question: 'Does this support the new Apple Pencil Pro?',
        answers: [
          {
            id: '1-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the iPad Pro M3 is compatible with both the Apple Pencil Pro and the Apple Pencil (2nd generation).',
            date: 'March 23, 2025',
          },
        ],
        date: 'March 21, 2025',
      },
      {
        id: '2',
        user: 'Jessica M.',
        question: 'Can I connect an external display?',
        answers: [
          {
            id: '2-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the iPad Pro M3 supports external displays up to 6K resolution via its Thunderbolt/USB 4 port, including Apple Studio Display and Pro Display XDR.',
            date: 'March 24, 2025',
          },
        ],
        date: 'March 23, 2025',
      },
    ],
  },
  {
    id: 'summer-dress',
    name: 'Floral Summer Dress',
    price: 39.99,
    originalPrice: 49.99,
    discount: 20,
    rating: 4.8,
    reviewsCount: 215,
    image:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294104/benjamin-r-NxtxmmHc2OE-unsplash_sejmpd.jpg',
    categoryId: 'clothes',
    specs: {
      clotheType: 'Dresses',
      clotheSize: ['XS', 'S', 'M'],
      clotheColor: ['Pink', 'White', 'Yellow'],
      clotheSeason: ['Summer'],
    },
    slug: 'slkdlasdjfjasjfsj',
    status: 'ACTIVE',
    tags: ['adddd'],

    brand: 'Zara',
    stock: 8,
    isNew: true,
    isFeatured: false,
    isBestSeller: false,
    description: '',

    features: [
      '12.9-inch Liquid Retina XDR display with ProMotion and True Tone',
      'M3 chip with 10-core CPU and 10-core GPU',
      '12MP Wide and 10MP Ultra Wide cameras with LiDAR Scanner',
      'Thunderbolt/USB 4 port for high-speed connections',
      'All-day battery life with fast charging',
    ],
    images: [
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294078/ryan-hoffman-u6n1HrW0sdQ-unsplash_ldxpiu.jpg',
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294083/junko-nakase-Q-72wa9-7Dg-unsplash_e7svdr.jpg',
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294079/ryan-hoffman-czLSitCJ3Dw-unsplash_b8vso7.jpg',
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294087/rubens-nguyen-Fy7RX0gHZRM-unsplash_mrmcwb.jpg',
    ],
    featureImage:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294083/tuananh-blue-4u3_pQklVwc-unsplash_bwczmz.jpg',
    reviews: [
      {
        id: '1',
        user: 'Michael J.',
        avatar: '',
        rating: 5,
        date: 'March 25, 2025',
        title: 'Desktop replacement in tablet form',
        content:
          "The M3 chip is incredibly powerful. I've replaced my laptop with this for most tasks including photo and video editing. The XDR display is absolutely stunning.",
        verified: true,
      },
      {
        id: '2',
        user: 'Sarah L.',
        avatar: '',
        rating: 5,
        date: 'March 22, 2025',
        title: 'Perfect for digital artists',
        content:
          'The combination of Apple Pencil and this display makes digital art creation a joy. The M3 chip handles large Procreate canvases without any lag.',
        verified: true,
      },
    ],
    faqs: [
      {
        id: '1',
        user: 'David K.',
        question: 'Does this support the new Apple Pencil Pro?',
        answers: [
          {
            id: '1-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the iPad Pro M3 is compatible with both the Apple Pencil Pro and the Apple Pencil (2nd generation).',
            date: 'March 23, 2025',
          },
        ],
        date: 'March 21, 2025',
      },
      {
        id: '2',
        user: 'Jessica M.',
        question: 'Can I connect an external display?',
        answers: [
          {
            id: '2-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the iPad Pro M3 supports external displays up to 6K resolution via its Thunderbolt/USB 4 port, including Apple Studio Display and Pro Display XDR.',
            date: 'March 24, 2025',
          },
        ],
        date: 'March 23, 2025',
      },
    ],
  },
  {
    id: 'sneakers',
    name: 'Running Sneakers',
    price: 89.99,
    originalPrice: 99.99,
    discount: 10,
    rating: 4.6,
    reviewsCount: 178,
    image:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294125/keagan-henman-xPJYL0l5Ii8-unsplash_ab956o.jpg',
    categoryId: 'clothes',
    specs: {
      clotheType: 'Shoes',
      clotheSize: ['8', '9', '10', '11'],
      clotheColor: ['White', 'Black', 'Blue'],
      clotheSeason: ['All Season'],
    },
    slug: 'asfsdfsdf',
    status: 'ACTIVE',
    tags: ['addd'],
    brand: 'Nike',
    stock: 5,
    isNew: false,
    isFeatured: false,
    isBestSeller: false,
    description: '',

    features: [
      '12.9-inch Liquid Retina XDR display with ProMotion and True Tone',
      'M3 chip with 10-core CPU and 10-core GPU',
      '12MP Wide and 10MP Ultra Wide cameras with LiDAR Scanner',
      'Thunderbolt/USB 4 port for high-speed connections',
      'All-day battery life with fast charging',
    ],
    images: [
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294104/benjamin-r-NxtxmmHc2OE-unsplash_sejmpd.jpg',
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294099/benjamin-r-58jMNIfE2Xg-unsplash_dcymzx.jpg',
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294079/ryan-hoffman-czLSitCJ3Dw-unsplash_b8vso7.jpg',
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294097/benjamin-r-ECJWF1NxSpM-unsplash_cgszzm.jpg',
    ],
    featureImage:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294083/tuananh-blue-4u3_pQklVwc-unsplash_bwczmz.jpg',
    reviews: [
      {
        id: '1',
        user: 'Michael J.',
        avatar: '',
        rating: 5,
        date: 'March 25, 2025',
        title: 'Desktop replacement in tablet form',
        content:
          "The M3 chip is incredibly powerful. I've replaced my laptop with this for most tasks including photo and video editing. The XDR display is absolutely stunning.",
        verified: true,
      },
      {
        id: '2',
        user: 'Sarah L.',
        avatar: '',
        rating: 5,
        date: 'March 22, 2025',
        title: 'Perfect for digital artists',
        content:
          'The combination of Apple Pencil and this display makes digital art creation a joy. The M3 chip handles large Procreate canvases without any lag.',
        verified: true,
      },
    ],
    faqs: [
      {
        id: '1',
        user: 'David K.',
        question: 'Does this support the new Apple Pencil Pro?',
        answers: [
          {
            id: '1-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the iPad Pro M3 is compatible with both the Apple Pencil Pro and the Apple Pencil (2nd generation).',
            date: 'March 23, 2025',
          },
        ],
        date: 'March 21, 2025',
      },
      {
        id: '2',
        user: 'Jessica M.',
        question: 'Can I connect an external display?',
        answers: [
          {
            id: '2-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the iPad Pro M3 supports external displays up to 6K resolution via its Thunderbolt/USB 4 port, including Apple Studio Display and Pro Display XDR.',
            date: 'March 24, 2025',
          },
        ],
        date: 'March 23, 2025',
      },
    ],
  },
  {
    id: 'formal-shirt',
    name: 'Slim Fit Formal Shirt',
    price: 29.99,
    originalPrice: 39.99,
    discount: 26,
    rating: 4.5,
    reviewsCount: 432,
    image:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294087/rubens-nguyen-Fy7RX0gHZRM-unsplash_mrmcwb.jpg',
    categoryId: 'clothes',
    tags: ['aaadddd'],
    slug: 'asdfsddddd',
    status: 'ACTIVE',
    specs: {
      clotheType: 'Shirts',
      clotheSize: ['S', 'M', 'L'],
      clotheColor: ['White', 'Blue', 'Gray'],
      clotheSeason: ['All Season'],
    },
    brand: 'H&M',
    stock: 12,
    isBestSeller: true,
    isNew: false,
    isFeatured: false,
    description: '',

    features: [
      '12.9-inch Liquid Retina XDR display with ProMotion and True Tone',
      'M3 chip with 10-core CPU and 10-core GPU',
      '12MP Wide and 10MP Ultra Wide cameras with LiDAR Scanner',
      'Thunderbolt/USB 4 port for high-speed connections',
      'All-day battery life with fast charging',
    ],
    images: [
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294095/benjamin-r-ItqFmSxKnIg-unsplash_ftk4vh.jpg',
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294094/benjamin-r-WdhmRPvMn7A-unsplash_ymevug.jpg',
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294091/benjamin-r-KF-q_SGqswg-unsplash_yctvuq.jpg',
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294086/benjamin-r-SZoTel1Y4qc-unsplash_sfubon.jpg',
    ],
    featureImage:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294083/tuananh-blue-4u3_pQklVwc-unsplash_bwczmz.jpg',
    reviews: [
      {
        id: '1',
        user: 'Michael J.',
        avatar: '',
        rating: 5,
        date: 'March 25, 2025',
        title: 'Desktop replacement in tablet form',
        content:
          "The M3 chip is incredibly powerful. I've replaced my laptop with this for most tasks including photo and video editing. The XDR display is absolutely stunning.",
        verified: true,
      },
      {
        id: '2',
        user: 'Sarah L.',
        avatar: '',
        rating: 5,
        date: 'March 22, 2025',
        title: 'Perfect for digital artists',
        content:
          'The combination of Apple Pencil and this display makes digital art creation a joy. The M3 chip handles large Procreate canvases without any lag.',
        verified: true,
      },
    ],
    faqs: [
      {
        id: '1',
        user: 'David K.',
        question: 'Does this support the new Apple Pencil Pro?',
        answers: [
          {
            id: '1-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the iPad Pro M3 is compatible with both the Apple Pencil Pro and the Apple Pencil (2nd generation).',
            date: 'March 23, 2025',
          },
        ],
        date: 'March 21, 2025',
      },
      {
        id: '2',
        user: 'Jessica M.',
        question: 'Can I connect an external display?',
        answers: [
          {
            id: '2-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the iPad Pro M3 supports external displays up to 6K resolution via its Thunderbolt/USB 4 port, including Apple Studio Display and Pro Display XDR.',
            date: 'March 24, 2025',
          },
        ],
        date: 'March 23, 2025',
      },
    ],
  },
  {
    id: 'yoga-pants',
    name: 'High-Waist Yoga Pants',
    price: 34.99,
    originalPrice: 44.99,
    discount: 22,
    rating: 4.8,
    reviewsCount: 89,
    image:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294091/benjamin-r-KF-q_SGqswg-unsplash_yctvuq.jpg',
    categoryId: 'clothes',
    slug: 'asdsadfsdf',
    status: 'ACTIVE',
    tags: ['adrrry'],
    specs: {
      clotheType: 'Activewear',
      clotheSize: ['XS', 'S', 'M', 'L'],
      clotheColor: ['Black', 'Gray', 'Blue'],
      clotheSeason: ['All Season'],
    },
    brand: 'Lululemon',
    stock: 20,
    isFeatured: true,
    isNew: false,
    isBestSeller: false,
    description: '',

    features: [
      '12.9-inch Liquid Retina XDR display with ProMotion and True Tone',
      'M3 chip with 10-core CPU and 10-core GPU',
      '12MP Wide and 10MP Ultra Wide cameras with LiDAR Scanner',
      'Thunderbolt/USB 4 port for high-speed connections',
      'All-day battery life with fast charging',
    ],
    images: [
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294083/junko-nakase-Q-72wa9-7Dg-unsplash_e7svdr.jpg',
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294083/tuananh-blue-4u3_pQklVwc-unsplash_bwczmz.jpg',
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294079/ryan-hoffman-czLSitCJ3Dw-unsplash_b8vso7.jpg',
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294078/ryan-hoffman-u6n1HrW0sdQ-unsplash_ldxpiu.jpg',
    ],
    featureImage:
      'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294083/tuananh-blue-4u3_pQklVwc-unsplash_bwczmz.jpg',
    reviews: [
      {
        id: '1',
        user: 'Michael J.',
        avatar: '',
        rating: 5,
        date: 'March 25, 2025',
        title: 'Desktop replacement in tablet form',
        content:
          "The M3 chip is incredibly powerful. I've replaced my laptop with this for most tasks including photo and video editing. The XDR display is absolutely stunning.",
        verified: true,
      },
      {
        id: '2',
        user: 'Sarah L.',
        avatar: '',
        rating: 5,
        date: 'March 22, 2025',
        title: 'Perfect for digital artists',
        content:
          'The combination of Apple Pencil and this display makes digital art creation a joy. The M3 chip handles large Procreate canvases without any lag.',
        verified: true,
      },
    ],
    faqs: [
      {
        id: '1',
        user: 'David K.',
        question: 'Does this support the new Apple Pencil Pro?',
        answers: [
          {
            id: '1-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the iPad Pro M3 is compatible with both the Apple Pencil Pro and the Apple Pencil (2nd generation).',
            date: 'March 23, 2025',
          },
        ],
        date: 'March 21, 2025',
      },
      {
        id: '2',
        user: 'Jessica M.',
        question: 'Can I connect an external display?',
        answers: [
          {
            id: '2-1',
            user: 'MegaMart Support',
            answer:
              'Yes, the iPad Pro M3 supports external displays up to 6K resolution via its Thunderbolt/USB 4 port, including Apple Studio Display and Pro Display XDR.',
            date: 'March 24, 2025',
          },
        ],
        date: 'March 23, 2025',
      },
    ],
  },
  // {
  //   id: 'graphic-tee',
  //   name: 'Vintage Graphic T-Shirt',
  //   price: 19.99,
  //   originalPrice: 24.99,
  //   discount: 20,
  //   rating: 4.4,
  //   reviewsCount: 287,
  //   image:
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294106/sincerely-media-9ShY-Tq70Mc-unsplash_naofeo.jpg',
  //   categoryId: 'clothes',
  //   clotheType: 'T-Shirts',
  //   clotheSize: ['S', 'M', 'L', 'XL'],
  //   clotheColor: ['Black', 'White', 'Red'],
  //   brand: 'Urban Outfitters',
  //   stock: 7,
  //   clotheSeason: ['Summer'],
  //   isNew: false,
  //   isFeatured: false,
  //   isBestSeller: false,
  //   description: '',

  //   features: [
  //     '12.9-inch Liquid Retina XDR display with ProMotion and True Tone',
  //     'M3 chip with 10-core CPU and 10-core GPU',
  //     '12MP Wide and 10MP Ultra Wide cameras with LiDAR Scanner',
  //     'Thunderbolt/USB 4 port for high-speed connections',
  //     'All-day battery life with fast charging',
  //   ],
  //   images: [
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294078/ryan-hoffman-u6n1HrW0sdQ-unsplash_ldxpiu.jpg',
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294083/junko-nakase-Q-72wa9-7Dg-unsplash_e7svdr.jpg',
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294079/ryan-hoffman-czLSitCJ3Dw-unsplash_b8vso7.jpg',
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294087/rubens-nguyen-Fy7RX0gHZRM-unsplash_mrmcwb.jpg',
  //   ],
  //   featureImage:
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745294083/tuananh-blue-4u3_pQklVwc-unsplash_bwczmz.jpg',
  //   reviews: [
  //     {
  //       id: '1',
  //       user: 'Michael J.',
  //       avatar: '',
  //       rating: 5,
  //       date: 'March 25, 2025',
  //       title: 'Desktop replacement in tablet form',
  //       content:
  //         "The M3 chip is incredibly powerful. I've replaced my laptop with this for most tasks including photo and video editing. The XDR display is absolutely stunning.",
  //       verified: true,
  //     },
  //     {
  //       id: '2',
  //       user: 'Sarah L.',
  //       avatar: '',
  //       rating: 5,
  //       date: 'March 22, 2025',
  //       title: 'Perfect for digital artists',
  //       content:
  //         'The combination of Apple Pencil and this display makes digital art creation a joy. The M3 chip handles large Procreate canvases without any lag.',
  //       verified: true,
  //     },
  //   ],
  //   faqs: [
  //     {
  //       id: '1',
  //       user: 'David K.',
  //       question: 'Does this support the new Apple Pencil Pro?',
  //       answers: [
  //         {
  //           id: '1-1',
  //           user: 'MegaMart Support',
  //           answer:
  //             'Yes, the iPad Pro M3 is compatible with both the Apple Pencil Pro and the Apple Pencil (2nd generation).',
  //           date: 'March 23, 2025',
  //         },
  //       ],
  //       date: 'March 21, 2025',
  //     },
  //     {
  //       id: '2',
  //       user: 'Jessica M.',
  //       question: 'Can I connect an external display?',
  //       answers: [
  //         {
  //           id: '2-1',
  //           user: 'MegaMart Support',
  //           answer:
  //             'Yes, the iPad Pro M3 supports external displays up to 6K resolution via its Thunderbolt/USB 4 port, including Apple Studio Display and Pro Display XDR.',
  //           date: 'March 24, 2025',
  //         },
  //       ],
  //       date: 'March 23, 2025',
  //     },
  //   ],
  // },

  // {
  //   id: 'diamond-engagement-ring',
  //   name: 'Solitaire Diamond Engagement Ring',
  //   price: 1999.99,
  //   originalPrice: 2499.99,
  //   discount: 20,
  //   rating: 4.9,
  //   reviewsCount: 342,
  //   image:
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302051/juan-burgos-3_XeNGVbTQA-unsplash_lzj5sf.jpg',
  //   categoryId: 'jewellery',
  //   subCategoryId: 'Rings',
  //   material: 'Diamond',
  //   brand: 'Tiffany & Co.',
  //   stock: 3,
  //   isFeatured: true,
  //   isBestSeller: true,
  //   tags: ['Engagement', 'Wedding', '14K Gold'],
  //   gemstone: 'Diamond',
  //   isNew: false,
  //   description: '',

  //   features: [
  //     '12.9-inch Liquid Retina XDR display with ProMotion and True Tone',
  //     'M3 chip with 10-core CPU and 10-core GPU',
  //     '12MP Wide and 10MP Ultra Wide cameras with LiDAR Scanner',
  //     'Thunderbolt/USB 4 port for high-speed connections',
  //     'All-day battery life with fast charging',
  //   ],
  //   images: [
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302051/juan-burgos-3_XeNGVbTQA-unsplash_lzj5sf.jpg',
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302045/mansi-shah-C-XcZckjKQM-unsplash_wppxnu.jpg',
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302042/one-carat-store-D9vqwfE7YGI-unsplash_qh34od.jpg',
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302040/max-ducourneau-6uv43p1ePrk-unsplash_yi1qve.jpg',
  //   ],
  //   featureImage:
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302040/max-ducourneau-6uv43p1ePrk-unsplash_yi1qve.jpg',
  //   reviews: [
  //     {
  //       id: '1',
  //       user: 'Michael J.',
  //       avatar: '',
  //       rating: 5,
  //       date: 'March 25, 2025',
  //       title: 'Desktop replacement in tablet form',
  //       content:
  //         "The M3 chip is incredibly powerful. I've replaced my laptop with this for most tasks including photo and video editing. The XDR display is absolutely stunning.",
  //       verified: true,
  //     },
  //     {
  //       id: '2',
  //       user: 'Sarah L.',
  //       avatar: '',
  //       rating: 5,
  //       date: 'March 22, 2025',
  //       title: 'Perfect for digital artists',
  //       content:
  //         'The combination of Apple Pencil and this display makes digital art creation a joy. The M3 chip handles large Procreate canvases without any lag.',
  //       verified: true,
  //     },
  //   ],
  //   faqs: [
  //     {
  //       id: '1',
  //       user: 'David K.',
  //       question: 'Does this support the new Apple Pencil Pro?',
  //       answers: [
  //         {
  //           id: '1-1',
  //           user: 'MegaMart Support',
  //           answer:
  //             'Yes, the iPad Pro M3 is compatible with both the Apple Pencil Pro and the Apple Pencil (2nd generation).',
  //           date: 'March 23, 2025',
  //         },
  //       ],
  //       date: 'March 21, 2025',
  //     },
  //     {
  //       id: '2',
  //       user: 'Jessica M.',
  //       question: 'Can I connect an external display?',
  //       answers: [
  //         {
  //           id: '2-1',
  //           user: 'MegaMart Support',
  //           answer:
  //             'Yes, the iPad Pro M3 supports external displays up to 6K resolution via its Thunderbolt/USB 4 port, including Apple Studio Display and Pro Display XDR.',
  //           date: 'March 24, 2025',
  //         },
  //       ],
  //       date: 'March 23, 2025',
  //     },
  //   ],
  // },
  // {
  //   id: 'pearl-necklace',
  //   name: 'Classic Pearl Necklace',
  //   price: 499.99,
  //   originalPrice: 599.99,
  //   discount: 17,
  //   rating: 4.7,
  //   reviewsCount: 215,
  //   image:
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302045/mansi-shah-C-XcZckjKQM-unsplash_wppxnu.jpg',
  //   categoryId: 'jewellery',
  //   subCategoryId: 'Necklaces',
  //   material: 'Pearl',
  //   brand: 'Mikimoto',
  //   stock: 8,
  //   isNew: true,
  //   tags: ['Elegant', 'Timeless'],
  //   gemstone: 'Pearl',
  //   isFeatured: false,
  //   isBestSeller: false,
  //   description: '',

  //   features: [
  //     '12.9-inch Liquid Retina XDR display with ProMotion and True Tone',
  //     'M3 chip with 10-core CPU and 10-core GPU',
  //     '12MP Wide and 10MP Ultra Wide cameras with LiDAR Scanner',
  //     'Thunderbolt/USB 4 port for high-speed connections',
  //     'All-day battery life with fast charging',
  //   ],
  //   images: [
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302040/mansi-shah-6gTgeDgbb-E-unsplash_hcvslw.jpg',
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302045/mansi-shah-C-XcZckjKQM-unsplash_wppxnu.jpg',
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302035/harper-sunday-Vya9Ji2Eg6A-unsplash_uhdswv.jpg',
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302033/andres-vera-202NAwjisYA-unsplash_nmtfw9.jpg',
  //   ],
  //   featureImage:
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302035/manish-jadhav-kC6GVlaCCzQ-unsplash_hc1ldt.jpg',
  //   reviews: [
  //     {
  //       id: '1',
  //       user: 'Michael J.',
  //       avatar: '',
  //       rating: 5,
  //       date: 'March 25, 2025',
  //       title: 'Desktop replacement in tablet form',
  //       content:
  //         "The M3 chip is incredibly powerful. I've replaced my laptop with this for most tasks including photo and video editing. The XDR display is absolutely stunning.",
  //       verified: true,
  //     },
  //     {
  //       id: '2',
  //       user: 'Sarah L.',
  //       avatar: '',
  //       rating: 5,
  //       date: 'March 22, 2025',
  //       title: 'Perfect for digital artists',
  //       content:
  //         'The combination of Apple Pencil and this display makes digital art creation a joy. The M3 chip handles large Procreate canvases without any lag.',
  //       verified: true,
  //     },
  //   ],
  //   faqs: [
  //     {
  //       id: '1',
  //       user: 'David K.',
  //       question: 'Does this support the new Apple Pencil Pro?',
  //       answers: [
  //         {
  //           id: '1-1',
  //           user: 'MegaMart Support',
  //           answer:
  //             'Yes, the iPad Pro M3 is compatible with both the Apple Pencil Pro and the Apple Pencil (2nd generation).',
  //           date: 'March 23, 2025',
  //         },
  //       ],
  //       date: 'March 21, 2025',
  //     },
  //     {
  //       id: '2',
  //       user: 'Jessica M.',
  //       question: 'Can I connect an external display?',
  //       answers: [
  //         {
  //           id: '2-1',
  //           user: 'MegaMart Support',
  //           answer:
  //             'Yes, the iPad Pro M3 supports external displays up to 6K resolution via its Thunderbolt/USB 4 port, including Apple Studio Display and Pro Display XDR.',
  //           date: 'March 24, 2025',
  //         },
  //       ],
  //       date: 'March 23, 2025',
  //     },
  //   ],
  // },
  // {
  //   id: 'gold-bangle',
  //   name: '18K Gold Bangle Bracelet',
  //   price: 899.99,
  //   originalPrice: 999.99,
  //   discount: 10,
  //   rating: 4.6,
  //   reviewsCount: 178,
  //   image:
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302042/one-carat-store-D9vqwfE7YGI-unsplash_qh34od.jpg',
  //   categoryId: 'jewellery',

  //   brand: 'Cartier',
  //   stock: 5,
  //   tags: ['Luxury', 'Minimalist'],
  //   isNew: false,
  //   isFeatured: false,
  //   isBestSeller: false,
  //   description: '',
  //   subCategoryId: 'Bracelets',

  //   features: [
  //     '12.9-inch Liquid Retina XDR display with ProMotion and True Tone',
  //     'M3 chip with 10-core CPU and 10-core GPU',
  //     '12MP Wide and 10MP Ultra Wide cameras with LiDAR Scanner',
  //     'Thunderbolt/USB 4 port for high-speed connections',
  //     'All-day battery life with fast charging',
  //   ],
  //   images: [
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302035/manish-jadhav-kC6GVlaCCzQ-unsplash_hc1ldt.jpg',
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302031/aditya-sethia-hVqL2OpIISg-unsplash_r7ftfl.jpg',
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302031/sanjay-jain-bq_zoh2mTNQ-unsplash_bkucjt.jpg',
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302031/aditya-sethia-hVqL2OpIISg-unsplash_r7ftfl.jpg',
  //   ],
  //   featureImage:
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302031/aditya-sethia-hVqL2OpIISg-unsplash_r7ftfl.jpg',
  //   reviews: [
  //     {
  //       id: '1',
  //       user: 'Michael J.',
  //       avatar: '',
  //       rating: 5,
  //       date: 'March 25, 2025',
  //       title: 'Desktop replacement in tablet form',
  //       content:
  //         "The M3 chip is incredibly powerful. I've replaced my laptop with this for most tasks including photo and video editing. The XDR display is absolutely stunning.",
  //       verified: true,
  //     },
  //     {
  //       id: '2',
  //       user: 'Sarah L.',
  //       avatar: '',
  //       rating: 5,
  //       date: 'March 22, 2025',
  //       title: 'Perfect for digital artists',
  //       content:
  //         'The combination of Apple Pencil and this display makes digital art creation a joy. The M3 chip handles large Procreate canvases without any lag.',
  //       verified: true,
  //     },
  //   ],
  //   faqs: [
  //     {
  //       id: '1',
  //       user: 'David K.',
  //       question: 'Does this support the new Apple Pencil Pro?',
  //       answers: [
  //         {
  //           id: '1-1',
  //           user: 'MegaMart Support',
  //           answer:
  //             'Yes, the iPad Pro M3 is compatible with both the Apple Pencil Pro and the Apple Pencil (2nd generation).',
  //           date: 'March 23, 2025',
  //         },
  //       ],
  //       date: 'March 21, 2025',
  //     },
  //     {
  //       id: '2',
  //       user: 'Jessica M.',
  //       question: 'Can I connect an external display?',
  //       answers: [
  //         {
  //           id: '2-1',
  //           user: 'MegaMart Support',
  //           answer:
  //             'Yes, the iPad Pro M3 supports external displays up to 6K resolution via its Thunderbolt/USB 4 port, including Apple Studio Display and Pro Display XDR.',
  //           date: 'March 24, 2025',
  //         },
  //       ],
  //       date: 'March 23, 2025',
  //     },
  //   ],
  // },
  // {
  //   id: 'silver-hoops',
  //   name: 'Sterling Silver Hoop Earrings',
  //   price: 129.99,
  //   originalPrice: 149.99,
  //   discount: 13,
  //   rating: 4.5,
  //   reviewsCount: 432,
  //   image:
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302040/max-ducourneau-6uv43p1ePrk-unsplash_yi1qve.jpg',
  //   categoryId: 'jewellery',

  //   material: 'Silver',
  //   brand: 'Pandora',
  //   stock: 12,
  //   isBestSeller: true,
  //   tags: ['Everyday', 'Versatile'],
  //   isNew: false,
  //   isFeatured: false,
  //   description: '',

  //   features: [
  //     '12.9-inch Liquid Retina XDR display with ProMotion and True Tone',
  //     'M3 chip with 10-core CPU and 10-core GPU',
  //     '12MP Wide and 10MP Ultra Wide cameras with LiDAR Scanner',
  //     'Thunderbolt/USB 4 port for high-speed connections',
  //     'All-day battery life with fast charging',
  //   ],
  //   images: [
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302023/anastasia-anastasia-cTM8psdeOTQ-unsplash_tec14n.jpg',
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302021/alex-azabache-y2ErhoE92KA-unsplash_j1kw8o.jpg',
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302017/eric-fung-Z0GZrpwcc5Y-unsplash_ik6fbj.jpg',
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302009/amina-atar-5nSIpSQ5mh0-unsplash_za9jez.jpg',
  //   ],
  //   featureImage:
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302017/eric-fung-Z0GZrpwcc5Y-unsplash_ik6fbj.jpg',
  //   reviews: [
  //     {
  //       id: '1',
  //       user: 'Michael J.',
  //       avatar: '',
  //       rating: 5,
  //       date: 'March 25, 2025',
  //       title: 'Desktop replacement in tablet form',
  //       content:
  //         "The M3 chip is incredibly powerful. I've replaced my laptop with this for most tasks including photo and video editing. The XDR display is absolutely stunning.",
  //       verified: true,
  //     },
  //     {
  //       id: '2',
  //       user: 'Sarah L.',
  //       avatar: '',
  //       rating: 5,
  //       date: 'March 22, 2025',
  //       title: 'Perfect for digital artists',
  //       content:
  //         'The combination of Apple Pencil and this display makes digital art creation a joy. The M3 chip handles large Procreate canvases without any lag.',
  //       verified: true,
  //     },
  //   ],
  //   faqs: [
  //     {
  //       id: '1',
  //       user: 'David K.',
  //       question: 'Does this support the new Apple Pencil Pro?',
  //       answers: [
  //         {
  //           id: '1-1',
  //           user: 'MegaMart Support',
  //           answer:
  //             'Yes, the iPad Pro M3 is compatible with both the Apple Pencil Pro and the Apple Pencil (2nd generation).',
  //           date: 'March 23, 2025',
  //         },
  //       ],
  //       date: 'March 21, 2025',
  //     },
  //     {
  //       id: '2',
  //       user: 'Jessica M.',
  //       question: 'Can I connect an external display?',
  //       answers: [
  //         {
  //           id: '2-1',
  //           user: 'MegaMart Support',
  //           answer:
  //             'Yes, the iPad Pro M3 supports external displays up to 6K resolution via its Thunderbolt/USB 4 port, including Apple Studio Display and Pro Display XDR.',
  //           date: 'March 24, 2025',
  //         },
  //       ],
  //       date: 'March 23, 2025',
  //     },
  //   ],
  // },
  // {
  //   id: 'luxury-watch',
  //   name: 'Luxury Diamond Watch',
  //   price: 3499.99,
  //   originalPrice: 3999.99,
  //   discount: 13,
  //   rating: 4.8,
  //   reviewsCount: 89,
  //   image:
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302040/mansi-shah-6gTgeDgbb-E-unsplash_hcvslw.jpg',
  //   categoryId: 'jewellery',

  //   material: 'Diamond',
  //   brand: 'Rolex',
  //   stock: 2,
  //   isFeatured: true,
  //   tags: ['Statement', 'Investment'],
  //   gemstone: 'Diamond',
  //   isNew: false,
  //   isBestSeller: false,
  //   description: '',

  //   features: [
  //     '12.9-inch Liquid Retina XDR display with ProMotion and True Tone',
  //     'M3 chip with 10-core CPU and 10-core GPU',
  //     '12MP Wide and 10MP Ultra Wide cameras with LiDAR Scanner',
  //     'Thunderbolt/USB 4 port for high-speed connections',
  //     'All-day battery life with fast charging',
  //   ],
  //   images: [
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302006/denny-muller-AKbE5xlIZXA-unsplash_jrwohu.jpg',
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302008/eve-maier-7uQQHORcTpc-unsplash_puweq4.jpg',
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302008/shivi-wiRc22tRqX4-unsplash_dgdn7a.jpg',
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302008/luisana-galicia-rGz2Z6tVaeg-unsplash_fdkyke.jpg',
  //   ],
  //   featureImage:
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302006/denny-muller-AKbE5xlIZXA-unsplash_jrwohu.jpg',
  //   reviews: [
  //     {
  //       id: '1',
  //       user: 'Michael J.',
  //       avatar: '',
  //       rating: 5,
  //       date: 'March 25, 2025',
  //       title: 'Desktop replacement in tablet form',
  //       content:
  //         "The M3 chip is incredibly powerful. I've replaced my laptop with this for most tasks including photo and video editing. The XDR display is absolutely stunning.",
  //       verified: true,
  //     },
  //     {
  //       id: '2',
  //       user: 'Sarah L.',
  //       avatar: '',
  //       rating: 5,
  //       date: 'March 22, 2025',
  //       title: 'Perfect for digital artists',
  //       content:
  //         'The combination of Apple Pencil and this display makes digital art creation a joy. The M3 chip handles large Procreate canvases without any lag.',
  //       verified: true,
  //     },
  //   ],
  //   faqs: [
  //     {
  //       id: '1',
  //       user: 'David K.',
  //       question: 'Does this support the new Apple Pencil Pro?',
  //       answers: [
  //         {
  //           id: '1-1',
  //           user: 'MegaMart Support',
  //           answer:
  //             'Yes, the iPad Pro M3 is compatible with both the Apple Pencil Pro and the Apple Pencil (2nd generation).',
  //           date: 'March 23, 2025',
  //         },
  //       ],
  //       date: 'March 21, 2025',
  //     },
  //     {
  //       id: '2',
  //       user: 'Jessica M.',
  //       question: 'Can I connect an external display?',
  //       answers: [
  //         {
  //           id: '2-1',
  //           user: 'MegaMart Support',
  //           answer:
  //             'Yes, the iPad Pro M3 supports external displays up to 6K resolution via its Thunderbolt/USB 4 port, including Apple Studio Display and Pro Display XDR.',
  //           date: 'March 24, 2025',
  //         },
  //       ],
  //       date: 'March 23, 2025',
  //     },
  //   ],
  // },
  // {
  //   id: 'gold-pendant',
  //   name: '14K Gold Pendant Necklace',
  //   price: 299.99,
  //   originalPrice: 349.99,
  //   discount: 14,
  //   rating: 4.4,
  //   reviewsCount: 287,
  //   image:
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745301988/lilartsy-ZhmbakzCBtk-unsplash_scsasb.jpg',
  //   categoryId: 'jewellery',
  //   subCategoryId: 'Necklaces',
  //   material: 'Gold',
  //   brand: 'Kay Jewelers',
  //   stock: 7,
  //   tags: ['Delicate', 'Everyday'],
  //   isNew: false,
  //   isFeatured: false,
  //   isBestSeller: false,
  //   description: '',

  //   features: [
  //     '12.9-inch Liquid Retina XDR display with ProMotion and True Tone',
  //     'M3 chip with 10-core CPU and 10-core GPU',
  //     '12MP Wide and 10MP Ultra Wide cameras with LiDAR Scanner',
  //     'Thunderbolt/USB 4 port for high-speed connections',
  //     'All-day battery life with fast charging',
  //   ],
  //   images: [
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302006/denny-muller-AKbE5xlIZXA-unsplash_jrwohu.jpg',
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302001/amina-atar-aY8cb0w9vsM-unsplash_h3nmau.jpg',
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302002/ardy-arjun-w5AKnh07ECg-unsplash_hqvfm7.jpg',
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302005/kateryna-hliznitsova-pjrPWwwYx1I-unsplash_udbbda.jpg',
  //   ],
  //   featureImage:
  //     'https://res.cloudinary.com/dd7uhuhan/image/upload/v1745302006/denny-muller-AKbE5xlIZXA-unsplash_jrwohu.jpg',
  //   reviews: [
  //     {
  //       id: '1',
  //       user: 'Michael J.',
  //       avatar: '',
  //       rating: 5,
  //       date: 'March 25, 2025',
  //       title: 'Desktop replacement in tablet form',
  //       content:
  //         "The M3 chip is incredibly powerful. I've replaced my laptop with this for most tasks including photo and video editing. The XDR display is absolutely stunning.",
  //       verified: true,
  //     },
  //     {
  //       id: '2',
  //       user: 'Sarah L.',
  //       avatar: '',
  //       rating: 5,
  //       date: 'March 22, 2025',
  //       title: 'Perfect for digital artists',
  //       content:
  //         'The combination of Apple Pencil and this display makes digital art creation a joy. The M3 chip handles large Procreate canvases without any lag.',
  //       verified: true,
  //     },
  //   ],
  //   faqs: [
  //     {
  //       id: '1',
  //       user: 'David K.',
  //       question: 'Does this support the new Apple Pencil Pro?',
  //       answers: [
  //         {
  //           id: '1-1',
  //           user: 'MegaMart Support',
  //           answer:
  //             'Yes, the iPad Pro M3 is compatible with both the Apple Pencil Pro and the Apple Pencil (2nd generation).',
  //           date: 'March 23, 2025',
  //         },
  //       ],
  //       date: 'March 21, 2025',
  //     },
  //     {
  //       id: '2',
  //       user: 'Jessica M.',
  //       question: 'Can I connect an external display?',
  //       answers: [
  //         {
  //           id: '2-1',
  //           user: 'MegaMart Support',
  //           answer:
  //             'Yes, the iPad Pro M3 supports external displays up to 6K resolution via its Thunderbolt/USB 4 port, including Apple Studio Display and Pro Display XDR.',
  //           date: 'March 24, 2025',
  //         },
  //       ],
  //       date: 'March 23, 2025',
  //     },
  //   ],
  // },
]

export const categories = [
  { id: '1', name: 'Electronics', slug: 'electronics', parentId: null },
  { id: '2', name: 'Mobile Phones', slug: 'mobile-phones', parentId: '1' },
  { id: '3', name: 'Laptops', slug: 'laptops', parentId: '1' },
  { id: '4', name: 'Home', slug: 'home', parentId: null },
]

export const cate = [
  {
    id: 'c0ed33cb-0c15-40e4-98b1-e7d7ae1c91fe',
    name: 'Fun',
    nameBangla: 'মজা',
    slug: 'fun',
    parentId: '58bd5d0b-c99e-4fff-8884-e474e0829079',
    level: 2,
    isActive: true,
    createdAt: '2025-08-27T16:51:53.426Z',
    updatedAt: '2025-08-27T16:51:53.426Z',
    parent: {
      id: '58bd5d0b-c99e-4fff-8884-e474e0829079',
      name: 'Electronics',
      nameBangla: 'ইলেকট্রনিক্স',
      slug: 'electronics',
      parentId: null,
      level: 1,
      isActive: true,
      createdAt: '2025-08-22T11:14:38.924Z',
      updatedAt: '2025-08-22T11:14:38.924Z',
    },
  },
  {
    id: 'ff45e467-d3d6-4619-abd9-5703668fc174',
    name: 'Apple',
    nameBangla: 'অ্যাপল',
    slug: 'apple',
    parentId: '825c7b3d-52c4-440d-b2fe-7f8b518b5078',
    level: 3,
    isActive: true,
    createdAt: '2025-08-27T16:51:28.268Z',
    updatedAt: '2025-08-27T16:51:28.268Z',
    parent: {
      id: '825c7b3d-52c4-440d-b2fe-7f8b518b5078',
      name: 'Mobile',
      nameBangla: 'মোবাইল',
      slug: 'mobile',
      parentId: '58bd5d0b-c99e-4fff-8884-e474e0829079',
      level: 2,
      isActive: true,
      createdAt: '2025-08-22T11:14:53.253Z',
      updatedAt: '2025-08-22T11:14:53.253Z',
    },
  },
  {
    id: '16d45d30-5131-4c0f-914d-4bb9330e3b6c',
    name: 'Android',
    nameBangla: 'অ্যান্ড্রয়েড',
    slug: 'android',
    parentId: '825c7b3d-52c4-440d-b2fe-7f8b518b5078',
    level: 3,
    isActive: true,
    createdAt: '2025-08-27T16:51:00.683Z',
    updatedAt: '2025-08-27T16:51:00.683Z',
    parent: {
      id: '825c7b3d-52c4-440d-b2fe-7f8b518b5078',
      name: 'Mobile',
      nameBangla: 'মোবাইল',
      slug: 'mobile',
      parentId: '58bd5d0b-c99e-4fff-8884-e474e0829079',
      level: 2,
      isActive: true,
      createdAt: '2025-08-22T11:14:53.253Z',
      updatedAt: '2025-08-22T11:14:53.253Z',
    },
  },
  {
    id: 'ff5c76e0-77c0-4305-9016-66238abcd6b7',
    name: 'Naklas',
    nameBangla: 'নেকলেস',
    slug: 'naklas',
    parentId: 'a6648321-76df-437b-b351-4216691b775d',
    level: 2,
    isActive: true,
    createdAt: '2025-08-22T11:48:45.760Z',
    updatedAt: '2025-08-22T11:48:45.760Z',
    parent: {
      id: 'a6648321-76df-437b-b351-4216691b775d',
      name: 'Jewellery',
      nameBangla: 'গহনা',
      slug: 'jewellery',
      parentId: null,
      level: 1,
      isActive: true,
      createdAt: '2025-08-22T11:48:30.771Z',
      updatedAt: '2025-08-22T11:48:30.771Z',
    },
  },
  {
    id: 'a6648321-76df-437b-b351-4216691b775d',
    name: 'Jewellery',
    nameBangla: 'গহনা',
    slug: 'jewellery',
    parentId: null,
    level: 1,
    isActive: true,
    createdAt: '2025-08-22T11:48:30.771Z',
    updatedAt: '2025-08-22T11:48:30.771Z',
    parent: null,
  },
  {
    id: '825c7b3d-52c4-440d-b2fe-7f8b518b5078',
    name: 'Mobile',
    nameBangla: 'মোবাইল',
    slug: 'mobile',
    parentId: '58bd5d0b-c99e-4fff-8884-e474e0829079',
    level: 2,
    isActive: true,
    createdAt: '2025-08-22T11:14:53.253Z',
    updatedAt: '2025-08-22T11:14:53.253Z',
    parent: {
      id: '58bd5d0b-c99e-4fff-8884-e474e0829079',
      name: 'Electronics',
      nameBangla: 'ইলেকট্রনিক্স',
      slug: 'electronics',
      parentId: null,
      level: 1,
      isActive: true,
      createdAt: '2025-08-22T11:14:38.924Z',
      updatedAt: '2025-08-22T11:14:38.924Z',
    },
  },
  {
    id: '58bd5d0b-c99e-4fff-8884-e474e0829079',
    name: 'Electronics',
    nameBangla: 'ইলেকট্রনিক্স',
    slug: 'electronics',
    parentId: null,
    level: 1,
    isActive: true,
    createdAt: '2025-08-22T11:14:38.924Z',
    updatedAt: '2025-08-22T11:14:38.924Z',
    parent: null,
  },
  {
    id: '830bdfa6-1a03-4205-ace4-77054c0c6d84',
    name: 'Man',
    nameBangla: 'পুরুষ',
    slug: 'man',
    parentId: '1f0481ce-b54f-44d3-91e5-bf72c0bdb9f2',
    level: 2,
    isActive: true,
    createdAt: '2025-08-22T11:06:12.600Z',
    updatedAt: '2025-08-22T11:06:12.600Z',
    parent: {
      id: '1f0481ce-b54f-44d3-91e5-bf72c0bdb9f2',
      name: 'Cloth',
      nameBangla: 'কাপড়',
      slug: 'cloth',
      parentId: null,
      level: 1,
      isActive: true,
      createdAt: '2025-08-22T11:05:54.013Z',
      updatedAt: '2025-08-22T11:05:54.013Z',
    },
  },
  {
    id: '1f0481ce-b54f-44d3-91e5-bf72c0bdb9f2',
    name: 'Cloth',
    nameBangla: 'কাপড়',
    slug: 'cloth',
    parentId: null,
    level: 1,
    isActive: true,
    createdAt: '2025-08-22T11:05:54.013Z',
    updatedAt: '2025-08-22T11:05:54.013Z',
    parent: null,
  },
  {
    id: 'e96a26ed-f43c-4782-874b-8b8b41e45f80',
    name: 'Wood',
    nameBangla: 'কাঠ',
    slug: 'wood',
    parentId: '1180e170-9673-4858-93d7-1cb1318e2017',
    level: 2,
    isActive: true,
    createdAt: '2025-08-22T05:57:48.740Z',
    updatedAt: '2025-08-22T05:57:48.740Z',
    parent: {
      id: '1180e170-9673-4858-93d7-1cb1318e2017',
      name: 'Furniture',
      nameBangla: 'আসবাবপত্র',
      slug: 'furniture',
      parentId: null,
      level: 1,
      isActive: true,
      createdAt: '2025-08-22T05:57:30.825Z',
      updatedAt: '2025-08-22T05:57:30.825Z',
    },
  },
  {
    id: '1180e170-9673-4858-93d7-1cb1318e2017',
    name: 'Furniture',
    nameBangla: 'আসবাবপত্র',
    slug: 'furniture',
    parentId: null,
    level: 1,
    isActive: true,
    createdAt: '2025-08-22T05:57:30.825Z',
    updatedAt: '2025-08-22T05:57:30.825Z',
    parent: null,
  },
]

export const desingData = [
  {
    title: 'Shop Fashion for less',
    linkText: 'See all deals',
    linkUrl: '#',
    type: 'grid',
    items: [
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/H9110a25096e24c16ba845908fdf4facbE.jpg_350x350.jpg',
        caption: "Levi's Men's Jeans - $45",
        url: '#',
        price: '$45.00',
      },
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/H6ebfbcaaa1ee430cbdab477588cc1a2dJ.jpg_350x350.jpg',
        caption: 'Nike T-Shirts - $22',
        url: '#',
        price: '$22.99',
      },
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/Hb3cd09563e774b89a40b51271956234cG.jpg_350x350.jpg',
        caption: 'Summer Dresses - $28',
        url: '#',
        price: '$28.50',
      },
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/Habcb917596054f51918f7d8f72b25594i.jpg_350x350.jpg',
        caption: 'Adidas Sneakers - $49',
        url: '#',
        price: '$49.99',
      },
    ],
  },
  {
    title: 'Shop for your home essentials',
    linkText: 'Discover more in Home',
    linkUrl: '#',
    type: 'grid',
    items: [
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/Hfb2aa14d5478446892d204270496d6c4e.jpg',
        caption: 'Dyson Vacuum Cleaner',
        url: '#',
        price: '$299.00',
      },
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/H009ed6d0f2544c9ab5a23b3618d23795n.jpg_350x350.jpg',
        caption: 'Storage Containers Set',
        url: '#',
        price: '$35.99',
      },
      {
        imageUrl:
          'https://sc04.alicdn.com/kf/Hfc9db69f00e64bd7bc88c93ae822890e4/263311040/Hfc9db69f00e64bd7bc88c93ae822890e4.jpg',
        caption: 'Wall Art Decor',
        url: '#',
        price: '$24.99',
      },
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/Afd56f79b63dc46a3907a33c9dc35bbe9Y.jpg_350x350.jpg',
        caption: 'Bedding Set Queen',
        url: '#',
        price: '$89.99',
      },
    ],
  },
  {
    title: 'Get your game on',
    linkText: 'Shop gaming',
    linkUrl: '#',
    type: 'single',
    items: [
      {
        imageUrl:
          'https://sc04.alicdn.com/kf/H778b2eef1b074849a7050a07fe4be6d1i/228233386/H778b2eef1b074849a7050a07fe4be6d1i.jpg',
        caption: 'PlayStation 5 Console',
        url: '#',
        price: '$499.99',
      },
    ],
  },
  {
    title: 'Top categories in Kitchen appliances',
    linkText: 'Explore all products in Kitchen',
    linkUrl: '#',
    type: 'kitchen',
    items: [
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/Hd14667b32d364f3faada3791f6fdee581.png',
        caption: 'Instant Pot Duo',
        url: '#',
        price: '$79.95',
      },
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/H7cf8b6f04ffa4375bfb24e09f58fdc0fy.jpg_350x350.jpg',
        caption: 'Keurig Coffee Maker',
        url: '#',
        price: '$129.99',
      },
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/Heca6428eb6af453f9a7f8a60614cfc98S.jpg_350x350.jpg',
        caption: 'Non-Stick Cookware Set',
        url: '#',
        price: '$149.00',
      },
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/H0452d2b9d7ed4776909f68332f27fe29I.jpg_350x350.jpg',
        caption: 'Electric Kettle',
        url: '#',
        price: '$39.99',
      },
    ],
  },
  {
    title: 'Electronics Deals',
    linkText: 'View all electronics',
    linkUrl: '#',
    type: 'grid',
    items: [
      {
        imageUrl:
          'https://m.media-amazon.com/images/I/71cQWYVtcBL._AC_UL400_.jpg',
        caption: 'Apple AirPods Pro',
        url: '#',
        price: '$199.00',
      },
      {
        imageUrl:
          'https://m.media-amazon.com/images/I/71S4sIPFvBL._AC_UL400_.jpg',
        caption: 'Samsung Galaxy Tablet',
        url: '#',
        price: '$229.99',
      },
      {
        imageUrl:
          'https://m.media-amazon.com/images/I/71ZOtNdaZCL._AC_UL400_.jpg',
        caption: 'Apple Watch Series 9',
        url: '#',
        price: '$329.00',
      },
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/H3796851aff9a47e194a0467e29e7fa4f7.png_350x350.jpg',
        caption: 'Portable Bluetooth Speaker',
        url: '#',
        price: '$79.99',
      },
    ],
  },
  {
    title: 'Beauty & Personal Care',
    linkText: 'Shop beauty products',
    linkUrl: '#',
    type: 'grid',
    items: [
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/H0fb1753297fa4da5bb2fc0c6331e26afy.jpg_300x300.jpg',
        caption: 'Oral-B Electric Toothbrush',
        url: '#',
        price: '$49.99',
      },
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/H3594bc2c39214af7b61b3610cea5adedx.jpg_300x300.jpg',
        caption: 'Hair Dryer Professional',
        url: '#',
        price: '$59.95',
      },
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/Hc2f6837b4a39493a9a0499fd04153415h.jpg_300x300.jpg',
        caption: 'Skincare Gift Set',
        url: '#',
        price: '$45.00',
      },
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/H62522e5391564e2ab4f667f37f0424c5f.jpg_300x300.jpg',
        caption: "Men's Grooming Kit",
        url: '#',
        price: '$89.99',
      },
    ],
  },
  // Different design for last 3 sections
  {
    title: 'Sports & Outdoor Gear',
    linkText: 'Explore sports collection',
    linkUrl: '#',
    type: 'carousel', // Different type: carousel
    items: [
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/Hc2f6837b4a39493a9a0499fd04153415h.jpg_300x300.jpg',
        caption: 'Yoga Mat Premium',
        url: '#',
        price: '$29.99',
        badge: 'BEST SELLER',
      },
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/H62522e5391564e2ab4f667f37f0424c5f.jpg_300x300.jpg',
        caption: 'Running Shoes',
        url: '#',
        price: '$89.99',
        badge: 'NEW',
      },
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/H0fb1753297fa4da5bb2fc0c6331e26afy.jpg_300x300.jpg',
        caption: 'Camping Tent 4-Person',
        url: '#',
        price: '$129.99',
        badge: 'SALE',
      },
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/H3594bc2c39214af7b61b3610cea5adedx.jpg_300x300.jpg',
        caption: 'Fitness Dumbbell Set',
        url: '#',
        price: '$79.99',
        badge: 'HOT',
      },
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/Hc2f6837b4a39493a9a0499fd04153415h.jpg_300x300.jpg',
        caption: 'Bicycle Mountain Bike',
        url: '#',
        price: '$299.99',
        badge: 'FEATURED',
      },
    ],
  },
  {
    title: 'Books & Stationery',
    linkText: 'Browse all books',
    linkUrl: '#',
    type: 'list', // Different type: list layout
    items: [
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/H62522e5391564e2ab4f667f37f0424c5f.jpg_300x300.jpg',
        caption: 'Bestseller Novel Collection',
        url: '#',
        price: '$14.99',
        author: 'By Popular Authors',
        rating: 4.5,
      },
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/H0fb1753297fa4da5bb2fc0c6331e26afy.jpg_300x300.jpg',
        caption: 'Professional Notebook Set',
        url: '#',
        price: '$24.99',
        author: 'Premium Quality',
        rating: 4.8,
      },
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/H3594bc2c39214af7b61b3610cea5adedx.jpg_300x300.jpg',
        caption: 'Art Supplies Kit',
        url: '#',
        price: '$39.99',
        author: 'Complete Set',
        rating: 4.7,
      },
      {
        imageUrl:
          'https://s.alicdn.com/@sc04/kf/Hc2f6837b4a39493a9a0499fd04153415h.jpg_300x300.jpg',
        caption: 'Educational Books Pack',
        url: '#',
        price: '$49.99',
        author: 'Learning Series',
        rating: 4.9,
      },
    ],
  },
]

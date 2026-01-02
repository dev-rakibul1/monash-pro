import { ISlide, ITopSlide } from '@/types/Common'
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

export interface ChurchInfo {
  name: string;
  synod: string;
  tagline: string;
  scriptureVerse: string;
  scriptureRef: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    facility: string;
  };
  contact: {
    phone: string;
    email: string;
  };
  services: {
    day: string;
    time: string;
    coffeeTime: string;
    description: string;
  }[];
}

export interface Sermon {
  id: string;
  title: string;
  series: string;
  speaker: string;
  date: string;
  scripture: string;
  duration: string;
  audioUrl: string;
  videoUrl?: string;
  thumbnail: string;
  description: string;
  notesOutline: string[];
}

export interface Devotional {
  id: string;
  date: string;
  title: string;
  scripture: string;
  verseText: string;
  content: string;
  author: string;
  prayer: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: 'Worship' | 'Community' | 'Study' | 'Youth';
  description: string;
  isFeatured?: boolean;
}

export interface SmallGroup {
  id: string;
  name: string;
  leader: string;
  schedule: string;
  location: string;
  focus: string;
  description: string;
}

export const churchData: ChurchInfo = {
  name: "The Rock Lutheran Church",
  synod: "Wisconsin Evangelical Lutheran Synod (WELS)",
  tagline: "Built on the Unshakable",
  scriptureVerse: "Everyone then who hears these words of mine and does them will be like a wise man who built his house on the rock.",
  scriptureRef: "Matthew 7:24",
  address: {
    street: "1825 N Clairemont Ave",
    city: "Eau Claire",
    state: "WI",
    zip: "54703",
    facility: "Cornerstone Lutheran High School Campus"
  },
  contact: {
    phone: "(715) 770-9102",
    email: "hello@therockchurch.org"
  },
  services: [
    {
      day: "Every Sunday",
      time: "10:00 AM",
      coffeeTime: "9:30 AM",
      description: "Casual, welcoming Christ-centered worship with inspiring music, children's message, and practical Gospel teaching."
    }
  ]
};

export const initialSermons: Sermon[] = [
  {
    id: "sermon-1",
    title: "Built to Last: Standing on the Unshakable",
    series: "The Solid Rock",
    speaker: "Pastor Dan Fischer",
    date: "August 16, 2026",
    scripture: "Matthew 7:24-29",
    duration: "28:45",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    thumbnail: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
    description: "In a culture of shifting trends and emotional storms, Jesus is our bedrock foundation. Discover the peace and certainty that come when your life is anchored to Christ.",
    notesOutline: [
      "1. Shifting Sand vs. Bedrock: What are we actually building our daily security upon?",
      "2. The Certainty of Storms: Jesus didn't say IF the rain falls, but WHEN it comes.",
      "3. The Rock is Christ: Forgiveness and grace that no storm in life can ever wash away."
    ]
  },
  {
    id: "sermon-2",
    title: "Grace as Our Cornerstone",
    series: "The Solid Rock",
    speaker: "Pastor Dan Fischer",
    date: "August 9, 2026",
    scripture: "Ephesians 2:19-22",
    duration: "26:15",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    thumbnail: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    description: "You don't clean yourself up to come to Jesus; you come as you are and find unconditional forgiveness, belonging, and purpose in His finished work.",
    notesOutline: [
      "1. No Longer Strangers: Built into God's household of grace.",
      "2. The Chief Cornerstone: Jesus aligns and supports every part of our lives.",
      "3. Created for Good Works: Living out our faith as a joyful, thankful response to love."
    ]
  },
  {
    id: "sermon-3",
    title: "Living Stones: Anchored in Community",
    series: "Living Stones",
    speaker: "Vicar Josh Larson",
    date: "August 2, 2026",
    scripture: "1 Peter 2:4-10",
    duration: "24:30",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    thumbnail: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80",
    description: "Faith was never meant to be a solo trek. Discover the joy, accountability, and strength of doing life alongside authentic brothers and sisters in Christ.",
    notesOutline: [
      "1. The Danger of Isolation in a Shifting Age.",
      "2. Living Stones Fitted Together: How God uses each of us to encourage one another.",
      "3. Why The Rock Small Groups Matter for Real Life."
    ]
  }
];

export const initialDevotionals: Devotional[] = [
  {
    id: "dev-1",
    date: "August 20, 2026",
    title: "Unshakable in the Storm",
    scripture: "Psalm 18:2",
    verseText: "The LORD is my rock, my fortress, and my deliverer; my God, my rock, in whom I take refuge.",
    content: "When circumstances shift beneath our feet—finances, health, relationships—fear naturally creeps in. But your security was never supposed to rest on shifting sand. Jesus is your Rock. His love is immovable, His forgiveness is permanent, and His resurrection guarantees your eternity. Stand firm today knowing your foundation cannot fail.",
    author: "Pastor Dan Fischer",
    prayer: "Lord Jesus, thank You for being my Rock and my Redeemer. Steady my heart when winds blow, and let me rest in the assurance of Your grace. Amen."
  },
  {
    id: "dev-2",
    date: "August 19, 2026",
    title: "Building on Bedrock",
    scripture: "Matthew 7:24",
    verseText: "Everyone then who hears these words of mine and does them will be like a wise man who built his house on the rock.",
    content: "A house built on sand may look identical to one on rock during sunny weather. The difference is only revealed when the rains descend and the floods surge. Grounding our daily lives in God's promises gives us resilience that outlasts any storm.",
    author: "Pastor Dan Fischer",
    prayer: "Heavenly Father, anchor my heart in Your Word today. Give me the wisdom to hear Your voice and the peace to rest upon Your grace. Amen."
  }
];

export const initialEvents: EventItem[] = [
  {
    id: "event-1",
    title: "The Rock Mission Launch & Preview Service",
    date: "Sunday, September 13, 2026",
    time: "10:00 AM - 11:30 AM",
    location: "1825 N Clairemont Ave (Cornerstone Auditorium)",
    category: "Worship",
    description: "Join us for our special Grand Preview Service! Uplifting worship, a dedicated kids program, food trucks, and great coffee. Everyone is welcome—come as you are!",
    isFeatured: true
  },
  {
    id: "event-2",
    title: "Community Kickoff Cookout & Lawn Games",
    date: "Saturday, September 19, 2026",
    time: "12:00 PM - 3:00 PM",
    location: "Carson Park (Pine Pavilion), Eau Claire",
    category: "Community",
    description: "Free burgers, brats, yard games, and face painting for the kids! A casual afternoon to meet neighbors and make new friends.",
    isFeatured: true
  },
  {
    id: "event-3",
    title: "The Rock Men's Breakfast & Word",
    date: "Saturday, September 26, 2026",
    time: "8:00 AM - 9:30 AM",
    location: "Cornerstone Cafe Commons",
    category: "Study",
    description: "Hearty breakfast, strong coffee, and an open conversation on balancing work, faith, and family.",
    isFeatured: false
  }
];

export const initialGroups: SmallGroup[] = [
  {
    id: "grp-1",
    name: "North Clairemont Young Adults & Pros",
    leader: "Mark & Sarah Lindqvist",
    schedule: "Tuesdays @ 7:00 PM (Bi-weekly)",
    location: "Clairemont Area Homes / Coffee Shops",
    focus: "Navigating Career, Relationships, & Faith",
    description: "A relaxed circle for 20s and 30s to dig into Scripture, share life honesties, and support one another through the week."
  },
  {
    id: "grp-2",
    name: "Chippewa Valley Families & Kids",
    leader: "Pastor Dan & Rachel Fischer",
    schedule: "Every 1st & 3rd Sunday @ 4:30 PM",
    location: "1825 N Clairemont Ave Campus",
    focus: "Parenting with Grace & Biblical Foundations",
    description: "Bring the whole crew! We eat dinner together, let the kids play, and discuss practical ways to bring Jesus into everyday family rhythms."
  },
  {
    id: "grp-3",
    name: "Women of the Word (Midweek Morning)",
    leader: "Hannah Becker",
    schedule: "Thursdays @ 9:30 AM",
    location: "Cornerstone Commons (Childcare Provided)",
    focus: "Inductive Bible Study: Philippians",
    description: "A welcoming morning study focusing on finding deep joy, unshakable strength, and contentment in Christ during every season of life."
  }
];

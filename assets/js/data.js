export const STORAGE_KEYS = {
  posts: "findly_posts_v1",
  comments: "findly_comments_v1",
  adminLog: "findly_admin_log_v1",
};

export const categories = [
  { value: "watch", label: "Watch" },
  { value: "mobile", label: "Mobile" },
  { value: "laptop", label: "Laptop" },
  { value: "charger", label: "Charger" },
  { value: "bag", label: "Bag" },
  { value: "wallet", label: "Wallet" },
  { value: "keys", label: "Keys" },
  { value: "documents", label: "Documents" },
  { value: "other", label: "Other" },
];

export const locations = [
  { value: "main-gate", label: "Main Gate" },
  { value: "library", label: "Library" },
  { value: "cafeteria", label: "Cafeteria" },
  { value: "lab-block", label: "Lab Block" },
  { value: "auditorium", label: "Auditorium" },
  { value: "parking", label: "Parking Area" },
  { value: "hostel", label: "Hostel" },
  { value: "transport", label: "Transport" },
];

export const seedPosts = [
  {
    id: "post-1001",
    title: "Black smart watch near cafeteria",
    category: "watch",
    type: "found",
    status: "approved",
    priority: "medium",
    date: "2026-06-14",
    location: "cafeteria",
    ownerName: "Arif Rahman",
    contact: "arif.findly@example.com",
    contactPreference: "email",
    condition: "good",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    description:
      "A black smart watch was found on a table beside the north cafeteria counter. The display is working and the strap has a small silver buckle.",
    tags: ["smart watch", "black", "cafeteria"],
    featured: true,
    views: 52,
    createdAt: "2026-06-14T09:35:00.000Z",
  },
  {
    id: "post-1002",
    title: "Lost silver laptop in library reading room",
    category: "laptop",
    type: "lost",
    status: "approved",
    priority: "high",
    date: "2026-06-13",
    location: "library",
    ownerName: "Nadia Islam",
    contact: "+8801712345678",
    contactPreference: "phone",
    condition: "used",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80",
    description:
      "Silver laptop with a dark blue sleeve. It was last seen on the second-floor library table beside the window.",
    tags: ["laptop", "silver", "library"],
    featured: true,
    views: 94,
    createdAt: "2026-06-13T15:20:00.000Z",
  },
  {
    id: "post-1003",
    title: "Found mobile phone at main gate",
    category: "mobile",
    type: "found",
    status: "approved",
    priority: "high",
    date: "2026-06-12",
    location: "main-gate",
    ownerName: "Security Desk",
    contact: "security@example.com",
    contactPreference: "email",
    condition: "good",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
    description:
      "A mobile phone was handed to the security desk after being found near the main gate entry scanner.",
    tags: ["mobile", "phone", "security"],
    featured: false,
    views: 73,
    createdAt: "2026-06-12T10:12:00.000Z",
  },
  {
    id: "post-1004",
    title: "Lost leather wallet with ID card",
    category: "wallet",
    type: "lost",
    status: "pending",
    priority: "medium",
    date: "2026-06-16",
    location: "transport",
    ownerName: "Mahin Chowdhury",
    contact: "mahin@example.com",
    contactPreference: "email",
    condition: "used",
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=80",
    description:
      "Brown wallet with student ID and transport card. Last seen on the campus bus after the evening route.",
    tags: ["wallet", "id card", "bus"],
    featured: false,
    views: 21,
    createdAt: "2026-06-16T18:08:00.000Z",
  },
  {
    id: "post-1005",
    title: "Laptop charger left in lab block",
    category: "charger",
    type: "found",
    status: "approved",
    priority: "low",
    date: "2026-06-11",
    location: "lab-block",
    ownerName: "Lab Assistant",
    contact: "labdesk@example.com",
    contactPreference: "email",
    condition: "good",
    image:
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80",
    description:
      "A black laptop charger was left beside workstation B12 in the computer lab. Adapter label is partly faded.",
    tags: ["charger", "lab", "adapter"],
    featured: false,
    views: 38,
    createdAt: "2026-06-11T13:42:00.000Z",
  },
  {
    id: "post-1006",
    title: "Found key ring near parking area",
    category: "keys",
    type: "found",
    status: "resolved",
    priority: "low",
    date: "2026-06-09",
    location: "parking",
    ownerName: "Parking Booth",
    contact: "+8801811122233",
    contactPreference: "phone",
    condition: "good",
    image:
      "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=900&q=80",
    description:
      "A key ring with three keys and a small blue tag was found beside the parking booth.",
    tags: ["keys", "parking", "blue tag"],
    featured: false,
    views: 44,
    createdAt: "2026-06-09T08:25:00.000Z",
  },
];

export const seedComments = {
  "post-1001": [
    {
      id: "comment-1",
      author: "Rifat",
      message: "I saw someone asking about a similar watch after lunch. I will share this post.",
      createdAt: "2026-06-14T10:05:00.000Z",
    },
  ],
  "post-1002": [
    {
      id: "comment-2",
      author: "Library Desk",
      message: "Please check the second-floor desk logbook too. A laptop sleeve was reported there.",
      createdAt: "2026-06-13T16:00:00.000Z",
    },
    {
      id: "comment-3",
      author: "Tanvir",
      message: "I was in that room and remember a silver laptop near the window seats.",
      createdAt: "2026-06-13T16:32:00.000Z",
    },
  ],
  "post-1003": [
    {
      id: "comment-4",
      author: "Moumita",
      message: "This may belong to a first-year student from section B.",
      createdAt: "2026-06-12T12:15:00.000Z",
    },
  ],
};

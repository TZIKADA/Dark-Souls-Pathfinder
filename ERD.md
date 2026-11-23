┌─────────────────────┐
│       users         │
├─────────────────────┤
│ _id          ObjectId │
│ username     String   │ unique
│ email        String   │ unique
│ password     String   │ hashed (bcrypt)
│ role         String   │ 'user' | 'admin'
│ createdAt    Date     │
└─────────┬───────────┘
          │ 1
          │
          │ N
┌─────────▼───────────┐        ┌──────────────────────┐
│      progress       │        │       comments       │
├─────────────────────┤        ├──────────────────────┤
│ _id          ObjectId│        │ _id          ObjectId│
│ userId       ObjectId│──┐     │ userId       ObjectId│──┐
│ entityId     ObjectId│  │     │ entityId     ObjectId│  │
│ status       String  │  │     │ text         String  │  │
│ notes        String  │  │     │ rating       Number  │  │
│ updatedAt    Date    │  │     │ createdAt    Date    │  │
└─────────────────────┘  │     └──────────────────────┘  │
                         │                                │
                         │  N                             │  N
                         │                                │
┌────────────────────────▼────────────────────────────────▼──────┐
│                          entities                              │
├────────────────────────────────────────────────────────────────┤
│ _id           ObjectId                                         │
│ name          String                                           │
│ type          String   // 'boss' | 'shortcut' | 'key_item'     │
│ regionId      ObjectId // ref: regions                         │
│ description   String                                           │
│ imageUrl      String                                           │
│ requiredFor   [ObjectId] // refs to other entities (self)      │
└────────────────────────────┬───────────────────────────────────┘
                             │ N
                             │
                             │ 1
┌────────────────────────────▼───────────────────────────────────┐
│                          regions                               │
├────────────────────────────────────────────────────────────────┤
│ _id           ObjectId                                         │
│ name          String                                           │
│ description   String                                           │
│ colors        [String]     // HEX                              │
│ temperature   String       // 'cold' | 'average' | 'hot'       │
│ enemies       [String]                                         │
│ imageUrl      String                                           │
└────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│            gameSessions                 │
├─────────────────────────────────────────┤
│ _id           ObjectId                  │
│ userId        ObjectId // ref: users    │
│ mode          String   // 'boss'|'item' │
│ score         Number                    │
│ guesses       [Object]                  │
│ createdAt     Date                      │
└─────────────────────────────────────────┘

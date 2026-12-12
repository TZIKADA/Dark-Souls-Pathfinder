```mermaid
erDiagram
    users ||--o{ progress : "tracks"
    users ||--o{ comments : "writes"
    users ||--o{ gameSessions : "plays"
    entities ||--o{ progress : "tracked in"
    entities ||--o{ comments : "receives"
    regions ||--o{ entities : "contains"
    entities }o--o{ entities : "requiredFor"

    users {
        ObjectId _id PK
        String username
        String email
        String password
        String role
        Date createdAt
    }

    progress {
        ObjectId _id PK
        ObjectId userId FK
        ObjectId entityId FK
        String status
        String notes
        Date updatedAt
    }

    comments {
        ObjectId _id PK
        ObjectId userId FK
        ObjectId entityId FK
        String text
        Number rating
        Date createdAt
    }

    entities {
        ObjectId _id PK
        String name
        String type
        ObjectId regionId FK
        String description
        String imageUrl
        ObjectId[] requiredFor FK
    }

    regions {
        ObjectId _id PK
        String name
        String description
        String[] colors
        String temperature
        String[] enemies
        String imageUrl
    }

    gameSessions {
        ObjectId _id PK
        ObjectId userId FK
        String mode
        Number score
        Object[] guesses
        Date createdAt
    }
```

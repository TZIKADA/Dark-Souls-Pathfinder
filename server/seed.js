import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import Region from "./models/Region.js";
import Entity from "./models/Entity.js";

dotenv.config();

const regions = [
    {
        name: "Firelink Shrine",
        description: "The central hub.",
        colors: ["#2a2a2a", "#c9a227", "#4a4a4a"],
        temperature: "average",
        enemies: ["undead"],
    },
    {
        name: "Undead Burg",
        description: "Ruined town filled with hollows.",
        colors: ["#3d3d3d", "#6b6b6b", "#a89f91"],
        temperature: "average",
        enemies: ["undead", "knights"],
    },
    {
        name: "Blighttown",
        description: "Poisonous swampy descent.",
        colors: ["#4a2e1f", "#6b4423", "#8b6f47"],
        temperature: "hot",
        enemies: ["bugs", "undead"],
    },
    {
        name: "Lost Izalith",
        description: "Molten ruin consumed by chaos.",
        colors: ["#ff4500", "#8b0000", "#3a1a1a"],
        temperature: "hot",
        enemies: ["demons", "bugs"],
    },
    {
        name: "Sen's Fortress",
        description: "Booby-trapped fortress.",
        colors: ["#5c5346", "#8b7d6b", "#2f2f2f"],
        temperature: "average",
        enemies: ["snakes", "knights"],
    },
    {
        name: "Anor Londo",
        description: "Golden city of the gods.",
        colors: ["#ffd700", "#fff8dc", "#c0c0c0"],
        temperature: "cold",
        enemies: ["knights"],
    },
];

const entitiesByRegion = {
    "Undead Burg": [
        {
            name: "Taurus Demon",
            type: "boss",
            description: "The first real boss.",
        },
        {
            name: "Bell Gargoyle",
            type: "boss",
            description: "Guards the first Bell of Awakening.",
        },
        {
            name: "Capra Demon",
            type: "boss",
            description: "Guards the Key to the Depths.",
        },
    ],
    Blighttown: [
        {
            name: "Chaos Witch Quelaag",
            type: "boss",
            description: "Guards the second Bell.",
        },
    ],
    "Lost Izalith": [
        {
            name: "Ceaseless Discharge",
            type: "boss",
            description: "A sorrowful giant.",
        },
        {
            name: "The Bed of Chaos",
            type: "boss",
            description: "Source of all demons.",
        },
    ],
    "Sen's Fortress": [
        {
            name: "Iron Golem",
            type: "boss",
            description: "Gatekeeper of Anor Londo.",
        },
    ],
    "Anor Londo": [
        {
            name: "Ornstein and Smough",
            type: "boss",
            description: "Brutal duo fight.",
        },
        {
            name: "Dark Sun Gwyndolin",
            type: "boss",
            description: "An optional illusion boss.",
        },
    ],
};

async function run() {
    await connectDB();
    await Region.deleteMany({});
    await Entity.deleteMany({});

    const created = await Region.insertMany(regions);
    const map = Object.fromEntries(created.map((r) => [r.name, r._id]));

    const toInsert = [];
    for (const [regionName, list] of Object.entries(entitiesByRegion)) {
        for (const e of list)
            toInsert.push({ ...e, regionId: map[regionName] });
    }
    await Entity.insertMany(toInsert);
    console.log(
        `Seeded ${created.length} regions, ${toInsert.length} entities.`,
    );
    await mongoose.connection.close();
    process.exit(0);
}
run().catch((err) => {
    console.error(err);
    process.exit(1);
});

import Region from "../models/Region.js";

export async function listRegions(req, res, next) {
    try {
        res.json(await Region.find().sort({ name: 1 }));
    } catch (err) {
        next(err);
    }
}
export async function getRegion(req, res, next) {
    try {
        const r = await Region.findById(req.params.id);
        if (!r) return res.status(404).json({ message: "Region not found" });
        res.json(r);
    } catch (err) {
        next(err);
    }
}
export async function createRegion(req, res, next) {
    try {
        res.status(201).json(await Region.create(req.body));
    } catch (err) {
        next(err);
    }
}
export async function updateRegion(req, res, next) {
    try {
        const r = await Region.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!r) return res.status(404).json({ message: "Region not found" });
        res.json(r);
    } catch (err) {
        next(err);
    }
}
export async function deleteRegion(req, res, next) {
    try {
        const r = await Region.findByIdAndDelete(req.params.id);
        if (!r) return res.status(404).json({ message: "Region not found" });
        res.json({ message: "Deleted" });
    } catch (err) {
        next(err);
    }
}

// Placement Finder: filter regions matching the given attributes
export async function findMatchingRegions(req, res, next) {
    try {
        const { colors, temperature, enemies } = req.body;
        const filter = {};
        if (temperature) filter.temperature = temperature;
        if (Array.isArray(colors) && colors.length)
            filter.colors = { $in: colors };
        if (Array.isArray(enemies) && enemies.length)
            filter.enemies = { $in: enemies };
        res.json(await Region.find(filter));
    } catch (err) {
        next(err);
    }
}

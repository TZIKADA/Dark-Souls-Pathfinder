import Entity from "../models/Entity.js";

export async function listEntities(req, res, next) {
    try {
        const { type, regionId, q } = req.query;
        const filter = {};
        if (type) filter.type = type;
        if (regionId) filter.regionId = regionId;
        if (q) filter.name = { $regex: q, $options: "i" };
        const entities = await Entity.find(filter)
            .populate("regionId", "name")
            .sort({ name: 1 });
        res.json(entities);
    } catch (err) {
        next(err);
    }
}

export async function getEntity(req, res, next) {
    try {
        const entity = await Entity.findById(req.params.id).populate(
            "regionId",
            "name",
        );
        if (!entity)
            return res.status(404).json({ message: "Entity not found" });
        res.json(entity);
    } catch (err) {
        next(err);
    }
}

export async function createEntity(req, res, next) {
    try {
        const entity = await Entity.create(req.body);
        res.status(201).json(entity);
    } catch (err) {
        next(err);
    }
}

export async function updateEntity(req, res, next) {
    try {
        const entity = await Entity.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!entity)
            return res.status(404).json({ message: "Entity not found" });
        res.json(entity);
    } catch (err) {
        next(err);
    }
}

export async function deleteEntity(req, res, next) {
    try {
        const entity = await Entity.findByIdAndDelete(req.params.id);
        if (!entity)
            return res.status(404).json({ message: "Entity not found" });
        res.json({ message: "Deleted" });
    } catch (err) {
        next(err);
    }
}

import Entity from '../models/Entity.js';
export async function listEntities(req, res, next) {
  try {
    const { type, regionId, q } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (regionId) filter.regionId = regionId;
    if (q) filter.name = { $regex: q, $options: 'i' };
    res.json(await Entity.find(filter).populate('regionId', 'name').sort({ name: 1 }));
  } catch (err) { next(err); }
}
export async function getEntity(req, res, next) {
  try {
    const e = await Entity.findById(req.params.id).populate('regionId', 'name');
    if (!e) return res.status(404).json({ message: 'Entity not found' });
    res.json(e);
  } catch (err) { next(err); }
}
export async function createEntity(req, res, next) {
  try { res.status(201).json(await Entity.create(req.body)); } catch (err) { next(err); }
}
export async function updateEntity(req, res, next) {
  try {
    const e = await Entity.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!e) return res.status(404).json({ message: 'Entity not found' });
    res.json(e);
  } catch (err) { next(err); }
}
export async function deleteEntity(req, res, next) {
  try {
    const e = await Entity.findByIdAndDelete(req.params.id);
    if (!e) return res.status(404).json({ message: 'Entity not found' });
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
}

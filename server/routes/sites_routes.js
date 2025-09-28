import { Router } from 'express';
const router = Router();
import { SiteModel, validateSite } from '../models/sitesModel.js';

//get
router.get('/', async (req, res) => {
    try {
        const sites = await SiteModel.find();
        res.json(sites);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

//get by id
router.get('/:id', async (req, res) => {
    try {
        const site = await SiteModel.findById(req.params.id);
        res.json(site);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
})

//post
router.post('/', async (req, res) => {
    const { error } = validateSite(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });
    const site = new SiteModel(req.body);
    try {
        const newSite = await site.save();
        res.status(201).json(newSite);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

//update
router.put('/:id', async (req, res) => {
    const { _id, __v, ...data } = req.body;
    const { error } = validateSite(data);
    console.log(error);
    if (error) return res.status(400).json({ message: error.details[0].message });
    const site = await SiteModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!site) return res.status(404).json({ message: 'Site not found' });
    res.json(site);
});

//delete
router.delete('/:id', async (req, res) => {
    const site = await SiteModel.findByIdAndDelete(req.params.id);
    if (!site) return res.status(404).json({ message: 'Site not found' });
    res.json({ message: 'Site deleted' });
});

export default router;  
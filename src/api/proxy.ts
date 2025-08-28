import type { VercelRequest, VercelResponse } from '@vercel/node';
import fetch from 'node-fetch';

 const  handler = async (req: VercelRequest, res: VercelResponse) => {
    try {
        const { appid } = req.query;
        const STEAM_API_KEY = process.env.STEAM_API_KEY;

        if (!appid) {
            return res.status(400).json({ error: "appid is required" });
        }

        const url = `https://store.steampowered.com/appreviews/${appid}?json=1&key=${STEAM_API_KEY}&language=english&filter=recent&purchase_type=all&day_range=30&review_type=positive&num_per_page=5&include_review=true`;

        const response = await fetch(url);
        const data = await response.json();

        res.status(200).json(data);
    } catch (err: any) {
        res.status(500).json({ error: err.message });
    }
}

export default handler;
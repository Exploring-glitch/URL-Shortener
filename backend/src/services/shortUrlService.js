import { checkCustomUrlDao, saveShortUrlDao } from "../dao/shortUrlDao.js";
import { generateNanoid } from "../utils/helper.js";
import { shortenWithIsGd } from "../utils/externalShortener.js";


export const createShortUrlWithoutUserService = async (url, baseUrl) => { //takes url as input and convert it to short url
    const shortUrl = generateNanoid(7); //calling the generateNanoid func written inside utils
    if (!shortUrl) throw new Error("Short URL not generated")

    const full_short_url = baseUrl + shortUrl

    const publicUrl = await shortenWithIsGd(full_short_url);

    await saveShortUrlDao(url, shortUrl, full_short_url, null, publicUrl); //calling the dao function to save the url to the database
    
    return (publicUrl || full_short_url);
}



export const createShortUrlWithUserService = async (url, userId, rawSlug = null, baseUrl) => {
    const slug = rawSlug?.trim() || null;
    const hasCustomSlug = Boolean(slug);
    const shortUrl = hasCustomSlug ? slug : generateNanoid(7); //if slug exists then slug or else call the  generateNanoid func
    if (!shortUrl) throw new Error("Short URL not generated")

    if (hasCustomSlug) {
        const exists = await checkCustomUrlDao(slug)
        if (exists) { throw new Error("This custom Url already exists") }
    }

    const full_short_url = baseUrl + shortUrl

    // is.gd generates its own slug, so custom slugs must keep our own URL
    const publicUrl = hasCustomSlug ? null : await shortenWithIsGd(full_short_url);

    await saveShortUrlDao(url, shortUrl, full_short_url, userId, publicUrl);

    return (publicUrl || full_short_url);
}


export default async function handler(req, res) {
  const { placeId } = req.query;
  if (!placeId) {
    return res.status(400).json({ error: "Missing placeId" });
  }

  try {
    const universeRes = await fetch(
      `https://apis.roblox.com/universes/v1/places/${placeId}/universe`
    );
    const universeData = await universeRes.json();
    const universeId = universeData.universeId;

    const productsRes = await fetch(
      `https://apis.roblox.com/developer-products/v1/universes/${universeId}/developerproducts?limit=100`
    );
    const productsData = await productsRes.json();

    return res.status(200).json({
      universeId,
      products: productsData.data.map(p => ({
        id: p.id,
        name: p.name,
        price: p.priceInRobux,
        icon: p.iconImageAssetId
          ? `https://www.roblox.com/asset-thumbnail/image?assetId=${p.iconImageAssetId}&width=150&height=150`
          : null
      }))
    });
  } catch (err) {
    return res.status(500).json({ error: err.toString() });
  }
}

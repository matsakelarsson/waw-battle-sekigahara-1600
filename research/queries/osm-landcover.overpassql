[out:json][timeout:180];
// Today's land cover, 35.29-35.41 N, 136.40-136.60 E: paddies (landuse=farmland
// with crop=rice, or paddy tags), farmland, orchards, meadows, woods and scrub,
// grass, bare rock.
(
  nwr["landuse"~"^(farmland|paddy|orchard|meadow|forest|grass|farmyard|allotments|plant_nursery|vineyard)$"](35.29,136.40,35.41,136.60);
  nwr["natural"~"^(wood|scrub|grassland|heath|bare_rock|scree)$"](35.29,136.40,35.41,136.60);
);
out geom;

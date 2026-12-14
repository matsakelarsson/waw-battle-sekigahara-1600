[out:json][timeout:180];
// Water, 35.29-35.41 N, 136.40-136.60 E: streams, rivers, ditches and
// irrigation channels (canal/drain), ponds and reservoirs, wetlands, springs.
(
  way["waterway"](35.29,136.40,35.41,136.60);
  relation["waterway"](35.29,136.40,35.41,136.60);
  nwr["natural"~"^(water|wetland|spring)$"](35.29,136.40,35.41,136.60);
  nwr["landuse"~"^(reservoir|basin)$"](35.29,136.40,35.41,136.60);
);
out geom;

[out:json][timeout:180];
// Roads, 35.29-35.41 N, 136.40-136.60 E: every way named or tagged as an old
// road (中山道 Nakasendō, 北国街道 / 北国脇往還 Hokkoku road, 伊勢街道 Ise road,
// 牧田 Makita, historic=road / historic:route), and the minor public roads
// (tertiary, unclassified, residential) among which today's old-road lines run.
(
  way["highway"]["name"~"中山道|中仙道|北国|伊勢|牧田|街道|往還|旧道"](35.29,136.40,35.41,136.60);
  way["historic"~"road|route|path"](35.29,136.40,35.41,136.60);
  relation["route"]["name"~"中山道|中仙道|北国|伊勢|街道|往還|Nakasendo"](35.29,136.40,35.41,136.60);
  way["highway"~"^(tertiary|unclassified|residential|track|path|footway|service)$"](35.31,136.42,35.39,136.56);
);
out geom;

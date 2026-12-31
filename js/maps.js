// ============================================================================
// AUTHENTIC POKÉMON FIRERED METATILE MULTI-MAP WORLD BUILDER
// Map 1: QUEST TOWN (48 x 32) — Classic FireRed Town, Spike-Free Winding River
//        & Rounded Pond, Rounded Cave Mound, Proper Capped Pine Forests,
//        Seamless Hallways, Ground-Walking Charizard & Roaming Trainers+Partners!
// Map 2: DEV LAB DISTRICT (38 x 26) — Authentic FireRed Saffron / Silph Co. &
//        Oak's Lab Tech Campus + Playable SNORLAX BOSS ENCOUNTER!
// ============================================================================
window.QuestMaps = (() => {
  const shiftPrefab = (rows, delta) => rows.map(r => r.map(id => (id >= 640 ? id + delta : id)));

  // Exact Game Freak FireRed Metatile Prefab Matrices (extracted from pokefirered layouts!)
  const PREFABS_BASE = {
    POKECENTER: [
      [379, 380, 381, 382, 383],
      [72, 73, 74, 75, 391],
      [80, 81, 82, 83, 399],
      [88, 89, 90, 91, 407],
      [96, 97, 98, 390, 415]
    ],
    POKEMART: [
      [40, 41, 42, 43],
      [48, 49, 50, 51],
      [56, 57, 58, 59],
      [64, 65, 98, 99]
    ],
    GYM: [
      [313, 314, 314, 314, 314, 314, 315],
      [321, 322, 322, 322, 322, 322, 323],
      [329, 330, 330, 330, 330, 330, 331],
      [336, 337, 338, 339, 340, 341, 342],
      [344, 345, 346, 347, 348, 349, 350]
    ],
    CERULEAN_HOUSE: [
      [672, 673, 665, 673, 674],
      [680, 681, 681, 681, 682],
      [688, 707, 656, 708, 690],
      [696, 705, 664, 701, 698]
    ],
    BIKE_SHOP: [
      [650, 651, 647, 652],
      [658, 659, 659, 660],
      [666, 667, 667, 668],
      [653, 654, 654, 655],
      [661, 662, 662, 663],
      [669, 670, 670, 671]
    ],
    // Pallet Town prefabs shifted +134 for Quest Town unified atlas (qt-atlas)
    PALLET_HOUSE: shiftPrefab(
      [
        [641, 642, 642, 642, 643],
        [649, 650, 650, 650, 651],
        [657, 659, 658, 658, 660],
        [664, 665, 666, 667, 668],
        [672, 675, 674, 673, 676]
      ],
      134
    ),
    OAKS_LAB: shiftPrefab(
      [
        [680, 681, 681, 681, 681, 701, 693],
        [688, 689, 689, 689, 689, 691, 692],
        [696, 697, 697, 697, 697, 699, 700],
        [704, 705, 720, 706, 707, 708, 709],
        [712, 713, 728, 684, 715, 716, 717]
      ],
      134
    ),
    // Dev Lab (Saffron + Pallet shifted +200 for dl-atlas)
    OAKS_LAB_DL: shiftPrefab(
      [
        [680, 681, 681, 681, 681, 701, 693],
        [688, 689, 689, 689, 689, 691, 692],
        [696, 697, 697, 697, 697, 699, 700],
        [704, 705, 720, 706, 707, 708, 709],
        [712, 713, 728, 684, 715, 716, 717]
      ],
      200
    ),
    SAFFRON_LAB_GREEN: [
      [661, 662, 662, 663],
      [669, 670, 670, 671],
      [677, 678, 655, 679],
      [702, 703, 687, 668],
      [686, 644, 652, 676]
    ],
    SAFFRON_LAB_YELLOW: [
      [641, 642, 642, 645, 646],
      [648, 649, 649, 653, 654],
      [656, 657, 658, 659, 660],
      [664, 665, 666, 667, 668],
      [672, 673, 674, 675, 676]
    ],
    SILPH_TOWER: [
      [680, 681, 681, 709, 710, 711, 681, 681, 682],
      [688, 689, 689, 717, 718, 719, 689, 689, 690],
      [696, 697, 697, 725, 726, 727, 697, 697, 698],
      [704, 705, 706, 706, 706, 706, 706, 707, 708],
      [712, 713, 714, 714, 714, 714, 714, 715, 716],
      [712, 713, 714, 714, 714, 714, 714, 715, 716],
      [712, 713, 714, 714, 714, 714, 714, 715, 716],
      [712, 713, 714, 714, 683, 684, 685, 715, 716],
      [720, 721, 714, 714, 691, 692, 693, 722, 723],
      [728, 729, 724, 724, 699, 700, 701, 730, 731]
    ]
  };

  function createGrid(w, h, fill) {
    return Array.from({ length: h }, () => Array(w).fill(fill));
  }

  function fillRect(grid, x, y, w, h, val) {
    for (let yy = y; yy < y + h; yy++) {
      if (yy < 0 || yy >= grid.length) continue;
      for (let xx = x; xx < x + w; xx++) {
        if (xx < 0 || xx >= grid[0].length) continue;
        grid[yy][xx] = val;
      }
    }
  }

  function stampPrefab(layer, solid, tx, ty, matrix, solidRows = null) {
    for (let ry = 0; ry < matrix.length; ry++) {
      for (let rx = 0; rx < matrix[ry].length; rx++) {
        const gx = tx + rx;
        const gy = ty + ry;
        if (gy < 0 || gy >= layer.length || gx < 0 || gx >= layer[0].length) continue;
        layer[gy][gx] = matrix[ry][rx];
        if (solid && (solidRows === null || ry >= solidRows)) {
          solid[gy][gx] = true;
        }
      }
    }
  }

  // Authentic FireRed Auto-Tiler for Sandy Dirt Paths (211..229 + rounded inner corners 258..261!)
  function bakeSandyPaths(base, mask) {
    const H = mask.length, W = mask[0].length;
    const isS = (x, y) => x >= 0 && y >= 0 && x < W && y < H && mask[y][x];
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if (!mask[y][x]) continue;
        const n = isS(x, y - 1), s = isS(x, y + 1), w = isS(x - 1, y), e = isS(x + 1, y);
        const nw = isS(x - 1, y - 1), ne = isS(x + 1, y - 1), sw = isS(x - 1, y + 1), se = isS(x + 1, y + 1);
        let id = 220;
        if (!n && !w) id = 211;
        else if (!n && !e) id = 213;
        else if (!s && !w) id = 227;
        else if (!s && !e) id = 229;
        else if (!n) id = 212;
        else if (!s) id = 228;
        else if (!w) id = 219;
        else if (!e) id = 221;
        else if (!nw) id = 258;
        else if (!ne) id = 259;
        else if (!sw) id = 260;
        else if (!se) id = 261;
        base[y][x] = id;
      }
    }
  }

  // Authentic FireRed Auto-Tiler for Rivers & Lakes — Uses Viridian City's SPIKE-FREE 307 bottom bank!
  function bakeWaterBodies(base, solid, mask) {
    const H = mask.length, W = mask[0].length;
    const isW = (x, y) => x >= 0 && y >= 0 && x < W && y < H && mask[y][x];
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if (!mask[y][x]) continue;
        solid[y][x] = true;
        const n = isW(x, y - 1), s = isW(x, y + 1), w = isW(x - 1, y), e = isW(x + 1, y);
        const nw = isW(x - 1, y - 1), ne = isW(x + 1, y - 1), sw = isW(x - 1, y + 1), se = isW(x + 1, y + 1);
        let id = 299;
        if (!n && !w) id = 290;
        else if (!n && !e) id = 292;
        else if (!s) id = 307; // Exact Viridian City clean flat brown bottom bank — ZERO hanging spikes!
        else if (!n) id = 291;
        else if (!w) id = 298;
        else if (!e) id = 300;
        else if (!nw) id = 299;
        else if (!ne) id = 299;
        else if (!sw) id = 299;
        else if (!se) id = 299;
        base[y][x] = id;
      }
    }
  }

  // Official Game Freak FireRed Pine Forest Wall Builder (verified from PalletTown.bin & ViridianCity.bin!)
  // - capTop=true:    row 0 uses pointed rounded treetop crowns [14, 15] on grass (NEVER flat-chopped!)
  // - capBottom=true: final row uses rounded trunks + soft grass shadows [38/36, 37]
  // - openLeft / openRight: use rounded outer tree-edge tiles [30/22/38] & [31/23]
  function stampForestBlock(base, solid, x0, y0, w, h, opts = {}) {
    const { capTop = false, capBottom = true, openLeft = false, openRight = false } = opts;
    const H = base.length, W = base[0].length;
    for (let ry = 0; ry < h; ry++) {
      const y = y0 + ry;
      if (y < 0 || y >= H) continue;
      for (let rx = 0; rx < w; rx++) {
        const x = x0 + rx;
        if (x < 0 || x >= W) continue;
        solid[y][x] = true;
        const isEvenX = rx % 2 === 0;
        const isLeftEdge = openLeft && rx === 0;
        const isRightEdge = openRight && rx === w - 1;

        if (capTop && ry === 0) {
          // Pointed rounded FireRed treetop crowns sitting naturally on grass!
          base[y][x] = isEvenX ? 14 : 15;
          continue;
        }
        if (capBottom && ry === h - 1) {
          // Rounded tree trunk bases + shadow sitting cleanly on grass!
          base[y][x] = isEvenX ? (isLeftEdge ? 38 : 36) : 37;
          continue;
        }

        // Interior parity: after capTop row 0 (14/15), row 1 is bushy crown (28/29), row 2 is interlocking (20/21)...
        const phase = capTop ? (ry - 1) % 2 : ry % 2;
        if (phase === 0) {
          base[y][x] = isEvenX ? (isLeftEdge ? 30 : 28) : isRightEdge ? 31 : 29;
        } else {
          base[y][x] = isEvenX ? (isLeftEdge ? 22 : 20) : isRightEdge ? 23 : 21;
        }
      }
    }
  }

  function hash(x, y) {
    let n = (x * 374761393 + y * 668265263) ^ 0x5bf03635;
    n = (n ^ (n >> 13)) * 1274126177;
    return ((n ^ (n >> 16)) >>> 0) / 4294967295;
  }

  // --------------------------------------------------------------------------
  // MAP 1: QUEST TOWN (48 x 32 — Authentic Pokémon FireRed Town & River Route!)
  // --------------------------------------------------------------------------
  function buildQuestTown() {
    const W = 48;
    const H = 32;
    const base = createGrid(W, H, 1); // Official FireRed mint-emerald grass!
    const overlay = createGrid(W, H, -1); // Buildings, signs, fences, cliffs over grass!
    const solid = createGrid(W, H, false);

    // 1. Subtle FireRed grass tuft scatter + red animated flowers (id 4)
    for (let y = 2; y < H - 2; y++) {
      for (let x = 2; x < W - 2; x++) {
        const r = hash(x, y);
        if (r < 0.14) base[y][x] = 8;
        else if (r < 0.28) base[y][x] = 9;
        else if (r < 0.36) base[y][x] = 16;
        else if (r < 0.44) base[y][x] = 17;
        else if (r > 0.945) base[y][x] = 4; // Official 4-frame animated FireRed red flowers!
      }
    }

    // Authentic FireRed Tall Grass Wild Pockets (id 13)!
    fillRect(base, 2, 23, 4, 5, 13);
    fillRect(base, 17, 27, 6, 3, 13);
    fillRect(base, 33, 27, 5, 3, 13);

    // 2. Auto-Tiled Winding Royal-Blue River -> Southern Lake (ZERO spiky bottom corners!)
    const waterMask = createGrid(W, H, false);
    fillRect(waterMask, 9, 2, 3, 21, true); // Vertical West River
    fillRect(waterMask, 7, 22, 7, 7, true); // Wide Southern River Lake (y=28 is clean 307 shoreline!)
    bakeWaterBodies(base, solid, waterMask);

    // 2b. Dedicated Rounded Natural East Town Pond + Walkable Wooden Footbridge!
    const eastPond = [
      [416, 417, 417, 417, 417, 418],
      [432, 433, 433, 433, 433, 434]
    ];
    stampPrefab(base, solid, 31, 11, eastPond, 0);
    // Cozy Wooden Footbridge crossing the Swan & Squirtle Pond at x=33!
    base[11][33] = 446; solid[11][33] = false;
    base[12][33] = 454; solid[12][33] = false;

    // 3. Auto-Tiled Seamless FireRed Sandy Dirt Paths!
    const sandMask = createGrid(W, H, false);
    // West Clearing paths (Cave overlook sandy plaza + Cabin #3 + Riverside Cottage #8)
    fillRect(sandMask, 4, 3, 5, 6, true);
    fillRect(sandMask, 7, 7, 2, 15, true);
    fillRect(sandMask, 2, 15, 7, 2, true);
    fillRect(sandMask, 3, 21, 5, 1, true);

    // Cozy FireRed Town Avenues (3-tile wide boulevards + clean vertical lanes!)
    fillRect(sandMask, 14, 7, 29, 3, true); // North Town Blvd (y: 7..9)
    fillRect(sandMask, 14, 15, 34, 3, true); // Central Town Blvd -> East Route Gate!
    fillRect(sandMask, 15, 24, 29, 3, true); // South Town Blvd (y: 24..26)
    fillRect(sandMask, 14, 7, 2, 20, true); // West Town Avenue (x: 14..15)
    fillRect(sandMask, 26, 7, 2, 11, true); // North-Central Avenue -> Fountain Square
    fillRect(sandMask, 21, 15, 2, 12, true); // South-Center Promenade between BINI Stage & TABATA Pitch!
    fillRect(sandMask, 42, 7, 2, 20, true); // East Town Avenue (x: 42..43)

    // Seamless Doorstep / Porch Connectors (zero green grass seams under doors!)
    fillRect(sandMask, 17, 23, 3, 2, true); // BINI Stage (#12) front stairs connector
    fillRect(sandMask, 24, 23, 5, 2, true); // TABATA Pitch (#5) front entry connector
    fillRect(sandMask, 32, 23, 4, 2, true); // Silph Coding Workshop (#9) entrance connector
    fillRect(sandMask, 38, 23, 3, 2, true); // Harbor Market (#10) doorway connector
    fillRect(sandMask, 18, 14, 3, 2, true); // Clock-Tower Academy (#4) doorway connector
    fillRect(sandMask, 39, 14, 3, 2, true); // PokéMart (#11) doorway connector
    fillRect(sandMask, 17, 6, 3, 2, true);  // Ferris Wheel (#1) entrance connector
    bakeSandyPaths(base, sandMask);

    // 4. FIXED CAVE DESIGN & ROUNDED EAST-BANK ROCK MOUNDS (ZERO flat-cut edges!)
    // Complete self-contained 3x2 FireRed Cave Mound sitting naturally on the NW sandy clearing!
    const roundedCaveMound = [
      [152, 153, 154],
      [168, 169, 170]
    ];
    stampPrefab(overlay, solid, 5, 4, roundedCaveMound, 0);
    // Flanking canyon boulders on sand (id 175)
    overlay[5][4] = 175; solid[5][4] = true;
    overlay[4][8] = 175; solid[4][8] = true;

    // Complete self-contained rounded 2x2 Grass Rock Outcrops along the East Riverbank (ZERO flat cut right sides!)
    const roundedRockOutcrop = [
      [104, 106],
      [120, 122]
    ];
    stampPrefab(overlay, solid, 12, 3, roundedRockOutcrop, 0);
    stampPrefab(overlay, solid, 12, 11, roundedRockOutcrop, 0);
    // Natural FireRed boulders on grass (id 159) + flowers along the river bank
    overlay[5][12] = 159; solid[5][12] = true;
    overlay[13][13] = 159; solid[13][13] = true;
    overlay[18][12] = 159; solid[18][12] = true;
    base[10][12] = 4;
    base[14][12] = 4;

    // 5. Two Long FireRed Wooden Plank Bridges crossing the Winding River!
    for (let x = 9; x <= 13; x++) {
      base[7][x] = 446;
      base[8][x] = 454;
      solid[7][x] = false;
      solid[8][x] = false;
      overlay[7][x] = -1;
      overlay[8][x] = -1;

      base[15][x] = 446;
      base[16][x] = 454;
      solid[15][x] = false;
      solid[16][x] = false;
      overlay[15][x] = -1;
      overlay[16][x] = -1;
    }

    // 6. Central Pewter Cobblestone Fountain Plaza Square (x: 24..29, y: 10..14)
    for (let y = 10; y <= 14; y++) {
      for (let x = 24; x <= 29; x++) {
        let id = 449;
        if (y === 10) id = 441;
        else if (y === 14) id = 457;
        else if (x === 24) id = 448;
        else if (x === 29) id = 450;
        base[y][x] = id;
      }
    }
    // Animated 2x2 Stone Plaza Water Fountain centered at (26..27, 11..12)!
    const fountains = [{ tx: 26, ty: 11 }];
    solid[11][26] = true; solid[11][27] = true;
    solid[12][26] = true; solid[12][27] = true;

    // 7. FIXED PROPERLY CAPPED FIRERED PINE FOREST PERIMETER (ZERO flat-chopped tree tops!)
    // North border (extends off top -> capTop=false, capBottom=true)
    stampForestBlock(base, solid, 0, 0, W, 2, { capTop: false, capBottom: true });
    // South border (exposed to grass above -> capTop=true [14,15] pointed treetops!, capBottom=false)
    stampForestBlock(base, solid, 0, H - 2, W, 2, { capTop: true, capBottom: false });
    // West border (continuous edge column down to H-1, matching PalletTown.bin!)
    stampForestBlock(base, solid, 0, 2, 2, H - 2, { capTop: false, capBottom: false, openRight: true });
    // East border UPPER above East Gate (y: 2..13, h=12 even -> ends cleanly with trunks [38,37] on grass y=14!)
    stampForestBlock(base, solid, W - 2, 2, 2, 12, { capTop: false, capBottom: true, openLeft: true });
    // East border LOWER below East Gate (y: 18..31, h=14 even -> starts at y=18 with pointed treetops [14,15]!)
    stampForestBlock(base, solid, W - 2, 18, 2, H - 18, { capTop: true, capBottom: false, openLeft: true });

    // Scenic West Forest Pine Cluster above Cabin #3 (x: 2..3, y: 2..7 -> connected to top border, ends cleanly at y=7!)
    stampForestBlock(base, solid, 2, 2, 2, 6, { capTop: false, capBottom: true, openRight: true });
    // East Edge Pine Accents (properly capped!)
    stampForestBlock(base, solid, 44, 2, 2, 8, { capTop: false, capBottom: true, openLeft: true });
    stampForestBlock(base, solid, 44, 19, 2, 11, { capTop: true, capBottom: true, openLeft: true });

    // Pallet-Town White Picket Fence Garden Row in South Town
    for (let x = 24; x <= 31; x++) {
      if (x === 27 || x === 28) continue;
      overlay[27][x] = 230;
      solid[27][x] = true;
    }
    for (let x = 24; x <= 26; x++) base[28][x] = 4;

    // 8. Stamp ALL 12 Quest Town Buildings (Hybrid Classic FireRed + Custom 2D Animated Landmarks!)
    const quests = Array.isArray(window.QUEST_DATA) ? window.QUEST_DATA : [];
    const buildings = quests.map(q => {
      const isCustom = typeof q.prefab === 'string' && q.prefab.startsWith('CUSTOM_');
      if (isCustom) {
        fillRect(solid, q.rect.tx, q.rect.ty, q.rect.w, q.rect.h, true);
      } else {
        const mat = PREFABS_BASE[q.prefab] || PREFABS_BASE.CERULEAN_HOUSE;
        stampPrefab(overlay, solid, q.rect.tx, q.rect.ty, mat, 0);
      }
      solid[q.door.ty][q.door.tx] = false;
      return {
        kind: 'quest',
        id: q.id,
        prefab: q.prefab,
        isCustom,
        label: `#${q.stop}`,
        title: q.title,
        landmarkName: q.landmarkName,
        rect: q.rect,
        door: q.door,
        data: q
      };
    });

    // 8b. Cozy FireRed Street Props (Iron Lampposts w/ night glow, Wooden Park Benches, Potted Planters!)
    const customProps = [
      // Iron Street Lampposts flanking major boulevards & landmarks
      { kind: 'lamppost', tx: 21, ty: 6 },
      { kind: 'lamppost', tx: 27, ty: 6 },
      { kind: 'lamppost', tx: 39, ty: 6 },
      { kind: 'lamppost', tx: 15, ty: 14 },
      { kind: 'lamppost', tx: 23, ty: 14 },
      { kind: 'lamppost', tx: 37, ty: 14 },
      { kind: 'lamppost', tx: 42, ty: 14 },
      { kind: 'lamppost', tx: 15, ty: 19 },
      { kind: 'lamppost', tx: 30, ty: 23 },
      // Potted Shrub Planters framing the Central Fountain Square & Pond
      { kind: 'planter', tx: 24, ty: 14 },
      { kind: 'planter', tx: 29, ty: 14 },
      { kind: 'planter', tx: 29, ty: 10 },
      { kind: 'planter', tx: 30, ty: 11 },
      { kind: 'planter', tx: 30, ty: 12 },
      // Cozy Wooden Park Benches
      { kind: 'bench', tx: 25, ty: 28 },
      { kind: 'bench', tx: 30, ty: 28 },
      { kind: 'bench', tx: 40, ty: 6 }
    ];
    customProps.forEach(pr => {
      solid[pr.ty][pr.tx] = true;
    });

    // Gliding White Pixel Swan swimming on the West side of the East Town Pond!
    const swans = [{ id: 'swan-pond', x: 31.4, y: 11.4, minX: 31.15, maxX: 32.05, speed: 0.35, dirRight: true }];

    // 9. Official FireRed Town Signs, Cave Trigger & Hidden Item Ball!
    const signs = [
      {
        id: 'sign-welcome',
        tx: 24,
        ty: 10,
        metatile: 2,
        speaker: 'Quest Town Noticeboard',
        text: "QUEST TOWN — Explore all 12 of Tan's College Quests! Visit the spinning Ferris Wheel, Clock-Tower Academy, BINI Concert Stage, TABATA Pitch, or head EAST ➔ to fight Snorlax in Dev Lab!"
      },
      {
        id: 'sign-east-gate',
        tx: 43,
        ty: 14,
        metatile: 3, // Positioned cleanly to the left so DEV LAB ➔ badge never covers it!
        speaker: 'East Route Sign',
        text: "EAST ROUTE ➔ DEV LAB DISTRICT (Silph Co. Campus): See Tan's In-Development & Released builds — and challenge the sleeping SNORLAX Boss!"
      },
      {
        id: 'sign-cave',
        tx: 6,
        ty: 5,
        metatile: -1,
        speaker: 'Cerulean Cliff Cave',
        text: 'A cool breeze echoes from inside this rocky cavern... Rumor says a sleeping Snorlax wandered east into the Dev Lab District!'
      },
      {
        id: 'item-pokeball',
        tx: 3,
        ty: 25,
        isItemBall: true,
        speaker: 'Found an Item!',
        sfx: 'discover',
        text: 'Tan found a Rare Candy hidden in the west tall grass! Try clicking the Customize button up top to switch outfit colors or swap your Partner Pokémon!'
      }
    ];
    signs.forEach(s => {
      if (s.metatile > 0) overlay[s.ty][s.tx] = s.metatile;
      solid[s.ty][s.tx] = true;
    });

    // 10. Official FireRed Roaming People — MANY WITH THEIR OWN FOLLOWING PARTNER POKÉMON!
    const npcs = [
      {
        id: 'npc-kenneth',
        name: 'Classmate Kenneth',
        sheet: 'student',
        tx: 22,
        ty: 8,
        dir: 'right',
        partner: 'charmander',
        roam: { minX: 16, maxX: 28, minY: 7, maxY: 9, speed: 1.25 },
        text: 'Yo! Check out the PokéCenter (#2) right above us—our BSIT "Hatid Sundo" MTV Spoof actually won 2nd Place overall! My Charmander loves the music!'
      },
      {
        id: 'npc-mia',
        name: 'Lass Mia',
        sheet: 'coupleA',
        tx: 20,
        ty: 16,
        dir: 'right',
        partner: 'jigglypuff',
        heartEmote: true,
        roam: { minX: 15, maxX: 25, minY: 15, maxY: 17, speed: 1.05 },
        text: 'Quest Town feels straight out of classic FireRed! My Jigglypuff and I love strolling past the Academy Gym and Central Square!'
      },
      {
        id: 'npc-leo',
        name: 'Trainer Leo',
        sheet: 'coupleB',
        tx: 33,
        ty: 16,
        dir: 'left',
        partner: 'bulbasaur',
        roam: { minX: 28, maxX: 40, minY: 15, maxY: 17, speed: 1.15 },
        text: 'Tip: Walk west across the wooden bridges to check out the rocky canyon cave, or head East into Dev Lab—a giant Snorlax is napping in the Silph courtyard!'
      },
      {
        id: 'npc-aria',
        name: 'Ace Trainer Aria',
        sheet: 'coolF',
        tx: 32,
        ty: 25,
        dir: 'left',
        partner: 'lucario',
        roam: { minX: 22, maxX: 41, minY: 24, maxY: 26, speed: 1.35 },
        text: 'My Lucario senses strong coding aura from the Dev Lab District! You can even pick Lucario, Charizard, or Gengar as YOUR own partner in the Customizer!'
      },
      {
        id: 'npc-blue',
        name: 'Rival Blue',
        sheet: 'blue',
        tx: 15,
        ty: 12,
        dir: 'down',
        partner: 'eevee',
        roam: { minX: 14, maxX: 15, minY: 9, maxY: 23, speed: 1.3 },
        text: 'Smell ya later! Think your partner can beat the Level 30 Snorlax blocking the Dev Lab courtyard? Head east and prove it!'
      },
      {
        id: 'npc-tim',
        name: 'Youngster Tim',
        sheet: 'boy',
        tx: 8,
        ty: 17,
        dir: 'down',
        partner: 'pikachu',
        roam: { minX: 7, maxX: 8, minY: 10, maxY: 20, speed: 1.1 },
        text: 'Walking along the riverfront with my Pikachu is the best! Have you inspected the West Forest Cabin (#3) and Riverside Cottage (#8)?'
      },
      {
        id: 'npc-lab-scout',
        name: 'Lab Scientist',
        sheet: 'labGuide',
        tx: 43,
        ty: 18,
        dir: 'up',
        partner: 'rotom',
        text: "Looking for Tan's In-Development & Released Games? Walk east straight into the DEV LAB DISTRICT—and watch out for the sleeping Snorlax Boss!"
      }
    ];

    // 11. Official ROAMING Overworld Pokémon (including GROUND-WALKING CHARIZARD — no more roof flying!)
    const creatures = [
      {
        id: 'poke-charizard',
        name: 'Charizard',
        sprite: 'charizard',
        portrait: 'charizard',
        tx: 35,
        ty: 8,
        dir: 'left',
        scale: 1.12,
        solid: false,
        sfx: 'charizard',
        emote: '🔥',
        roam: { minX: 29, maxX: 42, minY: 7, maxY: 9, speed: 1.35 },
        text: 'Roooar! 🔥 Charizard is patrolling North Town Boulevard on foot! Want Charizard as your own partner? Open Customize up top!'
      },
      {
        id: 'poke-eevee',
        name: 'Eevee',
        sprite: 'eevee',
        portrait: 'eevee',
        tx: 28,
        ty: 13,
        dir: 'down',
        solid: false,
        sfx: 'eevee',
        emote: '✨',
        roam: { minX: 25, maxX: 28, minY: 13, maxY: 14, speed: 1.05 },
        text: 'Vee-vee! ✨ Eevee loves playing beside the Central Plaza Water Fountain! Tap anywhere to walk, or press Customize to change outfits & partners!'
      },
      {
        id: 'poke-mimikyu',
        name: 'Mimikyu',
        sprite: 'mimikyu',
        portrait: 'mimikyu',
        tx: 7,
        ty: 13,
        dir: 'down',
        solid: false,
        sfx: 'mimikyu',
        emote: '👻',
        roam: { minX: 5, maxX: 8, minY: 7, maxY: 14, speed: 1.0 },
        text: 'Kii-kyu...? 👻 Mimikyu is wandering near the Canyon Cave and West Forest Cabin (#3)!'
      },
      {
        id: 'poke-squirtle',
        name: 'Squirtle',
        sprite: 'squirtle',
        portrait: 'squirtle',
        tx: 35,
        ty: 11,
        dir: 'left',
        solid: false,
        canSwim: true, // Swims on the East side of the wooden footbridge across from the White Swan!
        sfx: 'squirtle',
        emote: '💧',
        roam: { minX: 34, maxX: 35, minY: 11, maxY: 12, speed: 0.65 },
        text: 'Squirtle-squirt! 💧 Splashing beside the wooden footbridge and watching the white swan glide across the pond!'
      },
      {
        id: 'poke-jigglypuff',
        name: 'Jigglypuff',
        sprite: 'jigglypuff',
        portrait: 'jigglypuff',
        tx: 19,
        ty: 25,
        dir: 'down',
        solid: false,
        sfx: 'jigglypuff',
        emote: '♪',
        roam: { minX: 16, maxX: 24, minY: 24, maxY: 26, speed: 0.95 },
        text: 'Jiggly-puff~ ♪ Singing BINI tunes outside the Cerulean Music & Bike Shop (#12)!'
      },
      {
        id: 'poke-bulbasaur',
        name: 'Bulbasaur',
        sprite: 'bulbasaur',
        portrait: 'bulbasaur',
        tx: 26,
        ty: 28,
        dir: 'right',
        solid: false,
        sfx: 'bulbasaur',
        emote: '🌿',
        roam: { minX: 23, maxX: 31, minY: 28, maxY: 29, speed: 0.85 },
        text: 'Bulba-saur! 🌿 Sunbathing by the white picket fence flower beds in South Quest Town!'
      },
      {
        id: 'poke-gengar',
        name: 'Gengar',
        sprite: 'gengar',
        portrait: 'gengar',
        tx: 37,
        ty: 25,
        dir: 'left',
        solid: false,
        sfx: 'gengar',
        emote: '😈',
        roam: { minX: 32, maxX: 42, minY: 24, maxY: 26, speed: 1.2 },
        text: 'Ge-ge-geh! 👻 Gengar is sneaking around Harbor Market (#10) and Tech Workshop (#9)!'
      },
      {
        id: 'poke-charmander',
        name: 'Charmander',
        sprite: 'charmander',
        portrait: 'charmander',
        tx: 6,
        ty: 7,
        dir: 'down',
        solid: false,
        sfx: 'charmander',
        emote: '🔥',
        roam: { minX: 4, maxX: 8, minY: 6, maxY: 8, speed: 1.05 },
        text: 'Char-char! 🔥 Warming up outside the Cerulean Cliff Cave! Walk across the wooden bridge to explore!'
      }
    ];

    // 12. East Route Gate Warps -> Map 2 (Dev Lab District)
    const warps = [
      { tx: 46, ty: 15, targetMap: 'dev-lab', targetTx: 3, targetTy: 13, targetDir: 'right', label: 'DEV LAB ➔' },
      { tx: 46, ty: 16, targetMap: 'dev-lab', targetTx: 3, targetTy: 14, targetDir: 'right', label: 'DEV LAB ➔' },
      { tx: 46, ty: 17, targetMap: 'dev-lab', targetTx: 3, targetTy: 14, targetDir: 'right', label: 'DEV LAB ➔' },
      { tx: 47, ty: 15, targetMap: 'dev-lab', targetTx: 3, targetTy: 13, targetDir: 'right', label: 'DEV LAB ➔' },
      { tx: 47, ty: 16, targetMap: 'dev-lab', targetTx: 3, targetTy: 14, targetDir: 'right', label: 'DEV LAB ➔' },
      { tx: 47, ty: 17, targetMap: 'dev-lab', targetTx: 3, targetTy: 14, targetDir: 'right', label: 'DEV LAB ➔' }
    ];

    return {
      id: 'quest-town',
      name: 'QUEST TOWN',
      subtitle: 'BSIT4-A College Adventures (12 Quests)',
      width: W,
      height: H,
      defaultSpawn: { tx: 26, ty: 14, dir: 'down' },
      base,
      overlay,
      solid,
      buildings,
      fountains,
      customProps,
      swans,
      signs,
      npcs,
      creatures,
      warps,
      extras: {
        charizardSky: false, // Charizard now walks naturally on the ground!
        warpBadgePos: { tx: 46.1, ty: 16.3 }
      }
    };
  }

  // --------------------------------------------------------------------------
  // MAP 2: DEV LAB DISTRICT (38 x 26 — Authentic FireRed Saffron / Silph Co.!)
  // Includes Sleeping SNORLAX BOSS ARENA in the Central Courtyard!
  // --------------------------------------------------------------------------
  function buildDevLab() {
    const W = 38;
    const H = 26;
    const base = createGrid(W, H, 1); // Lush grass outside perimeter
    const overlay = createGrid(W, H, -1);
    const solid = createGrid(W, H, false);

    // 1. Sleek Saffron City Paved Tech Courtyard (official metatile 745!)
    fillRect(base, 3, 2, W - 7, H - 4, 745);
    // Connecting paved West Entry concourse (x: 0..3, y: 13..15)
    fillRect(base, 0, 13, 4, 3, 745);

    // Decorative Pewter Cobblestone Boss Arena Pad right under Sleeping Snorlax (x: 18..22, y: 16..20)!
    for (let y = 16; y <= 20; y++) {
      for (let x = 18; x <= 22; x++) {
        let id = 449;
        if (y === 16) id = 441;
        else if (y === 20) id = 457;
        else if (x === 18) id = 448;
        else if (x === 22) id = 450;
        base[y][x] = id;
      }
    }

    // 2. FIXED PROPERLY CAPPED FIRERED PINE FOREST BORDER (ZERO flat-chopped trees!)
    stampForestBlock(base, solid, 0, 0, W, 2, { capTop: false, capBottom: true });
    stampForestBlock(base, solid, 0, H - 2, W, 2, { capTop: true, capBottom: false });
    // West Upper wall above paved entry (y: 2..11, h=10 even -> ends with rounded trunks [36,37] on grass y=12!)
    stampForestBlock(base, solid, 0, 2, 2, 10, { capTop: false, capBottom: true, openRight: true });
    // West Lower wall below paved entry (y: 16..25, h=10 even -> starts with pointed treetops [14,15]!)
    stampForestBlock(base, solid, 0, 16, 2, H - 16, { capTop: true, capBottom: false, openRight: true });

    // Steep FireRed Brown Rock Cliff Border on the East (just like real Saffron City!)
    for (let y = 2; y < H - 2; y++) {
      base[y][W - 4] = 112;
      base[y][W - 3] = 113;
      base[y][W - 2] = 113;
      base[y][W - 1] = 113;
      solid[y][W - 4] = true;
      solid[y][W - 3] = true;
      solid[y][W - 2] = true;
      solid[y][W - 1] = true;
    }

    // Blue Saffron City Steel Safety Railings along Upper/Lower Plaza Edges
    for (let x = 4; x <= 32; x++) {
      overlay[2][x] = 793;
      solid[2][x] = true;
    }
    for (let x = 4; x <= 32; x++) {
      if (x >= 18 && x <= 22) continue;
      overlay[23][x] = 781;
      solid[23][x] = true;
    }

    // 3. Stamp ALL 6 Dev Lab District Buildings (Hybrid FireRed + Custom 2D Tech Workshop!)
    const devProjects = Array.isArray(window.DEV_PROJECTS) ? window.DEV_PROJECTS : [];
    const buildings = devProjects.map(p => {
      const isCustom = typeof p.prefab === 'string' && p.prefab.startsWith('CUSTOM_');
      if (isCustom) {
        fillRect(solid, p.rect.tx, p.rect.ty, p.rect.w, p.rect.h, true);
      } else {
        const mat = PREFABS_BASE[p.prefab] || PREFABS_BASE.SAFFRON_LAB_GREEN;
        stampPrefab(overlay, solid, p.rect.tx, p.rect.ty, mat, 0);
      }
      solid[p.door.ty][p.door.tx] = false;
      return {
        kind: 'dev',
        id: p.id,
        prefab: p.prefab,
        isCustom,
        label: p.slot,
        title: p.title,
        landmarkName: p.landmarkName,
        status: p.status,
        rect: p.rect,
        door: p.door,
        data: p
      };
    });

    // Cozy Iron Lampposts, Benches & Potted Shrub Planters framing Dev Lab & Snorlax Boss Arena!
    const customProps = [
      { kind: 'lamppost', tx: 4, ty: 9 },
      { kind: 'lamppost', tx: 15, ty: 9 },
      { kind: 'lamppost', tx: 25, ty: 9 },
      { kind: 'lamppost', tx: 32, ty: 9 },
      { kind: 'lamppost', tx: 17, ty: 20 },
      { kind: 'lamppost', tx: 23, ty: 20 },
      { kind: 'planter', tx: 17, ty: 16 },
      { kind: 'planter', tx: 23, ty: 16 },
      { kind: 'bench', tx: 14, ty: 22 }
    ];
    customProps.forEach(pr => {
      solid[pr.ty][pr.tx] = true;
    });

    // 4. Official FireRed Signs
    const signs = [
      {
        id: 'sign-lab-dir',
        tx: 16,
        ty: 14,
        metatile: 2,
        speaker: 'Dev Lab Directory',
        text: 'DEV LAB DISTRICT — WEST WING: Ashbourne Manor & Dig for Animals (In Development). SILPH CO. TOWER: ClinicDesk. EAST WING: CIVIX (Live!) & Quest Town RPG. SOUTH ARENA: Snorlax Boss!'
      },
      {
        id: 'sign-west-return',
        tx: 4,
        ty: 12,
        metatile: 3,
        speaker: 'West Route Gate',
        text: '⬅ WEST ROUTE: Walk left off the paved concourse to return straight to QUEST TOWN (12 College Quests)!'
      }
    ];
    signs.forEach(s => {
      overlay[s.ty][s.tx] = s.metatile;
      solid[s.ty][s.tx] = true;
    });

    // 5. Roaming Dev Lab Staff + THEIR PARTNER POKÉMON!
    const npcs = [
      {
        id: 'npc-oak',
        name: 'Prof. Oak',
        sheet: 'mentor',
        tx: 18,
        ty: 14,
        dir: 'down',
        partner: 'bulbasaur',
        roam: { minX: 15, maxX: 24, minY: 14, maxY: 15, speed: 0.9 },
        text: "Welcome to Tan's Development District! A wild LV.30 Snorlax fell asleep right in our courtyard arena—walk up to it and challenge it to a real Pokémon battle!"
      },
      {
        id: 'npc-sci',
        name: 'Lead Engineer',
        sheet: 'labGuide',
        tx: 10,
        ty: 12,
        dir: 'right',
        partner: 'rotom',
        roam: { minX: 5, maxX: 15, minY: 10, maxY: 15, speed: 1.15 },
        text: 'Check out the West R&D bays! Ashbourne Manor (co-op voice horror) and Dig for Animals (Roblox 5-biome adventure) both have playable trailers inside!'
      },
      {
        id: 'npc-maya',
        name: 'QA Lead Maya',
        sheet: 'coolF',
        tx: 28,
        ty: 12,
        dir: 'left',
        partner: 'lucario',
        roam: { minX: 25, maxX: 32, minY: 10, maxY: 15, speed: 1.2 },
        text: 'CIVIX is live and deployed in the East Wing Hall, and ClinicDesk is running inside Silph Co. Tower! Try battling Snorlax too!'
      },
      {
        id: 'npc-intern',
        name: 'Dev Intern Ken',
        sheet: 'boy',
        tx: 14,
        ty: 20,
        dir: 'right',
        partner: 'gengar',
        roam: { minX: 13, maxX: 17, minY: 17, maxY: 22, speed: 1.05 },
        text: 'Whoa, Snorlax is HUGE! Drop its HP low before throwing a Poké Ball if you want to catch it for the Dev Lab!'
      }
    ];

    // 6. Dev Lab Pokémon + SLEEPING SNORLAX BOSS ENCOUNTER!
    const creatures = [
      {
        id: 'boss-snorlax',
        name: 'Snorlax',
        sprite: 'snorlax',
        portrait: 'snorlax',
        tx: 20,
        ty: 18,
        dir: 'down',
        scale: 1.38,
        solid: true,
        isBossBattle: true,
        sfx: 'snorlax',
        emote: '💤 BOSS',
        text: 'Zzz... SNOR-LAX!! A wild LV.30 Snorlax is fast asleep in the Dev Lab Boss Arena! Wake it up and battle it with your Partner Pokémon?'
      },
      {
        id: 'poke-rotom-lab',
        name: 'Rotom',
        sprite: 'rotom',
        portrait: 'rotom',
        tx: 23,
        ty: 14,
        dir: 'down',
        solid: false,
        sfx: 'rotom',
        emote: '⚡',
        roam: { minX: 21, maxX: 26, minY: 13, maxY: 15, speed: 1.2 },
        text: 'Bzz-zt! ⚡ Silph Co. Tower — ClinicDesk BMI analytics & CSV/SF8 health pipelines running at 100% power!'
      },
      {
        id: 'poke-charizard-lab',
        name: 'Charizard',
        sprite: 'charizard',
        portrait: 'charizard',
        tx: 29,
        ty: 10,
        dir: 'down',
        scale: 1.12,
        solid: false,
        sfx: 'charizard',
        emote: '🔥',
        roam: { minX: 25, maxX: 32, minY: 9, maxY: 11, speed: 1.2 },
        text: 'Roooar! 🔥 Guarding the Released Games East Wing—and itching to battle Snorlax!'
      },
      {
        id: 'poke-eevee-lab',
        name: 'Eevee',
        sprite: 'eevee',
        portrait: 'eevee',
        tx: 8,
        ty: 14,
        dir: 'right',
        solid: false,
        sfx: 'eevee',
        emote: '✨',
        roam: { minX: 5, maxX: 13, minY: 13, maxY: 15, speed: 1.05 },
        text: 'Vee-vee! ✨ Exploring the West R&D Wing prototypes!'
      }
    ];
    creatures.forEach(c => {
      if (c.solid) solid[c.ty][c.tx] = true;
    });

    // 7. West Route Gate Warps back to Quest Town (Silent — BGM only!)
    const warps = [
      { tx: 0, ty: 13, targetMap: 'quest-town', targetTx: 44, targetTy: 15, targetDir: 'left', label: '⬅ QUEST TOWN' },
      { tx: 0, ty: 14, targetMap: 'quest-town', targetTx: 44, targetTy: 16, targetDir: 'left', label: '⬅ QUEST TOWN' },
      { tx: 0, ty: 15, targetMap: 'quest-town', targetTx: 44, targetTy: 16, targetDir: 'left', label: '⬅ QUEST TOWN' },
      { tx: 1, ty: 13, targetMap: 'quest-town', targetTx: 44, targetTy: 15, targetDir: 'left', label: '⬅ QUEST TOWN' },
      { tx: 1, ty: 14, targetMap: 'quest-town', targetTx: 44, targetTy: 16, targetDir: 'left', label: '⬅ QUEST TOWN' },
      { tx: 1, ty: 15, targetMap: 'quest-town', targetTx: 44, targetTy: 16, targetDir: 'left', label: '⬅ QUEST TOWN' }
    ];

    return {
      id: 'dev-lab',
      name: 'DEV LAB DISTRICT',
      subtitle: 'Silph Co. Campus • Builds & Snorlax Boss Arena',
      width: W,
      height: H,
      defaultSpawn: { tx: 4, ty: 14, dir: 'right' },
      base,
      overlay,
      solid,
      buildings,
      fountains: [],
      customProps,
      swans: [],
      signs,
      npcs,
      creatures,
      warps,
      extras: {
        warpBadgePos: { tx: 2.1, ty: 14.5 },
        wingBanners: [
          { tx: 9.5, ty: 3.1, text: '🚧 IN DEVELOPMENT', color: '#f59e0b' },
          { tx: 27.5, ty: 3.1, text: '🚀 DEVELOPED', color: '#10b981' },
          { tx: 20.5, ty: 15.8, text: '⚔️ SNORLAX BOSS ARENA', color: '#ef4444' }
        ]
      }
    };
  }

  let built = null;
  function getMaps() {
    if (!built) {
      built = {
        'quest-town': buildQuestTown(),
        'dev-lab': buildDevLab()
      };
    }
    return built;
  }

  return { getMaps };
})();

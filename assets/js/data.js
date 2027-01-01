/* Platinum Fashion: catalogue data
   Style numbers, chapter names, store details and photography come from platinumfashion.gr.
   PLACEHOLDERS to replace before launch: product names, descriptions, prices and sizes. */
(function () {
  const chapters = [
    { id: 'echoes-winter', name: 'Echoes of Winter', line: 'Prints that hold on to the last of the garden.', stem: 'stem-echoes-winter', wide: 'wide-echoes-of-winter', tint: '#1F6157' },
    { id: 'tailored-harmony', name: 'Tailored Harmony', line: 'Pinstripe, check and one very long bow.', stem: 'stem-tailored-harmony', wide: 'wide-tailored-harmony', tint: '#8EA598' },
    { id: 'flowing-lines', name: 'Flowing Lines', line: 'Long skirts with somewhere to be.', stem: 'stem-flowing-lines', wide: 'wide-flowing-lines', tint: '#B23A26' },
    { id: 'gentle-motion', name: 'Gentle Motion', line: 'Dresses that answer when you move.', stem: 'stem-gentle-motion', wide: 'wide-gentle-motion', tint: '#8A5433' },
    { id: 'timeless-forms', name: 'Timeless Forms', line: 'Shirts and trousers that outlast the season.', stem: 'stem-timeless-forms', wide: 'wide-timeless-forms', tint: '#0F6B4F' },
    { id: 'everyday-icons', name: 'Everyday Icons', line: 'Matching sets for an easy morning.', stem: 'stem-everyday-icons', wide: 'wide-everyday-icons', tint: '#7A1D33' },
    { id: 'soft-layers', name: 'Soft Layers', line: 'Knitwear in every strength of colour.', stem: 'stem-soft-layers', wide: 'wide-soft-layers', tint: '#8B8F86' },
    { id: 'art-comfort', name: 'The Art of Comfort', line: 'Coats with room for the rest of your life.', stem: 'stem-art-comfort', wide: 'wide-art-of-comfort', tint: '#B98A55' },
    { id: 'soft-luxury', name: 'Soft Luxury', line: 'Plush, teddy and quilted, for the cold walk home.', stem: 'stem-soft-luxury', wide: 'wide-soft-luxury', tint: '#3D4570' },
    { id: 'final-touches', name: 'Final Touches', line: 'Scarves that finish the sentence.', stem: 'stem-final-touches', wide: 'wide-final-touches', tint: '#234FA3' }
  ];

  const D = 'Dresses', K = 'Knitwear', C = 'Coats & jackets', T = 'Tops', S = 'Sets', B = 'Trousers', R = 'Skirts', F = 'Scarves';
  // [n, style, name, type, colour, price, garment colour, note, campaign images]
  const raw = {
    'tailored-harmony': [
      [1, '339', 'Ruffled Bow Blouse', T, 'Red', 59, '#7A2A40', 'Sheer, tiered sleeves and a long scarf bow at the neck. Shown with the pinstripe trousers, style 342.', ['fw26-291', 'fw26-4009']],
      [2, '25129', 'Grey Check Blazer', C, 'Grey', 119, '#857B70', 'A single-button blazer in grey check. Shown with the matching straight trousers, style 9002.'],
      [3, '343', 'Pinstripe Jacket', C, 'Grey', 99, '#8D8592', 'Collarless and lightly draped, with a fine pinstripe. Wear it open so the bow does the talking.', ['fw26-382']],
      [4, '25129 / 25130', 'Check Short Suit', S, 'Grey', 149, '#7B7063', 'The grey check blazer with its matching shorts. Made for tights and boots.'],
      [5, '25130', 'Check Tailored Shorts', B, 'Grey', 49, '#7C6855', 'High waist, flared leg, belt loops. The other half of the short suit.']
    ],
    'echoes-winter': [
      [1, '302', 'Mosaic Print Shirt', T, 'Blue', 49, '#566079', 'A roomy shirt with cropped sleeves, printed like light through coloured glass.'],
      [2, '314 / 317', 'Falling Leaf Two-Piece', S, 'Brown', 89, '#B27A35', 'A buttoned top and midi skirt under one drift of leaves. Wear them together or apart.', ['fw26-272|In the blue colourway', 'fw26-237|In the blue colourway']],
      [3, '331', 'Sheer Garden Dress', D, 'Green', 79, '#5D7056', 'A belted shirt dress, sheer at the sleeve and hem, with flowers showing through the dark.', ['fw26-1191|In the midnight colourway', 'fw26-1145|In the midnight colourway']],
      [4, '306 / 309', 'Winter Garden Two-Piece', S, 'Black', 95, '#9A6450', 'A bow-neck blouse and trousers in windowpane check, overgrown with flowers.', ['fw26-448']],
      [5, '322 / 325', 'Brushstroke Two-Piece', S, 'Neutral', 89, '#B59A80', 'A sleeveless top and wide trousers, marked in loose strokes of sand and black.', ['fw26-503|In the mosaic colourway']],
      [6, '335', 'Gilded Scroll Dress', D, 'Brown', 59, '#A06B28', 'A close-fitting midi with long sleeves and a side slit, scrolled in gold.'],
      [7, '310 / 312', 'Plum Pleated Two-Piece', S, 'Purple', 89, '#6F2C50', 'A sheer tie-front shirt over a skirt of fine pleats.'],
      [8, '328', 'Amulet Shift Dress', D, 'Grey', 55, '#7A6343', 'A straight little dress scattered with small gold signs.'],
      [9, '337', 'Shadow Leaf Pleated Dress', D, 'Red', 85, '#6A2836', 'High neck, full sleeve, pleats from yoke to hem.', ['fw26-585|In the green colourway']]
    ],
    'flowing-lines': [
      [1, '2300', 'Tartan Maxi Skirt', R, 'Brown', 55, '#84503F', 'Cut on a generous flare, in brown and cream tartan.'],
      [2, '6645', 'Peony Pleated Skirt', R, 'Blue', 49, '#46679C', 'Pleats in deep blue, with peonies opening at the hem.'],
      [3, '2507', 'Copper Scroll Skirt', R, 'Brown', 59, '#A9583A', 'A full skirt patterned in copper over black.'],
      [4, '6645', 'Moss Pleated Skirt', R, 'Green', 49, '#6C8E76', 'The pleated skirt again, this time in moss and white.'],
      [5, '8507', 'Camel A-Line Skirt', R, 'Neutral', 55, '#BC8B5B', 'A clean A-line with a stitched front panel. Shown with the green roll-neck, style 5326.']
    ],
    'gentle-motion': [
      [1, '04', 'Small Flower Dress', D, 'Brown', 49, '#7A4533', 'A gathered V-neck dress with a tiny print and a sheer sleeve.'],
      [2, '12376', 'Leopard Pleated Dress', D, 'Neutral', 59, '#B38E77', 'Long sleeves, slim belt, a pleated skirt with plenty of movement.'],
      [3, '16201', 'Magnolia Dress', D, 'Pink', 59, '#963B57', 'Large pale flowers on deep wine, gathered softly at the waist.'],
      [4, '1436', 'Medallion Wrap Dress', D, 'Green', 69, '#7C7263', 'A true wrap shape in olive, circled with rose medallions.'],
      [5, '12970', 'Ink Paisley Dress', D, 'Blue', 65, '#4B5878', 'A long, light dress in ink blue with a loose paisley line.'],
      [6, '99467', 'Amber Leopard Maxi', D, 'Brown', 69, '#C97C2F', 'Full length, tiered at the hem, in the warmest print of the season.'],
      [7, '90460', 'Sequin Mini Dress', D, 'Brown', 69, '#85544A', 'Long sleeves, a straight cut and sequins from neck to hem.'],
      [8, '6097', 'Glass Leaf Shift Dress', D, 'Brown', 55, '#9B5238', 'Leaves drawn in white line over rust and black.'],
      [9, '14008', 'Python Maxi Dress', D, 'Neutral', 65, '#A98C69', 'A floor-skimming dress with a tie waist and a soft snake print.'],
      [10, '91491', 'Little Leopard Shirt Dress', D, 'Neutral', 59, '#94805F', 'Buttoned from collar to calf, in leopard at its smallest scale.']
    ],
    'timeless-forms': [
      [1, '2718', 'Patchwork Animal Shirt', T, 'Neutral', 45, '#91806F', 'Two animal prints meet in one easy shirt.'],
      [2, '05720', 'Polka Ruffle Blouse', T, 'Brown', 45, '#744538', 'Cocoa with cream dots, a tie neck and a double ruffle sleeve.'],
      [3, '90066', 'Plum Python Trousers', B, 'Purple', 45, '#84496D', 'A wide, fluid leg in tonal plum. Shown with a rose sweatshirt.'],
      [4, '2852', 'Leopard Tie Top', T, 'Neutral', 39, '#B0927C', 'A soft jersey top that knots at the waist. Shown with the wide trousers, style 2031.'],
      [5, '23193', 'Tile Print Shirt', T, 'Black', 49, '#95897A', 'Black and cream tiles on an oversized shirt with a full sleeve.'],
      [6, '93853', 'Burnt Leopard Shirt', T, 'Brown', 49, '#B05A24', 'Violet spots on burnt orange. Shown with the violet trousers, style 3854.'],
      [7, '98021', 'Fine Check Shirt', T, 'Green', 45, '#70785F', 'A relaxed shirt in a small green check.'],
      [8, '4019', 'Meadow Wrap Top', T, 'Purple', 39, '#7A4E70', 'A crossover jersey top covered in small flowers.'],
      [9, '81494', 'Leopard Tapered Trousers', B, 'Pink', 45, '#CB9080', 'An easy waist, a tapered leg and a rose-tinted leopard.'],
      [10, '98021', 'Chartreuse Leopard Shirt', T, 'Green', 45, '#A9A228', 'The relaxed shirt in the sharpest green of the collection.']
    ],
    'everyday-icons': [
      [1, '344 A / B', 'Sequin Sleeve Set', S, 'Neutral', 79, '#CFAF9C', 'A sweatshirt with sequinned sleeves and matching wide trousers.', ['fw26-980|In the bordeaux colourway']],
      [2, '8207', 'Zigzag Stitch Set', S, 'Black', 75, '#4A4346', 'Black knit, finished with a fine zigzag stitch at every hem.'],
      [3, '501 / 630', 'Chestnut Knit Set', S, 'Brown', 75, '#9B582B', 'A boxy sweater and a wide trouser in one warm shade.'],
      [4, '11560 / 30370', 'Scarlet Set', S, 'Red', 75, '#B51B38', 'A batwing top and wide trousers in full scarlet.'],
      [5, '90404 / 95138', 'Side Stripe Set', S, 'Brown', 69, '#633C40', 'Wide sleeves, wide legs and a clean double stripe.'],
      [6, '3700 / 3707', 'Dove Knit Set', S, 'Grey', 79, '#9E98A2', 'A fine knit sweater and straight trousers in dove grey.'],
      [7, '25005', 'Aegean Knit Set', S, 'Blue', 75, '#6076AC', 'A curved hem, a slouchy shoulder and a wide leg in sea blue.']
    ],
    'soft-layers': [
      [1, '1024', 'Jewelled Crew-Neck', K, 'Red', 45, '#C8131F', 'Bright red, sprinkled with small jewelled sprigs.'],
      [2, '3219', 'Line Drawing Sweater', K, 'Neutral', 49, '#CDBCA4', 'One dark line wanders across an ivory sweater.', ['fw26-4054|In the grey colourway']],
      [3, '5608', 'Flower Pin Sweater', K, 'Brown', 42, '#846753', 'Soft brown marl with a small flower at the shoulder.'],
      [4, '1026', 'Pine Crew-Neck', K, 'Green', 45, '#1B6D68', 'A clean crew-neck in pine, with a fine motif at the chest.'],
      [5, '3228', 'Cobalt V-Neck', K, 'Blue', 45, '#1F47A8', 'A longer line, a side slit and a blue you can see from across the square.'],
      [6, '22233', 'Wine Marl Sweater', K, 'Red', 42, '#932E43', 'A light marl knit with a wide, easy body.'],
      [7, '3575', 'Patch Pocket Sweater', K, 'Neutral', 45, '#CCAD93', 'Oat knit edged in camel, with one small pocket.'],
      [8, '2711', 'Curved Hem Knit', K, 'Green', 42, '#2AA097', 'The colour of the leaf in our logo, with a rounded hem.'],
      [9, '3705', 'Pearl Sweater', K, 'Pink', 52, '#C41C87', 'Magenta, with pearls set in loose diamonds.'],
      [10, '88828', 'Light Crew-Neck', K, 'Neutral', 39, '#B99C90', 'The one you will reach for most. Fine, plain, rose taupe.']
    ],
    'art-comfort': [
      [1, '6011', 'Hooded Camel Coat', C, 'Brown', 139, '#BC7A3E', 'A hood, big pockets and a cut that fits over everything.'],
      [2, '6067', 'Cocoa Coat', C, 'Brown', 139, '#6B4032', 'Clean lapels and a straight, knee-length line.'],
      [3, '7332', 'Long Sky Coat', C, 'Blue', 149, '#7B95D2', 'Ankle length, open front, patch pockets. The coat from the campaign.', ['fw26-70']],
      [4, '6051', 'Grey Check Short Coat', C, 'Grey', 119, '#7F8A88', 'A wide lapel and a roomy body in grey and cream check.'],
      [5, '6575', 'Berry Tartan Coat', C, 'Pink', 149, '#A64059', 'A long tartan coat. Shown with the matching shorts, style 25160.'],
      [6, '62592', 'Striped Fringe Poncho', C, 'Neutral', 79, '#AA9478', 'Broad stripes, a zip front and a long fringe.', ['stem-art-comfort|In the camel colourway']],
      [7, '98417', 'Violet Jacket', C, 'Purple', 99, '#50307A', 'Double-breasted, dropped at the shoulder, deep violet.'],
      [8, '6066', 'Belted Bordeaux Coat', C, 'Red', 149, '#701528', 'Full length, double-breasted, tied at the waist.'],
      [9, '6628', 'Ivory Coat', C, 'Neutral', 139, '#D3C1A6', 'A wide-collared coat with two tortoiseshell buttons.'],
      [10, '98264', 'Blanket Check Jacket', C, 'Brown', 99, '#854026', 'A short, generous jacket in rust check.']
    ],
    'soft-luxury': [
      [1, '1248', 'Drawstring Parka', C, 'Neutral', 89, '#CDA873', 'A light parka with a drawn-in waist and a high collar.'],
      [2, '1350', 'Plush Jewel Jacket', C, 'Brown', 119, '#BC793C', 'Short, plush and closed with jewelled buttons.'],
      [3, '6611', 'Plush Collar Coat', C, 'Black', 129, '#4A3E44', 'A black coat with a deep plush collar and cuffs.'],
      [4, '1321', 'Textured Swing Jacket', C, 'Black', 99, '#48414C', 'A swing shape in black texture, with tortoiseshell buttons.'],
      [5, '2208', 'Plush Gilet', C, 'Black', 79, '#604A5B', 'Plush at the front, easy over a printed blouse.'],
      [6, '1325', 'Teddy Bomber', C, 'Neutral', 85, '#C58E54', 'A zipped bomber in camel teddy.'],
      [7, '2211', 'Long Teddy Coat', C, 'Neutral', 139, '#D2B592', 'A full-length cream teddy coat with a wide collar.', ['stem-soft-luxury']],
      [8, '9205', 'Quilted Jacket', C, 'Green', 79, '#5E5B3A', 'Chevron quilting in olive, cut close and light.']
    ],
    'final-touches': [
      [1, '002', 'Leopard Fringed Scarf', F, 'Brown', 29, '#93705F', 'A long scarf in leopard with a knotted fringe.'],
      [2, '0050', 'Orchid Neck Scarf', F, 'Pink', 19, '#27909A', 'A small square of orchids on teal. Knot it at the side.'],
      [3, '211', 'Saffron Neck Scarf', F, 'Brown', 19, '#B14A1E', 'Zebra lines framed in saffron and rust.'],
      [4, '18CY', 'Zebra and Cobalt Scarf', F, 'Blue', 29, '#2F50A0', 'Zebra on one side of the border, cobalt on the other.'],
      [5, '2005', 'Houndstooth Scarf', F, 'Black', 29, '#BB7429', 'Houndstooth that changes scale as it falls.'],
      [6, '5870', 'Rose Abstract Scarf', F, 'Pink', 29, '#AE5870', 'Overlapping shapes in rose, wine and smoke.'],
      [7, '20CY', 'Ember Scarf', F, 'Red', 29, '#DA5A2A', 'Orange and blue, blurred like a sky after rain.', ['fw26-4071|In the blue colourway']],
      [8, '208', 'Animal Border Neck Scarf', F, 'Neutral', 19, '#BA9D78', 'A small square with a bold animal border.'],
      [9, '2065', 'Tiger Line Scarf', F, 'Grey', 25, '#73718A', 'Fine tiger lines in smoke and black.']
    ]
  };

  // where each figure stands in its studio photo: [centre x, top, bottom], used for close-up crops
  const figure = {"art-comfort-01":[0.522,0.014,0.992],"art-comfort-02":[0.513,0.012,0.99],"art-comfort-03":[0.51,0.022,0.99],"art-comfort-04":[0.5,0.023,0.972],"art-comfort-05":[0.508,0.014,0.992],"art-comfort-06":[0.552,0.022,0.984],"art-comfort-07":[0.535,0.026,0.988],"art-comfort-08":[0.541,0.02,0.988],"art-comfort-09":[0.518,0.018,0.99],"art-comfort-10":[0.518,0.02,0.986],"echoes-winter-01":[0.511,0.02,0.99],"echoes-winter-02":[0.49,0.02,0.99],"echoes-winter-03":[0.532,0.022,0.986],"echoes-winter-04":[0.471,0.016,0.986],"echoes-winter-05":[0.572,0.016,0.984],"echoes-winter-06":[0.513,0.02,0.994],"echoes-winter-07":[0.51,0.024,0.99],"echoes-winter-08":[0.523,0.024,0.982],"echoes-winter-09":[0.474,0.016,0.99],"everyday-icons-01":[0.483,0.024,0.986],"everyday-icons-02":[0.532,0.018,0.992],"everyday-icons-03":[0.508,0.02,0.988],"everyday-icons-04":[0.475,0.01,0.99],"everyday-icons-05":[0.48,0.014,0.988],"everyday-icons-06":[0.574,0.026,0.988],"everyday-icons-07":[0.542,0.022,0.988],"final-touches-01":[0.566,0.014,0.986],"final-touches-02":[0.534,0.008,1.0],"final-touches-03":[0.567,0.016,1.0],"final-touches-04":[0.506,0.014,0.99],"final-touches-05":[0.491,0.016,0.988],"final-touches-06":[0.511,0.018,0.992],"final-touches-07":[0.481,0.02,0.984],"final-touches-08":[0.528,0.018,1.0],"final-touches-09":[0.51,0.012,0.988],"flowing-lines-01":[0.504,0.024,0.988],"flowing-lines-02":[0.505,0.012,0.988],"flowing-lines-03":[0.502,0.018,0.98],"flowing-lines-04":[0.49,0.028,0.982],"flowing-lines-05":[0.535,0.028,0.984],"gentle-motion-01":[0.494,0.02,0.988],"gentle-motion-02":[0.537,0.01,0.99],"gentle-motion-03":[0.538,0.026,0.99],"gentle-motion-04":[0.548,0.016,0.99],"gentle-motion-05":[0.461,0.016,0.988],"gentle-motion-06":[0.58,0.016,0.988],"gentle-motion-07":[0.481,0.022,0.988],"gentle-motion-08":[0.536,0.02,0.988],"gentle-motion-09":[0.54,0.019,0.986],"gentle-motion-10":[0.5,0.023,0.972],"soft-layers-01":[0.503,0.026,0.99],"soft-layers-02":[0.441,0.022,0.992],"soft-layers-03":[0.511,0.016,0.988],"soft-layers-04":[0.506,0.02,0.99],"soft-layers-05":[0.527,0.016,0.988],"soft-layers-06":[0.519,0.018,0.986],"soft-layers-07":[0.494,0.018,0.982],"soft-layers-08":[0.517,0.016,0.984],"soft-layers-09":[0.451,0.02,0.994],"soft-layers-10":[0.513,0.02,0.988],"soft-luxury-01":[0.546,0.026,0.945],"soft-luxury-02":[0.532,0.02,0.986],"soft-luxury-03":[0.52,0.016,0.996],"soft-luxury-04":[0.494,0.02,0.988],"soft-luxury-05":[0.459,0.02,0.982],"soft-luxury-06":[0.502,0.02,0.982],"soft-luxury-07":[0.519,0.016,0.992],"soft-luxury-08":[0.467,0.016,0.976],"tailored-harmony-01":[0.485,0.016,0.988],"tailored-harmony-02":[0.49,0.018,0.988],"tailored-harmony-03":[0.506,0.018,0.988],"tailored-harmony-04":[0.564,0.02,0.986],"tailored-harmony-05":[0.503,0.012,0.984],"timeless-forms-01":[0.505,0.016,0.982],"timeless-forms-02":[0.456,0.026,0.984],"timeless-forms-03":[0.526,0.014,0.99],"timeless-forms-04":[0.464,0.016,0.986],"timeless-forms-05":[0.507,0.022,0.992],"timeless-forms-06":[0.453,0.022,0.99],"timeless-forms-07":[0.495,0.024,0.99],"timeless-forms-08":[0.558,0.022,0.992],"timeless-forms-09":[0.584,0.016,0.986],"timeless-forms-10":[0.521,0.018,0.988]};

  const products = [];
  chapters.forEach(ch => raw[ch.id].forEach(r => {
    const id = ch.id + '-' + String(r[0]).padStart(2, '0');
    products.push({
      id, chapter: ch.id, style: r[1], name: r[2], type: r[3], colour: r[4], price: r[5], c: r[6], note: r[7],
      campaign: (r[8] || []).map(s => { const [img, cap] = s.split('|'); return { img, cap: cap || 'As worn in the campaign' }; }),
      img: `assets/img/products/${id}.webp`, thumb: `assets/img/products/${id}-s.webp`,
      sizes: r[3] === F ? ['One size'] : ['S', 'M', 'L', 'XL'],
      fig: figure[id],
      closeUp: ch.id === 'final-touches' && [2, 3, 8].includes(r[0])
    });
  }));

  // figures for the line-up, with cut-out width / height
  const lineup = [
    ['soft-luxury-02', .4229],
    ['everyday-icons-04', .3381],
    ['tailored-harmony-03', .3407],
    ['echoes-winter-09', .3797],
    ['art-comfort-03', .3551],
    ['timeless-forms-06', .3068],
    ['gentle-motion-04', .4288],
    ['art-comfort-08', .3161],
    ['flowing-lines-02', .4314],
    ['everyday-icons-03', .3297],
    ['soft-luxury-07', .378],
    ['echoes-winter-07', .328],
    ['flowing-lines-04', .4153],
    ['art-comfort-07', .3424],
    ['gentle-motion-06', .3847],
    ['tailored-harmony-02', .3102],
    ['timeless-forms-03', .3636],
    ['art-comfort-01', .3127]
  ];

  const collections = {
    poetry: {
      name: 'The Poetry of Essence', season: 'Fall/Winter 2026–27', tint: '#5C1A30', leaf: '#2AA3A8', ground: '#F3F0F0',
      cover: 'fw26-382', intro: 'True elegance is found in the essentials.',
      text: 'Timeless silhouettes, clean lines and careful details. Pieces made to last, and to be worn your own way for years.',
      spreads: [
        { t: 'wide', img: 'wide-tailored-harmony', ar: '3400/1043', alt: 'A model in a pinstripe suit and bordeaux bow blouse beside a sage-green door', shop: 'tailored-harmony-03' },
        { t: 'pair', a: 'fw26-291', b: 'fw26-382', altA: 'Bordeaux bow blouse with pinstripe trousers in a dark bar', altB: 'Pinstripe suit walking past green shutters and olive trees', shopA: 'tailored-harmony-01', shopB: 'tailored-harmony-03' },
        { t: 'solo', img: 'fw26-585', side: 'right', alt: 'Green pleated dress against a teal wall of framed photographs', head: 'Dark flowers, lit by lamplight.', text: 'The prints were drawn like evening: leaves and petals that only show themselves when the fabric moves.', shop: 'echoes-winter-09' },
        { t: 'pair', a: 'fw26-1145', b: 'fw26-1191', altA: 'Midnight shirt dress against a limestone wall', altB: 'Closer view of the midnight shirt dress', shopA: 'echoes-winter-03', shopB: 'echoes-winter-03' },
        { t: 'wide', img: 'wide-soft-luxury', ar: '3400/1043', alt: 'Cream teddy coat and wine skirt outside a blue and red doorway', shop: 'soft-luxury-07' },
        { t: 'pair', a: 'fw26-448', b: 'fw26-503', altA: 'Floral check two-piece against a teal wall', altB: 'Mosaic print two-piece at a bar', shopA: 'echoes-winter-04', shopB: 'echoes-winter-05' },
        { t: 'solo', img: 'fw26-70', side: 'left', alt: 'Long sky-blue coat over a leopard shirt', head: 'One coat, the colour of the weather clearing.', text: 'Ankle length, open at the front, and light enough to keep walking in.', shop: 'art-comfort-03' },
        { t: 'pair', a: 'fw26-237', b: 'fw26-272', altA: 'Leaf print two-piece among olive trees', altB: 'Closer view of the leaf print two-piece', shopA: 'echoes-winter-02', shopB: 'echoes-winter-02' },
        { t: 'wide', img: 'wide-timeless-forms', ar: '3400/1043', alt: 'Emerald blouse and leopard trousers beside a green door', shop: 'timeless-forms-09' },
        { t: 'pair', a: 'fw26-980', b: 'fw26-4054', altA: 'Bordeaux sequin-sleeve set against a teal wall', altB: 'Grey line drawing sweater and leopard beret at a café table', shopA: 'everyday-icons-01', shopB: 'soft-layers-02' },
        { t: 'pair', a: 'fw26-4071', b: 'fw26-1337', altA: 'Blue scarf with a plush hat', altB: 'Brushstroke print shift dress by a gilded mirror', shopA: 'final-touches-07' }
      ]
    },
    ylea: {
      name: 'Yléa', season: 'Spring/Summer 2026', tint: '#1E8C87', leaf: '#F2C14E', ground: '#FBF6EC',
      cover: 'ss26-14', intro: 'A summer ritual in earth and form.',
      text: 'Yléa takes its name from hyle, the ancient Greek word for matter. Natural fabrics, moving light and the calm of earth tones.',
      spreads: [
        { t: 'wide', img: 'ss26-20', ar: '1200/640', alt: 'Blue and white print dress on sea rocks under a deep blue sky' },
        { t: 'pair', a: 'ss26-14', b: 'ss26-12', altA: 'Turquoise ruffled dress beneath ochre arches', altB: 'White and gold printed dress in afternoon sun' },
        { t: 'solo', img: 'ss26-21', side: 'left', alt: 'Printed maxi dress standing on granite rocks', head: 'Stone, salt and a long skirt.', text: 'Shapes that catch the wind and ask for very little else.' },
        { t: 'pair', a: 'ss26-3', b: 'ss26-22', altA: 'Aqua print two-piece against a blue wall', altB: 'Multicolour print set on ochre steps' },
        { t: 'wide', img: 'ss26-19', ar: '1200/640', alt: 'Two models in blue on an ochre terrace' },
        { t: 'pair', a: 'ss26-8', b: 'ss26-5', altA: 'Terracotta leaf print two-piece by the sea', altB: 'Black embroidered kaftan on a pebble beach' },
        { t: 'solo', img: 'ss26-2', side: 'right', alt: 'Black and cream floral dress in an ochre room', head: 'The colour of the wall at six o’clock.', text: 'Ochre, clay and cream, with black to draw the outline.' },
        { t: 'pair', a: 'ss26-7', b: 'ss26-11', altA: 'Two animal line print looks with straw hats', altB: 'Sand embroidered shirt and trousers under palms' },
        { t: 'wide', img: 'ss26-9', ar: '1200/640', alt: 'Cream printed set on a woven rug' },
        { t: 'pair', a: 'ss26-10', b: 'ss26-1', altA: 'White embroidered set beside a palm', altB: 'Patterned dress and straw hat in a garden' }
      ]
    },
    rebellion: {
      name: 'The Quiet Rebellion', season: 'Fall/Winter 2025–26', tint: '#8E2F35', leaf: '#8DB9D2', ground: '#F6F0EC',
      cover: 'fw25-3', intro: 'For those who chose to whisper.',
      text: 'Softness with intention. Earth tones, layered shapes and textures that tell their story without raising their voice.',
      spreads: [
        { t: 'wide', img: 'fw25-5', ar: '1600/860', alt: 'Violet coat against an ochre wall with a bicycle' },
        { t: 'pair', a: 'fw25-3', b: 'fw25-4', altA: 'Blue and black wrap dress by a red wall', altB: 'Cream plush jacket over a sheer blouse' },
        { t: 'solo', img: 'fw25-13', side: 'right', alt: 'Green coat in a velvet armchair, with a cat', head: 'The cat was not styled.', text: 'Velvet chairs, brick walls and clothes soft enough to settle into.' },
        { t: 'pair', a: 'fw25-12', b: 'fw25-15', altA: 'Burnt orange coat over violet trousers', altB: 'Black coat and plum printed skirt on a green sofa' },
        { t: 'wide', img: 'fw25-2', ar: '1488/860', alt: 'Two models outside a red wall and pale blue door' },
        { t: 'pair', a: 'fw25-8', b: 'fw25-11', altA: 'Diamond pattern coat and grey skirt', altB: 'Violet coat in a slant of light' },
        { t: 'solo', img: 'fw25-18', side: 'left', alt: 'Red knit set on a velvet sofa', head: 'Resistance, worn gently.', text: 'Full colour, flat shoes, feet up.' },
        { t: 'pair', a: 'fw25-9', b: 'fw25-16', altA: 'Two looks in a sunlit ochre garden', altB: 'Black patterned coat with a blue satin shirt' },
        { t: 'pair', a: 'fw25-19', b: 'fw25-20', altA: 'Teal padded coat against brick', altB: 'Wine print tunic seated in a window' }
      ]
    }
  };

  const stores = [
    { name: 'Platinum Fashion', street: 'Ermou 72', area: 'Monastiraki, Athens 105 51', tel: '+30 210 3211605', kind: 'Retail store' },
    { name: 'Eros', street: 'Pandrossou 91A', area: 'Monastiraki, Athens 105 55', tel: '+30 210 3219138', kind: 'Retail store' },
    { name: 'Platinum Fashion', street: 'Tsamadou 18–20', area: 'Piraeus 185 31', tel: '+30 210 4226198', kind: 'Retail store' }
  ];
  const wholesale = { name: 'Platinum Fashion wholesale', street: 'Ermou 74', area: 'Monastiraki, Athens 105 51', tel: '+30 210 3219809', kind: 'Wholesale showroom' };

  const dims = { 'film-poster': [720, 1280], 'fw25-1': [795, 1200], 'fw25-10': [800, 1200], 'fw25-11': [800, 1200], 'fw25-12': [766, 1200], 'fw25-13': [800, 1200], 'fw25-14': [785, 1200], 'fw25-15': [765, 1200], 'fw25-16': [1200, 1800], 'fw25-17': [787, 1200], 'fw25-18': [800, 1200], 'fw25-19': [780, 1200], 'fw25-2': [1488, 1200], 'fw25-20': [782, 1200], 'fw25-3': [778, 1200], 'fw25-4': [747, 1200], 'fw25-5': [1600, 1108], 'fw25-6': [800, 1200], 'fw25-7': [1236, 1200], 'fw25-8': [783, 1200], 'fw25-9': [800, 1200], 'fw26-1145': [1323, 1984], 'fw26-1191': [1323, 1984], 'fw26-1337': [1323, 1984], 'fw26-237': [1323, 1984], 'fw26-272': [1323, 1984], 'fw26-291': [1323, 1984], 'fw26-382': [1323, 1984], 'fw26-4009': [1200, 1800], 'fw26-4054': [1200, 1800], 'fw26-4061': [1200, 1800], 'fw26-4071': [1200, 1800], 'fw26-448': [1323, 1984], 'fw26-503': [2200, 3300], 'fw26-585': [2200, 3300], 'fw26-70': [1323, 1984], 'fw26-980': [1323, 1984], 'house-1': [400, 550], 'house-2': [500, 400], 'house-3': [400, 550], 'house-4': [400, 550], 'house-6': [400, 550], 'house-7': [600, 400], 'house-8': [600, 400], 'house-9': [600, 400], 'ss26-1': [1200, 1800], 'ss26-10': [1200, 1800], 'ss26-11': [1200, 1685], 'ss26-12': [1200, 1800], 'ss26-14': [1200, 1800], 'ss26-16': [1200, 800], 'ss26-17': [1200, 843], 'ss26-19': [1200, 800], 'ss26-2': [1200, 1800], 'ss26-20': [1200, 800], 'ss26-21': [1200, 1800], 'ss26-22': [1200, 1709], 'ss26-3': [1200, 1800], 'ss26-4': [1200, 1820], 'ss26-5': [1200, 1800], 'ss26-6': [1200, 1800], 'ss26-7': [1200, 1854], 'ss26-8': [1200, 1800], 'ss26-9': [1200, 800], 'stem-art-comfort': [1400, 1400], 'stem-echoes-winter': [1323, 1323], 'stem-everyday-icons': [1028, 1028], 'stem-final-touches': [1100, 1100], 'stem-flowing-lines': [1400, 1400], 'stem-gentle-motion': [1400, 1400], 'stem-soft-layers': [1400, 1400], 'stem-soft-luxury': [1400, 1400], 'stem-tailored-harmony': [1400, 1400], 'stem-timeless-forms': [1400, 1400], 'wide-art-of-comfort': [3400, 1043], 'wide-echoes-of-winter': [1903, 584], 'wide-everyday-icons': [1903, 584], 'wide-final-touches': [1903, 584], 'wide-flowing-lines': [3400, 1043], 'wide-gentle-motion': [3400, 1043], 'wide-soft-layers': [3400, 1043], 'wide-soft-luxury': [3400, 1043], 'wide-tailored-harmony': [3400, 1043], 'wide-timeless-forms': [3400, 1043] };

  window.PF = {
    chapters, products, lineup, collections, stores, wholesale,
    byId: Object.fromEntries(products.map(p => [p.id, p])),
    chapter: id => chapters.find(c => c.id === id),
    camp: (n, s) => `assets/img/campaign/${n}${s ? '-s' : ''}.webp`,
    // real sizes, so the page holds each picture's place before it loads
    wh: n => dims[n] ? ` width="${dims[n][0]}" height="${dims[n][1]}"` : ''
  };
})();

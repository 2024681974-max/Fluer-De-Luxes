// ==========================================
// FLEUR DE LUXE - BOUQUET PRODUCT DATABASE
// ==========================================

const bouquetProducts = [

    // ======================================
    // 0. ANNIVERSARY & ROMANCE
    // ======================================

    {
        id: "royal-roses",
        occasion: 0,
        name: "Royal Roses",
        price: 159.00,

        image: "royal-roses.png",

        flowers: "Red roses and fresh greenery",

        description: "A timeless expression of love featuring elegant red roses, beautifully arranged and wrapped to create a romantic and unforgettable gift.",

        size: "Standard bouquet",

        perfectFor: "Anniversaries, Valentine's Day and romantic surprises"
    },

    {
        id: "sweet-romance",
        occasion: 0,
        name: "Sweet Romance",
        price: 139.00,

        image: "sweet-romance.png",

        flowers: "Pink roses and baby's breath",

        description: "A delicate combination of soft pink roses and baby's breath, thoughtfully arranged to express affection, admiration and everlasting love.",

        size: "Standard bouquet",

        perfectFor: "Anniversaries, romantic dates and expressions of love"
    },

    {
        id: "eternal-love",
        occasion: 0,
        name: "Eternal Love",
        price: 189.00,

        image: "eternal-love.png",

        flowers: "Red roses, white roses and eucalyptus",

        description: "An elegant arrangement of red and white roses complemented by fresh eucalyptus, symbolising passionate love, sincerity and a beautiful connection that lasts forever.",

        size: "Premium bouquet",

        perfectFor: "Wedding anniversaries, proposals and romantic celebrations"
    },


    // ======================================
    // 1. BIRTHDAY CELEBRATIONS
    // ======================================

    {
        id: "sunshine-delight",
        occasion: 1,
        name: "Sunshine Delight",
        price: 119.00,

        image: "sunshine-delight.png",

        flowers: "Sunflowers and baby's breath",

        description: "Bright and cheerful sunflowers arranged with delicate baby's breath to bring warmth, happiness and sunshine to someone's special day.",

        size: "Standard bouquet",

        perfectFor: "Birthdays, friendship gifts and cheerful surprises"
    },

    {
        id: "birthday-blush",
        occasion: 1,
        name: "Birthday Blush",
        price: 129.00,

        image: "birthday-blush.png",

        flowers: "Pink roses, carnations and baby's breath",

        description: "A charming arrangement of pink roses, carnations and delicate baby's breath that brings sweetness and elegance to birthday celebrations.",

        size: "Standard bouquet",

        perfectFor: "Birthdays, best friends and family celebrations"
    },

    {
        id: "colourful-wishes",
        occasion: 1,
        name: "Colourful Wishes",
        price: 149.00,

        image: "colourful-wishes.png",

        flowers: "Gerbera daisies, roses and chrysanthemums",

        description: "A vibrant combination of gerbera daisies, roses and chrysanthemums designed to celebrate happiness, friendship and another beautiful year of life.",

        size: "Premium bouquet",

        perfectFor: "Birthday parties and joyful celebrations"
    },


    // ======================================
    // 2. WEDDINGS & ENGAGEMENTS
    // ======================================

    {
        id: "bridal-elegance",
        occasion: 2,
        name: "Bridal Elegance",
        price: 219.00,

        image: "bridal-elegance.png",

        flowers: "White roses, baby's breath and eucalyptus",

        description: "A sophisticated bridal bouquet featuring timeless white roses, delicate baby's breath and fresh eucalyptus, representing purity, elegance and everlasting commitment.",

        size: "Bridal bouquet",

        perfectFor: "Weddings, bridal ceremonies and solemnisation"
    },

    {
        id: "forever-yours",
        occasion: 2,
        name: "Forever Yours",
        price: 189.00,

        image: "forever-yours.png",

        flowers: "Blush pink roses, white roses and lisianthus",

        description: "A romantic combination of blush pink roses, white roses and lisianthus, beautifully arranged to celebrate the beginning of a lifetime together.",

        size: "Premium bouquet",

        perfectFor: "Engagements, weddings and bridal showers"
    },

    {
        id: "ivory-dream",
        occasion: 2,
        name: "Ivory Dream",
        price: 239.00,

        image: "ivory-dream.png",

        flowers: "White lilies, white roses and eucalyptus",

        description: "An exquisite arrangement of white lilies, white roses and fresh eucalyptus that creates a graceful and luxurious atmosphere for unforgettable wedding celebrations.",

        size: "Premium bouquet",

        perfectFor: "Weddings, engagements and elegant ceremonies"
    },


    // ======================================
    // 3. GRADUATION
    // ======================================

    {
        id: "golden-achievement",
        occasion: 3,
        name: "Golden Achievement",
        price: 129.00,

        image: "golden-achievement.png",

        flowers: "Sunflowers, yellow roses and baby's breath",

        description: "A radiant combination of sunflowers, yellow roses and baby's breath celebrating hard work, determination and success. The perfect floral gift for a proud graduate.",

        size: "Standard bouquet",

        perfectFor: "Graduations, academic achievements and congratulations"
    },

    {
        id: "blooming-success",
        occasion: 3,
        name: "Blooming Success",
        price: 149.00,

        image: "blooming-success.png",

        flowers: "Lavender, carnations and eucalyptus",

        description: "Celebrate new beginnings and remarkable achievements with a graceful arrangement of lavender, carnations and fresh eucalyptus.",

        size: "Standard bouquet",

        perfectFor: "Graduations, award ceremonies and personal achievements"
    },

    {
        id: "bright-future",
        occasion: 3,
        name: "Bright Future",
        price: 169.00,

        image: "bright-future.png",

        flowers: "Sunflowers, gerbera daisies and white roses",

        description: "A joyful arrangement of sunflowers, gerbera daisies and white roses symbolising hope, ambition and exciting opportunities ahead.",

        size: "Premium bouquet",

        perfectFor: "Convocations, graduations and career milestones"
    },


    // ======================================
    // 4. MOTHER'S DAY
    // ======================================

    {
        id: "mothers-embrace",
        occasion: 4,
        name: "Mother's Embrace",
        price: 139.00,

        image: "mothers-embrace.png",

        flowers: "Purple orchids, light blue hydrangeas and pink peonies",

        description: "A heartfelt arrangement of purple orchids, light blue hydrangeas and pink peonies representing a mother's unconditional love, kindness and warmth.",

        size: "Standard bouquet",

        perfectFor: "Mother's Day and appreciation gifts"
    },

    {
        id: "graceful-love",
        occasion: 4,
        name: "Graceful Love",
        price: 159.00,

        image: "graceful-love.png",

        flowers: "Peach tulips, white orchids and eucalyptus",

        description: "An elegant arrangement of peach tulips, white orchids and fresh eucalyptus created to express gratitude and admiration for the wonderful women who make life beautiful.",

        size: "Premium bouquet",

        perfectFor: "Mother's Day, mother's birthday and appreciation"
    },

    {
        id: "dearest-mama",
        occasion: 4,
        name: "Dearest Mama",
        price: 179.00,

        image: "dearest-mama.png",

        flowers: "Orange velvet flowers, yellow tulips and eucalyptus",

        description: "A vibrant combination of orange velvet flowers, yellow tulips and fresh eucalyptus, thoughtfully arranged to celebrate a mother's endless love and devotion.",

        size: "Premium bouquet",

        perfectFor: "Mother's Day and meaningful family celebrations"
    },


    // ======================================
    // 5. SYMPATHY & CONDOLENCES
    // ======================================

    {
        id: "peaceful-whispers",
        occasion: 5,
        name: "Peaceful Whispers",
        price: 149.00,

        image: "peaceful-whispers.png",

        flowers: "Purple orchids, white lilies and eucalyptus",

        description: "A peaceful arrangement of purple orchids, white lilies and fresh eucalyptus, offering comfort, sincerity and heartfelt sympathy during difficult moments.",

        size: "Standard bouquet",

        perfectFor: "Sympathy, condolences and remembrance"
    },

    {
        id: "gentle-remembrance",
        occasion: 5,
        name: "Gentle Remembrance",
        price: 169.00,

        image: "gentle-remembrance.png",

        flowers: "Pastel blue hydrangeas, lavender roses, blush pink roses, white lilies, lavender, baby's breath and eucalyptus",

        description: "A graceful arrangement of soft pastel blooms, white lilies and delicate greenery, thoughtfully designed to express heartfelt sympathy, comfort and remembrance during difficult moments.",

        size: "Premium bouquet",

        perfectFor: "Memorial services, condolences and remembrance"
    },

    {
        id: "eternal-peace",
        occasion: 5,
        name: "Eternal Peace",
        price: 199.00,

        image: "eternal-peace.png",

        flowers: "White lilies, white roses and chrysanthemums",

        description: "A graceful floral tribute featuring white lilies, white roses and chrysanthemums, symbolising peace, everlasting memories and heartfelt compassion during times of sorrow.",

        size: "Premium bouquet",

        perfectFor: "Condolences, memorials and sympathy tributes"
    }

];

// ==========================================
// END OF BOUQUET PRODUCT DATABASE
// ==========================================

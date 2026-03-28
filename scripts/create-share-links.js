// Google Photos - Create Share Links
//
// HOW TO USE:
// 1. Open scripts/private-albums.json and copy ALL of its contents
// 2. Replace the [] on the ALBUMS line below with that JSON
// 3. Go to https://photos.google.com (logged in, stay on this page)
// 4. Open DevTools (Cmd+Option+J), paste whole script, press Enter
// 5. Wait ~15 min - do not close or navigate the tab
// 6. Copy the JSON output at the end and send to Claude

(async () => {

  const ALBUMS = [
    {
      "slug": "1980s",
      "title": "1980s",
      "albumUrl": "https://photos.google.com/album/AF1QipM6doguuC83mlFGOGsbHQp9F193pXAXVV5DKYgN"
    },
    {
      "slug": "1990s",
      "title": "1990s",
      "albumUrl": "https://photos.google.com/album/AF1QipPB0w6LrnACJKyjPRqogAbyBmhZtV1xfGiMQ2HG"
    },
    {
      "slug": "2015-cubs",
      "title": "2015 Cubs",
      "albumUrl": "https://photos.google.com/album/AF1QipPYmhMigGbKrwjMBpf7CVMQ-3RjCMr1rUhhYYQw"
    },
    {
      "slug": "2016-winter-camp",
      "title": "2016 Winter Camp",
      "albumUrl": "https://photos.google.com/album/AF1QipNUUUKmwzIUUSG3_i8mVp6fW1wnL1xBl9LFm1h5"
    },
    {
      "slug": "apl-training-derbyshire-2015",
      "title": "APL Training - Derbyshire 2015",
      "albumUrl": "https://photos.google.com/album/AF1QipO24IKl3xh4ryd53TWYyvi3BEGuztoVq-E5GVix"
    },
    {
      "slug": "argentina-expedition-2011",
      "title": "Argentina Expedition 2011",
      "albumUrl": "https://photos.google.com/album/AF1QipMoajXj-mWQuOCnGTK4M-Jc5ekVFhFK5eBLESp-"
    },
    {
      "slug": "belchamps-troop-ii-feb-2020",
      "title": "Belchamps Troop II Feb 2020",
      "albumUrl": "https://photos.google.com/album/AF1QipP9RacF1wMGOhFldOw56lPDFHd4O4M_6HE6BfOY"
    },
    {
      "slug": "brecon-explorer-dofe-expedition-training-troop-ii-kayak-2018",
      "title": "Brecon - Explorer DofE Expedition training & Troop II Kayak 2018",
      "albumUrl": "https://photos.google.com/album/AF1QipNoxZYOJkMrdc3-JQBHdqhCYPqo-5Rkp3N7yp8O"
    },
    {
      "slug": "broadstone-activity-weekend-march-2012",
      "title": "Broadstone Activity Weekend, March 2012",
      "albumUrl": "https://photos.google.com/album/AF1QipPSbprxqhU5zeoGEQeS1n_ywTbHUvcNpNF1P63L"
    },
    {
      "slug": "broadstone-hike-weekend-2024",
      "title": "Broadstone Hike Weekend 2024",
      "albumUrl": "https://photos.google.com/album/AF1QipNDk-5HhsxatlUbhtDvdb5kiyet8XxSlbTNlhhD"
    },
    {
      "slug": "broadstone-service-team",
      "title": "Broadstone Service Team",
      "albumUrl": "https://photos.google.com/album/AF1QipPfhMzi3pd3GvXywAKbXe5CrBvDlapDlXpsLbhz"
    },
    {
      "slug": "bulgaria-expedition-2023",
      "title": "Bulgaria Expedition 2023",
      "albumUrl": "https://photos.google.com/album/AF1QipOpi55vBJXCi6FnR7X5oSdoo2GTwhUaE-3d1zjj"
    },
    {
      "slug": "cadbury-world-2018",
      "title": "Cadbury World 2018",
      "albumUrl": "https://photos.google.com/album/AF1QipODnpoAUP_kZRIF3Co2c3GorpiNXyLT0ikvkAfJ"
    },
    {
      "slug": "canal-boating-on-the-grand-union-canal-2015",
      "title": "Canal Boating on the Grand Union Canal 2015",
      "albumUrl": "https://photos.google.com/album/AF1QipOhEDO7ZBFv5vPLuUK7i6J72R-De1R_w91CVXed"
    },
    {
      "slug": "caving-in-somerset-2013",
      "title": "Caving in Somerset 2013",
      "albumUrl": "https://photos.google.com/album/AF1QipMy03nIeEU7BGYA4jZ3vfyESiw4O1sFSgOed9-V"
    },
    {
      "slug": "caving-in-somerset-2019",
      "title": "Caving in Somerset 2019",
      "albumUrl": "https://photos.google.com/album/AF1QipPIQOETLO1mhIPKY5Ontli7eqhXMJ3sWINONfYW"
    },
    {
      "slug": "caving-in-the-mendips-2014",
      "title": "Caving in the Mendips 2014",
      "albumUrl": "https://photos.google.com/album/AF1QipOxEFsm1F5Fr6ewE-Z9lsWDlTwWCZ0mobohaFLM"
    },
    {
      "slug": "caving-somerset-2011",
      "title": "Caving Somerset 2011",
      "albumUrl": "https://photos.google.com/album/AF1QipORjUzYHJfx6OTQwySpEZjtgGB4TToE57fllr_a"
    },
    {
      "slug": "christmas-camp-2011",
      "title": "Christmas Camp 2011",
      "albumUrl": "https://photos.google.com/album/AF1QipPot370d3JvnDcfnG7MWO3r-fHBIJMfHuNbyQ5O"
    },
    {
      "slug": "christmas-camp-2012",
      "title": "Christmas Camp 2012",
      "albumUrl": "https://photos.google.com/album/AF1QipOkALtnDrGCgMTp8UmSsM2Yzvtz_0fWyKqqTU7u"
    },
    {
      "slug": "christmas-camp-2015",
      "title": "Christmas Camp 2015",
      "albumUrl": "https://photos.google.com/album/AF1QipNVeJQrcE2XF86QKsCPP3-PKBKVnVk4Y2UhCzY3"
    },
    {
      "slug": "christmas-camp-2017",
      "title": "Christmas Camp 2017",
      "albumUrl": "https://photos.google.com/album/AF1QipPOZC16_ixi3juuFVbddnNy_rjGz61gzkXCQKen"
    },
    {
      "slug": "christmas-camp-2023-tolmers",
      "title": "Christmas Camp 2023 - Tolmers",
      "albumUrl": "https://photos.google.com/album/AF1QipOwc-dgXyCOuBOb9wSVLLI5dYhNZYCkqC79fel-"
    },
    {
      "slug": "christmas-camp-at-chellington-2016",
      "title": "Christmas Camp at Chellington 2016",
      "albumUrl": "https://photos.google.com/album/AF1QipOVJMmyhFV1yK6kdK6kNHO830rm6LXi-_r12HVY"
    },
    {
      "slug": "christmas-camp-at-stokes-barn-2014",
      "title": "Christmas Camp at Stokes Barn 2014",
      "albumUrl": "https://photos.google.com/album/AF1QipP1wokIRecAp9J28P7UixpXb_6YTtI3DZS-y2V6"
    },
    {
      "slug": "christmas-camp-chellington-2013",
      "title": "Christmas Camp - Chellington 2013",
      "albumUrl": "https://photos.google.com/album/AF1QipOT225YINBMmvdIyN6Q2t84ZpKa36j-yDSLBRXD"
    },
    {
      "slug": "cub-autumn-camp-2018",
      "title": "Cub Autumn Camp 2018",
      "albumUrl": "https://photos.google.com/album/AF1QipMXKW-GX_r6W23JXONXpyhicqpPqEXu5QbEe33Y"
    },
    {
      "slug": "cub-camp-2016",
      "title": "Cub Camp 2016",
      "albumUrl": "https://photos.google.com/album/AF1QipMj6X9yJdEErSUns6AC4Fg50aYFHGwLChMgVNhH"
    },
    {
      "slug": "cub-camp-downe-2015",
      "title": "Cub Camp Downe 2015",
      "albumUrl": "https://photos.google.com/album/AF1QipNTzjxMYOicG9CzjxYm1MF7sNyYDkNXQaMSijSZ"
    },
    {
      "slug": "cub-camp-downe-2019",
      "title": "Cub Camp Downe 2019",
      "albumUrl": "https://photos.google.com/album/AF1QipNV1CdNKV63zflUqHZy2DH5AD_zbMJh1ZQWypm_"
    },
    {
      "slug": "cub-lt-iwm-day-trip-2019",
      "title": "Cub LT & IWM Day Trip 2019",
      "albumUrl": "https://photos.google.com/album/AF1QipMdqAgE9n0UouDgbAtNp3-hxWsm_G0zWPzvLif4"
    },
    {
      "slug": "cub-spring-camp-2017",
      "title": "Cub Spring Camp 2017",
      "albumUrl": "https://photos.google.com/album/AF1QipPQ7w0H6b6xz7la0DPWHb821waZ4vOpqhkHs4sx"
    },
    {
      "slug": "cubs-100-2016",
      "title": "Cubs 100 2016",
      "albumUrl": "https://photos.google.com/album/AF1QipMe-BWspHexyj-uVL44pKYQANjraeBTd80hJqZY"
    },
    {
      "slug": "cubs-mystery-weekend-2024",
      "title": "Cubs Mystery Weekend 2024",
      "albumUrl": "https://photos.google.com/album/AF1QipMzqh7lEO0EKdwySRt7kd9GeAQ-UQsnjjqI5KRl"
    },
    {
      "slug": "cubs-survival-weekend-2024",
      "title": "Cubs Survival Weekend 2024",
      "albumUrl": "https://photos.google.com/album/AF1QipPXwtt7GHpXfRhkL_s8RIgfLvRGweo_9uRU5ECo"
    },
    {
      "slug": "cwmcynwyn-summer-camp-2015",
      "title": "Cwmcynwyn Summer Camp 2015",
      "albumUrl": "https://photos.google.com/album/AF1QipNayiZ1M6LdIR6kK_zvkza-CDtY19VI1cPbLJYq"
    },
    {
      "slug": "d-of-e-bronze-expeditions-2019",
      "title": "D of E Bronze Expeditions 2019",
      "albumUrl": "https://photos.google.com/album/AF1QipNDSnlCdPxjfVPnRucI40DYJC_EjvwoGTDxt6Eg"
    },
    {
      "slug": "denmark-hill-volunteering-2024",
      "title": "Denmark Hill Volunteering 2024",
      "albumUrl": "https://photos.google.com/album/AF1QipO9fn1jUpuFQK4M0V6SloEUEachkc487TrJTtni"
    },
    {
      "slug": "derbyshire-2013",
      "title": "Derbyshire 2013",
      "albumUrl": "https://photos.google.com/album/AF1QipPKVXLXAUvwWHbi6a5Yj3UO7fAm_rKnLWL6VMY1"
    },
    {
      "slug": "derbyshire-activity-weekend-2024",
      "title": "Derbyshire Activity Weekend 2024",
      "albumUrl": "https://photos.google.com/album/AF1QipNmiaAr9OsFivILTGBzkd2d8aHae2iZI1CzoB7x"
    },
    {
      "slug": "district-young-leader-training",
      "title": "District Young Leader Training",
      "albumUrl": "https://photos.google.com/album/AF1QipNs1X7yQS-lF0ZwMxPPFtZQD0CdDYFSO4pIp6Tw"
    },
    {
      "slug": "dragon-boat-racing-2014",
      "title": "Dragon Boat Racing 2014",
      "albumUrl": "https://photos.google.com/album/AF1QipOYTH_5jYpTDkOFiarnY_bf-ZHEyrtus_5BW4BM"
    },
    {
      "slug": "dragon-boating-2015",
      "title": "Dragon Boating 2015",
      "albumUrl": "https://photos.google.com/album/AF1QipNqDaeZEI79BJB3dPZc6G0zfYf7ysEskxnu2kmZ"
    },
    {
      "slug": "eagle-heights-cub-trip-2019",
      "title": "Eagle Heights Cub Trip 2019",
      "albumUrl": "https://photos.google.com/album/AF1QipPdI6F899JxlufY--1xFoHPugi3_NeggacuqScm"
    },
    {
      "slug": "expedition-challenge-2024",
      "title": "Expedition Challenge 2024",
      "albumUrl": "https://photos.google.com/album/AF1QipPW3wiiQzV5FO0aYMRvOao8JrJ36oQHWpm0WQg0"
    },
    {
      "slug": "expedition-challenge",
      "title": "Expedition Challenge",
      "albumUrl": "https://photos.google.com/album/AF1QipPjt6hI0bfN_zDhpHZUXp1Bl1_VicfiwxlhYs5C"
    },
    {
      "slug": "expedition-weekend-sussex-2011",
      "title": "Expedition Weekend Sussex 2011",
      "albumUrl": "https://photos.google.com/album/AF1QipNECjUxwKXrdPGQeGzUN33gso5cM-jIMoXm-ajO"
    },
    {
      "slug": "explorer-brecon-weekend-dofe-practice-hill-walking-2016",
      "title": "Explorer Brecon weekend (DofE practice Hill Walking) 2016",
      "albumUrl": "https://photos.google.com/album/AF1QipM1a9bPhHE0y3c-Kr3eXKKCGawFlnFuhkIeOw20"
    },
    {
      "slug": "explorer-canal-boating-2017",
      "title": "Explorer Canal Boating 2017",
      "albumUrl": "https://photos.google.com/album/AF1QipML4MkDfAg3LK6A5AJ13wNTsG-oJLDz6kx3cUEs"
    },
    {
      "slug": "explorer-canal-boating-2018",
      "title": "Explorer Canal Boating 2018",
      "albumUrl": "https://photos.google.com/album/AF1QipMUNXFzvngntv613cKM1bozysHaO2kLgR27vUg5"
    },
    {
      "slug": "explorer-canal-boating-northamptonshire-2016",
      "title": "Explorer Canal Boating - Northamptonshire 2016",
      "albumUrl": "https://photos.google.com/album/AF1QipOy74sF_y7hChfjeA0GIBbxiYFV32DC-f8e92BM"
    },
    {
      "slug": "explorer-canal-boating",
      "title": "Explorer Canal Boating",
      "albumUrl": "https://photos.google.com/album/AF1QipMtZiV1uOYtnu337MjEN7XNxdUKx6iwwexkhOi5"
    },
    {
      "slug": "explorer-christmas-camp-2024-dorking",
      "title": "Explorer Christmas Camp 2024 - Dorking",
      "albumUrl": "https://photos.google.com/album/AF1QipMSZYv4KUq6pkDRkA4eOtNGorRezTTqZr_tCsxc"
    },
    {
      "slug": "explorer-christmas-camp-at-darsham-2023",
      "title": "Explorer Christmas Camp at Darsham 2023",
      "albumUrl": "https://photos.google.com/album/AF1QipMkb5JxXjLUs68mUwl0mwtdfcq9-AbqbjhmmbuS"
    },
    {
      "slug": "explorer-coast-to-coast-2017",
      "title": "Explorer Coast to Coast 2017",
      "albumUrl": "https://photos.google.com/album/AF1QipO071_y4P1Wkb2vSBGalQIpnF4KYI5ln4cWqh0F"
    },
    {
      "slug": "explorer-derbyshire-2019",
      "title": "Explorer Derbyshire 2019",
      "albumUrl": "https://photos.google.com/album/AF1QipOJ2zUnI-oRcCx3t3RYYfxVQxtCJEo5lVLDYhOP"
    },
    {
      "slug": "explorer-dofe-bronze-expeditions-2018",
      "title": "Explorer DofE Bronze Expeditions 2018",
      "albumUrl": "https://photos.google.com/album/AF1QipMDY-e4AZV6OdxzIHhb1O1IzBxTfJee6i2ihVhy"
    },
    {
      "slug": "explorer-gower-weekend-2016",
      "title": "Explorer Gower Weekend 2016",
      "albumUrl": "https://photos.google.com/album/AF1QipNDe32vZnwopizareal9TugYzA78K9kuxQH9GYi"
    },
    {
      "slug": "explorer-hike-camp-2024",
      "title": "Explorer Hike Camp 2024",
      "albumUrl": "https://photos.google.com/album/AF1QipObJOzVdt3SEhbcb8OfyWJXRbPiEGBkeIFe5XjK"
    },
    {
      "slug": "explorer-hill-walking-in-knoydart-loch-quoich",
      "title": "Explorer Hill Walking in Knoydart & Loch Quoich",
      "albumUrl": "https://photos.google.com/album/AF1QipMXs1CByEjo64RpBfabl7w68GZvyHUiTT3JNaUB"
    },
    {
      "slug": "explorer-hill-walking-snowdonia-2016",
      "title": "Explorer Hill Walking - Snowdonia 2016",
      "albumUrl": "https://photos.google.com/album/AF1QipNkhKtpgVc48_rKG-zsH_3L1B9gc1QH9ZI856wZ"
    },
    {
      "slug": "explorer-ireland-expedition-2016",
      "title": "Explorer Ireland Expedition 2016",
      "albumUrl": "https://photos.google.com/album/AF1QipMCwxbONQYRZazgZXZi0Zae41ZDo6pxHbR2aaEN"
    },
    {
      "slug": "explorer-meetings-activities-spring-term-2025",
      "title": "Explorer Meetings & Activities Spring Term 2025",
      "albumUrl": "https://photos.google.com/album/AF1QipNBOrJKuFxd5O79VH-Hu6SK0rg6fXB8urrG0nvo"
    },
    {
      "slug": "explorer-mystery-activity-weekend-2023",
      "title": "Explorer Mystery Activity Weekend 2023",
      "albumUrl": "https://photos.google.com/album/AF1QipOP0fq5JYbRyx3dM44hrI7bqsxUU7kPaaxEW3Zu"
    },
    {
      "slug": "explorer-overnight-camp-at-pinewood-2015",
      "title": "Explorer Overnight camp at Pinewood 2015",
      "albumUrl": "https://photos.google.com/album/AF1QipN8jHFHm2687g69tKLk8hYjVJUA3gt1KQRqyS5S"
    },
    {
      "slug": "explorer-peak-district-feb-2017",
      "title": "Explorer Peak District Feb 2017",
      "albumUrl": "https://photos.google.com/album/AF1QipMQjCy-rWyUdwsDj1lKBoxUB90Y6petYmqtG3xn"
    },
    {
      "slug": "explorer-romania-expedition-2019",
      "title": "Explorer Romania Expedition 2019",
      "albumUrl": "https://photos.google.com/album/AF1QipPeZkiau6zNdmBDoNnC7HUr5EbLTD9kAYzvn9GG"
    },
    {
      "slug": "explorer-s-bruges-2011",
      "title": "Explorer",
      "albumUrl": "https://photos.google.com/album/AF1QipM3KqE77N3PPm5rgDzFlzuj6P_8-umA43AjkbWy"
    },
    {
      "slug": "explorer-scotland-hill-walking-2018",
      "title": "Explorer Scotland Hill Walking 2018",
      "albumUrl": "https://photos.google.com/album/AF1QipNRR4j5iZSd4xp0BI_1NYrY78LxmMzbwkmEzTMy"
    },
    {
      "slug": "explorer-snowdonia-hill-walking-2014",
      "title": "Explorer Snowdonia Hill Walking 2014",
      "albumUrl": "https://photos.google.com/album/AF1QipNrbsBDgxeK4L9hK4Gewxsm7gNw5SC5biX34Fnv"
    },
    {
      "slug": "explorer-summer-camp-2024-the-sheet",
      "title": "Explorer Summer Camp 2024 - The Sheet",
      "albumUrl": "https://photos.google.com/album/AF1QipO8FAY1g9wJCH7LV8dDFqqrI7akQUlW8dQCXdrN"
    },
    {
      "slug": "explorer-tanzania-expedition-summer-2014",
      "title": "Explorer Tanzania Expedition, Summer 2014",
      "albumUrl": "https://photos.google.com/album/AF1QipN4yHOTtb82vzAYRVnjd0hrv0pXw3BexxgzeALW"
    },
    {
      "slug": "explorer-trip-to-hungary-2014",
      "title": "Explorer trip to Hungary 2014",
      "albumUrl": "https://photos.google.com/album/AF1QipMbYEo5Wu_1gcXg5CzOr8jjOB0OFohwxhKz5o7n"
    },
    {
      "slug": "explorer-trip-to-krakow-poland-2020",
      "title": "Explorer trip to Krakow Poland 2020",
      "albumUrl": "https://photos.google.com/album/AF1QipM-43Jd3YpPkphNNDGV9AtGjucU6pye8efPY8lF"
    },
    {
      "slug": "explorer-water-activities-troops-older-scouts-2016",
      "title": "Explorer Water Activities & Troops Older Scouts 2016",
      "albumUrl": "https://photos.google.com/album/AF1QipPqOAPoHQyVDLNNdWDOgdxEB0p7e8rJww9HEcGG"
    },
    {
      "slug": "explorer-weekend-to-llam-derbyshire-2014",
      "title": "Explorer Weekend to llam, Derbyshire 2014",
      "albumUrl": "https://photos.google.com/album/AF1QipOZluYQkkZgdJjqJOAiLHjlo3uUeUwfNCNdbSr0"
    },
    {
      "slug": "explorer-xmas-camp-chirk-2018",
      "title": "Explorer Xmas Camp - Chirk 2018",
      "albumUrl": "https://photos.google.com/album/AF1QipO491kLCxcIlnfv3S2uJkFBEcjzm0eE5z1a4UBy"
    },
    {
      "slug": "explorer-yorkshire-dales-weekend-2015",
      "title": "Explorer Yorkshire Dales Weekend 2015",
      "albumUrl": "https://photos.google.com/album/AF1QipOyr18Ik8imt3ZeEaLmHq5ZuCqMxz71FT2dOZMe"
    },
    {
      "slug": "explorers-7-9-march-2025-mystery-weekend",
      "title": "Explorers - 7 - 9 March 2025 Mystery Weekend",
      "albumUrl": "https://photos.google.com/album/AF1QipMb4zAyd8UsjTYt9GUHGVqSYbM5naAT4I0uJECQ"
    },
    {
      "slug": "explorers-activity-evenings-2024",
      "title": "Explorers Activity Evenings 2024",
      "albumUrl": "https://photos.google.com/album/AF1QipNfdSD4qHm2mdopGN2i-FuHu7mgXofFKz9uoBsW"
    },
    {
      "slug": "explorers-autumn-term-2024",
      "title": "Explorers Autumn Term 2024",
      "albumUrl": "https://photos.google.com/album/AF1QipMDQ_NIauolUqH_5CN29CEyQdAjzpw7tmdsaFYx"
    },
    {
      "slug": "explorers-coast-to-coast-2013",
      "title": "Explorers Coast to coast 2013",
      "albumUrl": "https://photos.google.com/album/AF1QipNaz91GdzHgsQiY62n5aT2ZZCa9jfE_BBouwzyJ"
    },
    {
      "slug": "explorers-ennerdale-base-camp-2013",
      "title": "Explorers Ennerdale Base Camp 2013",
      "albumUrl": "https://photos.google.com/album/AF1QipO-NCMbFuNnjZeD9DCTcdV8DU9bk5hJH4K081ta"
    },
    {
      "slug": "explorers-ireland-expedition-2023",
      "title": "Explorers Ireland Expedition 2023",
      "albumUrl": "https://photos.google.com/album/AF1QipOgd6gEEPlAuq49ySF7BiWsFi5MRq-e8kq1IBsR"
    },
    {
      "slug": "explorers-meetings-2013",
      "title": "Explorers Meetings 2013",
      "albumUrl": "https://photos.google.com/album/AF1QipOK30NoQ18N-p5nFSwmKUq4aI2ypaJFT3HY4IJM"
    },
    {
      "slug": "explorers-poland-2024",
      "title": "Explorers Poland 2024",
      "albumUrl": "https://photos.google.com/album/AF1QipMX9mrRtOe5WBKHpTAVPNVabWygwPOHJ5q1lHP0"
    },
    {
      "slug": "explorers-snowdonia-hill-walking-2013",
      "title": "Explorers Snowdonia Hill Walking 2013",
      "albumUrl": "https://photos.google.com/album/AF1QipPcrIxHvk8hndts8_0l_AUp3GEClivBaSxtGxRb"
    },
    {
      "slug": "explorers-snowdonia-scrambling-2012",
      "title": "Explorers Snowdonia Scrambling 2012",
      "albumUrl": "https://photos.google.com/album/AF1QipMI2TEBK4E6swE2CL1q_KdQ4ZILw3OgjaNS0wjG"
    },
    {
      "slug": "explorers-south-america-expedition-2018",
      "title": "Explorers South America Expedition 2018",
      "albumUrl": "https://photos.google.com/album/AF1QipO1gs_paqSNjp_Q_F9O7XQBElSkkD9OdkqqkgGl"
    },
    {
      "slug": "explorers-summer-camp-2025",
      "title": "Explorers Summer Camp 2025",
      "albumUrl": "https://photos.google.com/album/AF1QipOue7w_QchFywSK8UI-mO84vlxheslUugx47rkm"
    },
    {
      "slug": "explorers-summer-term-2025",
      "title": "Explorers Summer Term 2025",
      "albumUrl": "https://photos.google.com/album/AF1QipNs8sq3s7_N6GhERm9hzjTPXtS7wzrM07o1bNU4"
    },
    {
      "slug": "explorers-summer-trip-2012",
      "title": "Explorers Summer Trip 2012",
      "albumUrl": "https://photos.google.com/album/AF1QipNnF13KDTf-JPUzz2Hg87WxmZyPejzgSQpbGmtP"
    },
    {
      "slug": "explorers-trek-cart-racing-2011",
      "title": "Explorers Trek Cart Racing 2011",
      "albumUrl": "https://photos.google.com/album/AF1QipN8KlnUhoM-kh0G2pjDEbDh2mkzJ0SD5oO154Wk"
    },
    {
      "slug": "explorers-yorkshire-dales-2012",
      "title": "Explorers Yorkshire Dales 2012",
      "albumUrl": "https://photos.google.com/album/AF1QipNRxCJ1l9VwX3EPXteyvMSVKZ-Pha9sjUuO9wNW"
    },
    {
      "slug": "founders-day-2011",
      "title": "Founders Day 2011",
      "albumUrl": "https://photos.google.com/album/AF1QipMRmYjP4jk0p-hNozSWRE-alIzzLWvmv8mOL1Iu"
    },
    {
      "slug": "frylands-wood-weekend-2011",
      "title": "Frylands Wood Weekend 2011",
      "albumUrl": "https://photos.google.com/album/AF1QipNDM6EPmv-JURonSVdoQbXuOTUwv_XR8_07_hVi"
    },
    {
      "slug": "godstone-mines-2024",
      "title": "Godstone Mines 2024",
      "albumUrl": "https://photos.google.com/album/AF1QipNrGdWDReRArX_7I3FvHosvNEz8tOpfLowK-5rP"
    },
    {
      "slug": "hms-belfast-2023",
      "title": "HMS Belfast 2023",
      "albumUrl": "https://photos.google.com/album/AF1QipMxy0-NZA7QBcUuhwhKz1BE4IA1mdZZYrmfGve5"
    },
    {
      "slug": "investiture-evening-2011",
      "title": "Investiture Evening 2011",
      "albumUrl": "https://photos.google.com/album/AF1QipO2IXjvOJnLAq1sUS0Buk5rAsp0QWY0ObzuUeXB"
    },
    {
      "slug": "joint-troops-summer-camp-at-great-ayton-2017",
      "title": "Joint Troops Summer Camp at Great Ayton 2017",
      "albumUrl": "https://photos.google.com/album/AF1QipNgWtvYQRx19gF2EC0uOvU_KX24u1BQAVdoP88k"
    },
    {
      "slug": "joint-troops-summer-camp-at-tebay-2016",
      "title": "Joint Troops Summer Camp at Tebay 2016",
      "albumUrl": "https://photos.google.com/album/AF1QipORFRzU70B3ZxjF4AZbGchjlP5G_ShntYTfqODm"
    },
    {
      "slug": "lake-district-hill-walking-2014",
      "title": "Lake District Hill Walking 2014",
      "albumUrl": "https://photos.google.com/album/AF1QipNFdLfzkxUqmxANj-RT7EEGxA_tL3eqP2wl5BKJ"
    },
    {
      "slug": "lake-district-hill-walking-2015",
      "title": "Lake District Hill Walking 2015",
      "albumUrl": "https://photos.google.com/album/AF1QipOi_R95_JsqE7YdbUrtVlUrJ3qcF0PTT7Hl3rXs"
    },
    {
      "slug": "lake-district-hill-walking-august-2012",
      "title": "Lake District Hill Walking August 2012",
      "albumUrl": "https://photos.google.com/album/AF1QipM0dIyBCdCmrOI_fRfKUBPIXUi5xIwOwHf-tF09"
    },
    {
      "slug": "lake-district-hill-walking-d-of-e-practice-2013",
      "title": "Lake District Hill Walking & D of E Practice 2013",
      "albumUrl": "https://photos.google.com/album/AF1QipMUEIqIvDxCQ3Zk5NwwHRigzhiKnqWInK5KQAva"
    },
    {
      "slug": "lake-district-hill-walking-expedition-training",
      "title": "Lake District Hill Walking & Expedition Training",
      "albumUrl": "https://photos.google.com/album/AF1QipPJ-TXc_lgSC_daokXNsGO5cOpQ8pfPaTjPn8P8"
    },
    {
      "slug": "new-patrol-tables-taking-shape",
      "title": "New Patrol Tables taking shape",
      "albumUrl": "https://photos.google.com/album/AF1QipNaeaLz7Mt0pL4qaZYOA36KipkS1EFgzRKPmX-H"
    },
    {
      "slug": "new-scout-hq-2012",
      "title": "New Scout HQ 2012",
      "albumUrl": "https://photos.google.com/album/AF1QipModY49OtKCk1r4FJ5r9U4gdtpWoCHC7IBDbQJg"
    },
    {
      "slug": "norfolk-activity-weekend-2023",
      "title": "Norfolk Activity Weekend 2023",
      "albumUrl": "https://photos.google.com/album/AF1QipPrFiHWMsRtaGs1WFFVcagJCW434MQk3YEH3Ci6"
    },
    {
      "slug": "norfolk-water-activities-2012",
      "title": "Norfolk Water Activities 2012",
      "albumUrl": "https://photos.google.com/album/AF1QipP9FyBktR-aBFOrJQVVXfnYqV45BenTBtOPMXe5"
    },
    {
      "slug": "norfolk-water-activities-2017",
      "title": "Norfolk Water Activities 2017",
      "albumUrl": "https://photos.google.com/album/AF1QipN9OX5HOjKH2tF6rHq7WeeDIkKvJgw-j-V1eGMM"
    },
    {
      "slug": "norfolk-water-activities-2024",
      "title": "Norfolk Water Activities 2024",
      "albumUrl": "https://photos.google.com/album/AF1QipOcyJ--SqRah-_RywFI9JO1RFE7eBtMqAx4p0rm"
    },
    {
      "slug": "norfolk-water-activities-d-of-e-bronze-expeditions-2013",
      "title": "Norfolk - Water Activities & D oF E Bronze Expeditions 2013",
      "albumUrl": "https://photos.google.com/album/AF1QipMysLRTIIBlSOibFJbL4hdaFqGJ_g8vmIaklmdw"
    },
    {
      "slug": "norfolk-water-activities-explorers-scouts-2019",
      "title": "Norfolk Water Activities - Explorers & Scouts 2019",
      "albumUrl": "https://photos.google.com/album/AF1QipO2dwmD3_yT3J1BpxgrOi_XuR1nGIyjYFjMV1PD"
    },
    {
      "slug": "norfolk-water-activity-weekend-2014",
      "title": "Norfolk Water Activity Weekend 2014",
      "albumUrl": "https://photos.google.com/album/AF1QipNdqwJ6S4EqXPe7IV34WZkXc3OoXPCfI4oBv-CW"
    },
    {
      "slug": "norfolk-water-weekend-2015",
      "title": "Norfolk Water Weekend 2015",
      "albumUrl": "https://photos.google.com/album/AF1QipOR2RNzJQjaXZHG3G1QASol91f1t-m2CenqA0U0"
    },
    {
      "slug": "older-scout-derbyshire-2012",
      "title": "Older Scout Derbyshire 2012",
      "albumUrl": "https://photos.google.com/album/AF1QipPoIlj1nAaRhzOCOdK0goAv3OJMHSji2_cIFgAi"
    },
    {
      "slug": "older-scouts-training-weekend-isle-of-wight-2018",
      "title": "Older Scouts Training weekend - Isle of Wight 2018",
      "albumUrl": "https://photos.google.com/album/AF1QipPDP3ZHBO7T4BC-unAR92wjznnbgZ243SrW7Smf"
    },
    {
      "slug": "older-scouts-weekend-romney-marsh-2017",
      "title": "Older Scouts Weekend - Romney Marsh 2017",
      "albumUrl": "https://photos.google.com/album/AF1QipNJqpleYDJuwzO3PQQfB7Z4qKmqdFf2Xakg9XF3"
    },
    {
      "slug": "parents-evening-2025-slideshow",
      "title": "Parents evening 2025 Slideshow",
      "albumUrl": "https://photos.google.com/album/AF1QipOxaptf14WpVW_Q_V_PQsal2er24kP72zR27iiX"
    },
    {
      "slug": "pl-s-weekend-canal-boating-on-the-grand-union-2014",
      "title": "Pl",
      "albumUrl": "https://photos.google.com/album/AF1QipPqRw1gmREexMCtLNS2boJ8PphhDMDYYgW_8khj"
    },
    {
      "slug": "pls-derbyshire-2011",
      "title": "PLs Derbyshire 2011",
      "albumUrl": "https://photos.google.com/album/AF1QipPJXte6ILy58TmtTxEOjYNgZlmy6ivKE9FhEluG"
    },
    {
      "slug": "pls-planning-weekend-2011",
      "title": "PLs planning weekend 2011",
      "albumUrl": "https://photos.google.com/album/AF1QipOiMqNVx5g66VZib7Lu75Yk6iWcqWAtniSWb0gR"
    },
    {
      "slug": "pls-training-weekend-isle-of-wight-2013",
      "title": "PLs training weekend - Isle of Wight 2013",
      "albumUrl": "https://photos.google.com/album/AF1QipNCDClNub1YWiXJqxVqWu2boLmrwML6MhSmIq2D"
    },
    {
      "slug": "pls-weekend-2023",
      "title": "PLs Weekend 2023",
      "albumUrl": "https://photos.google.com/album/AF1QipPNfWEWVkzEtsLhND0qOJBEUKiwiiDtaszkfb6Q"
    },
    {
      "slug": "pls-weekend-dungeness-2024",
      "title": "PLs weekend Dungeness 2024",
      "albumUrl": "https://photos.google.com/album/AF1QipMmiRrasdGp2rAf5ukEqkwmz0We56TAWPtcQVx6"
    },
    {
      "slug": "pls-weekend-dymchurch-2019",
      "title": "PLs Weekend - Dymchurch 2019",
      "albumUrl": "https://photos.google.com/album/AF1QipN3yHAkHE05OuKsHUSLsWqo9ZSAq70f03rD48fP"
    },
    {
      "slug": "pls-weekend-romney-marsh-2012",
      "title": "PLs Weekend - Romney Marsh 2012",
      "albumUrl": "https://photos.google.com/album/AF1QipNXwgghHG24vA6zEIFqgKHq91di70BNCXUyU5h-"
    },
    {
      "slug": "pls-weekend-romney-marsh-2015",
      "title": "PLs Weekend - Romney Marsh 2015",
      "albumUrl": "https://photos.google.com/album/AF1QipMjmfpcUBeRD2QgMBDclnJm1N-95fqZQyexglSB"
    },
    {
      "slug": "remembrance-day-2011",
      "title": "Remembrance Day 2011",
      "albumUrl": "https://photos.google.com/album/AF1QipP8GyLKxZmmBLYJHhToLM1BcYq3MD9EPNIxpj9_"
    },
    {
      "slug": "round-snowdon-charity-bike-ride-2014",
      "title": "Round Snowdon Charity Bike Ride 2014",
      "albumUrl": "https://photos.google.com/album/AF1QipM14jnqY_-fDy1IQk80lhg48i_IAua8qHEWe6ze"
    },
    {
      "slug": "scout-christmas-camp-broadstone-2019",
      "title": "Scout Christmas Camp Broadstone 2019",
      "albumUrl": "https://photos.google.com/album/AF1QipP0z0MsQVvLa_lGjzfMq5KrOusu9_1akr1Ay-hB"
    },
    {
      "slug": "scouts-summer-camp-2024-cwmcynwyn",
      "title": "Scouts Summer Camp 2024 - Cwmcynwyn",
      "albumUrl": "https://photos.google.com/album/AF1QipPXcjn7HMAfCmzB61UpKi8nPQzEdvmf5_dU7Du1"
    },
    {
      "slug": "scub-camp-2024",
      "title": "SCUB Camp 2024",
      "albumUrl": "https://photos.google.com/album/AF1QipOgsLMS2rHfBSq-hVB2CmQphJ97G5-ivCku7cF8"
    },
    {
      "slug": "snowdon-charity-bike-ride-2012",
      "title": "Snowdon Charity Bike Ride 2012",
      "albumUrl": "https://photos.google.com/album/AF1QipN9Jc86_F0mNUH2Yh8BFaoRWaYhaB5CNMwsI6CW"
    },
    {
      "slug": "snowdon-charity-bike-ride-2013",
      "title": "Snowdon Charity Bike Ride 2013",
      "albumUrl": "https://photos.google.com/album/AF1QipMqPQOnzVpXpfK1m5dcPeKlHznhzqbiT0xUdn54"
    },
    {
      "slug": "snowdonia-2011",
      "title": "Snowdonia 2011",
      "albumUrl": "https://photos.google.com/album/AF1QipMJba-vk4VkoTcgdApSV-LF02n_opjeAeYkiimn"
    },
    {
      "slug": "snowdonia-2012",
      "title": "Snowdonia 2012",
      "albumUrl": "https://photos.google.com/album/AF1QipOpL2O2IheEvCu5VV96Srt8b0lkKRp3uD0wx1nz"
    },
    {
      "slug": "snowdonia-2013",
      "title": "Snowdonia 2013",
      "albumUrl": "https://photos.google.com/album/AF1QipPlJfUiIqBlIpHBAl6iQpyf7O8RGPp4KFAG996g"
    },
    {
      "slug": "snowdonia-2016",
      "title": "Snowdonia 2016",
      "albumUrl": "https://photos.google.com/album/AF1QipNYvtIzZ_-OhcHS2h3cX4wXChVyrHnnYqbVFAAc"
    },
    {
      "slug": "snowdonia-2017",
      "title": "Snowdonia 2017",
      "albumUrl": "https://photos.google.com/album/AF1QipNxanyE0p4_0D8JnAuEywqIUvnCovTfGflUWwim"
    },
    {
      "slug": "snowdonia-2018",
      "title": "Snowdonia 2018",
      "albumUrl": "https://photos.google.com/album/AF1QipMrMgRTNDvAB_irtPWDBQvBHiTLwEQAPRm4LLP2"
    },
    {
      "slug": "snowdonia-expedition-2014",
      "title": "Snowdonia Expedition 2014",
      "albumUrl": "https://photos.google.com/album/AF1QipPU0XVKGMzmofDmkvPprjEUbLTJxeiX6ZhEtJF3"
    },
    {
      "slug": "snowdonia-expedition-2015",
      "title": "Snowdonia Expedition 2015",
      "albumUrl": "https://photos.google.com/album/AF1QipNSlX1NUvulYnKvhoCaQzkMGwmJ-366MC8jWNhq"
    },
    {
      "slug": "snowdonia-expedition-2024",
      "title": "Snowdonia Expedition 2024",
      "albumUrl": "https://photos.google.com/album/AF1QipMSfzVNUYGNMAEEQR5TgvTNS-EGIHps2UxWYfpZ"
    },
    {
      "slug": "somerset-caving-weekend-2019",
      "title": "Somerset Caving Weekend 2019",
      "albumUrl": "https://photos.google.com/album/AF1QipM12ozKnbAUyFl2j63NPl8_wp85ybzWlTu1gPKn"
    },
    {
      "slug": "spring-cub-camp-2018",
      "title": "Spring Cub camp 2018",
      "albumUrl": "https://photos.google.com/album/AF1QipNEr9TpYLjou8VJRibrCqtFokf0TuP52VmgWtSS"
    },
    {
      "slug": "summer-camp-bryn-gwian-2014",
      "title": "Summer Camp Bryn Gwian 2014",
      "albumUrl": "https://photos.google.com/album/AF1QipOMyIMsJTzT024wKHCmGJRKwygVRkjBAv73rFx3"
    },
    {
      "slug": "summer-camp-great-ayton-2022",
      "title": "Summer Camp - Great Ayton 2022",
      "albumUrl": "https://photos.google.com/album/AF1QipOFHHL3oPAFS_27CHFhzldX2Ya57f8xFWUoayt4"
    },
    {
      "slug": "summer-camp-tebay-2011",
      "title": "Summer Camp Tebay 2011",
      "albumUrl": "https://photos.google.com/album/AF1QipMZr5RN_-lZomeOtrhn6ldLYcjJ_7-eDZ_76e-r"
    },
    {
      "slug": "summer-camp-the-sheet-2013",
      "title": "Summer Camp The Sheet 2013",
      "albumUrl": "https://photos.google.com/album/AF1QipOT2A2xIB5IOOH6C9X9NZ5bEOdB55EDIwqiekBq"
    },
    {
      "slug": "summer-camp-tonfanau-2023",
      "title": "Summer Camp Tonfanau 2023",
      "albumUrl": "https://photos.google.com/album/AF1QipOynBygjc5pysgwLgZnZ61KUhxZgLmhwLnpTZKe"
    },
    {
      "slug": "survival-skills-2012",
      "title": "Survival Skills 2012",
      "albumUrl": "https://photos.google.com/album/AF1QipP2LeK34jtIKyXV4_d9xHVKPWufg6dA4-jeoowj"
    },
    {
      "slug": "tanzania-3-months-later-2014",
      "title": "Tanzania 3 months later 2014",
      "albumUrl": "https://photos.google.com/album/AF1QipPzg0b9pIeQKjNE1vL5FqRMOcs-UZZpRbMZ45Ld"
    },
    {
      "slug": "tanzania-expedition-selection-weekend-2013",
      "title": "Tanzania Expedition selection weekend 2013",
      "albumUrl": "https://photos.google.com/album/AF1QipOCU7sHvlQ9dqcDr1nVOzjWzzu0KPNza1ZCkzBH"
    },
    {
      "slug": "torchlight-challenge-2024-waylands",
      "title": "Torchlight Challenge 2024 - Waylands",
      "albumUrl": "https://photos.google.com/album/AF1QipPkvr2L3QmjinRMiLqOfdLoRtSTn0tg39HNvu_t"
    },
    {
      "slug": "torchlight-challenge-waylands-2023",
      "title": "Torchlight Challenge, Waylands 2023",
      "albumUrl": "https://photos.google.com/album/AF1QipM3EzZ8KJRhYbqZzJ2lDNnOjeonfFmGOEcLPWBI"
    },
    {
      "slug": "troop-i-activity-weekend-downe-2013",
      "title": "Troop I Activity Weekend - Downe 2013",
      "albumUrl": "https://photos.google.com/album/AF1QipOBq6YWLZ3JOGlYU6rUv0GyTjq-BgalSuIJ0EiO"
    },
    {
      "slug": "troop-i-belchamps-activity-2012",
      "title": "Troop I - Belchamps Activity 2012",
      "albumUrl": "https://photos.google.com/album/AF1QipOrQNHW8yO3Fejz7fyq7CHZfPVMqEG62TQ8mPfy"
    },
    {
      "slug": "troop-i-paccar-activity-weekend-2014",
      "title": "Troop I Paccar Activity Weekend 2014",
      "albumUrl": "https://photos.google.com/album/AF1QipNgxm0E4FMKIVrZvMmwdWdgrTEAUi48CLsobpnL"
    },
    {
      "slug": "troop-i-walton-firs-2015",
      "title": "Troop I - Walton Firs 2015",
      "albumUrl": "https://photos.google.com/album/AF1QipMa0rjIZ5PFUwkfdHp-Z4GKZ5ld2LVGFB-BWzBK"
    },
    {
      "slug": "troop-ii-activity-weekend-to-parkwood-2014",
      "title": "Troop II Activity Weekend to Parkwood 2014",
      "albumUrl": "https://photos.google.com/album/AF1QipM4mpi_7GAdkL-iIMmEMOQ9P7iFn9L136scjDOH"
    },
    {
      "slug": "troop-ii-brecon-activity-weekend-2017",
      "title": "Troop II Brecon Activity Weekend 2017",
      "albumUrl": "https://photos.google.com/album/AF1QipODEk3nd9GeCNnqShKFxutZiWeJwrBttDGK073R"
    },
    {
      "slug": "troop-ii-bushy-wood-2015",
      "title": "Troop II Bushy Wood 2015",
      "albumUrl": "https://photos.google.com/album/AF1QipMwQ_AZwG-eo5E228v3RVXiGclF7ZgP0aFIh_iz"
    },
    {
      "slug": "troop-ii-bushy-wood-activity-weekend-2012",
      "title": "Troop II - Bushy Wood Activity Weekend 2012",
      "albumUrl": "https://photos.google.com/album/AF1QipPadDlfrpdMB7eCoYBPkk4DIXX5g9M-JdpuxLsS"
    },
    {
      "slug": "troop-ii-camping-broadstone-warren-2019",
      "title": "Troop II Camping - Broadstone Warren 2019",
      "albumUrl": "https://photos.google.com/album/AF1QipNhyc-mh3CaQvkTdYtJekM0CBBcDsLUNUjPgnCP"
    },
    {
      "slug": "troop-ii-camping-weekend-2017",
      "title": "Troop II Camping Weekend 2017",
      "albumUrl": "https://photos.google.com/album/AF1QipN__8jQjyrtRl6Qmb99BKYTijw8twd3TRkcWko2"
    },
    {
      "slug": "troop-ii-camping-weekend-2018",
      "title": "Troop II Camping weekend 2018",
      "albumUrl": "https://photos.google.com/album/AF1QipNw0U_i2hLItLaIHHoNrB9_Kx4556xCRqW6ZexP"
    },
    {
      "slug": "troops-summer-camp-tonfanau-2018",
      "title": "Troops Summer Camp - Tonfanau 2018",
      "albumUrl": "https://photos.google.com/album/AF1QipMo-XEye_ksbr5taJH_MK3nQOBqxAouSJxa_B0x"
    },
    {
      "slug": "waylands-weekend-october-2011",
      "title": "Waylands Weekend October 2011",
      "albumUrl": "https://photos.google.com/album/AF1QipNslf2hmOZlsReOpz6MIpUYayZhTJpa1sGT8sEB"
    },
    {
      "slug": "waylands-working-weekend-mar-2019",
      "title": "Waylands working weekend Mar 2019",
      "albumUrl": "https://photos.google.com/album/AF1QipMs2li00WaEMz_Lnu4pCuf78xK3dl8g2t-uvzdt"
    },
    {
      "slug": "winter-camp-2014",
      "title": "Winter Camp 2014",
      "albumUrl": "https://photos.google.com/album/AF1QipPRbE6EOoYSr49pC53W_Pyh7YgquFT0pdjtGmI1"
    },
    {
      "slug": "winter-camp-2019-paccar",
      "title": "Winter Camp 2019 - Paccar",
      "albumUrl": "https://photos.google.com/album/AF1QipNBCpAGKXwZQhugfs0bJvnPOSw8u_cVoIl4_G7Z"
    },
    {
      "slug": "winter-camp-at-paccar-2013",
      "title": "Winter Camp at Paccar 2013",
      "albumUrl": "https://photos.google.com/album/AF1QipMn9ayhARDjddET7ez7utUkCfAlhZNH-03bAL5X"
    },
    {
      "slug": "winter-camp-youlbury-2015",
      "title": "Winter Camp - Youlbury 2015",
      "albumUrl": "https://photos.google.com/album/AF1QipP_32U9omob5vOYmAUY9aUfNix5m3tyvE-YhH7O"
    },
    {
      "slug": "winter-camp-youlbury-2018",
      "title": "Winter Camp - Youlbury 2018",
      "albumUrl": "https://photos.google.com/album/AF1QipNaYt1vdamjmRV3dD1ckAiR63AzS63YPJYHRqrp"
    },
    {
      "slug": "woolhanger-joint-troops-summer-camp-2019",
      "title": "Woolhanger Joint Troops Summer Camp 2019",
      "albumUrl": "https://photos.google.com/album/AF1QipMyKfS_7wkawh1LhtAPjW8d_YG332JptSEl3PC5"
    },
    {
      "slug": "woolhanger-summer-camp-2012",
      "title": "Woolhanger Summer Camp 2012",
      "albumUrl": "https://photos.google.com/album/AF1QipNiGyfrIX-0XCFRifUHdaXG0GHLYXdcefXSku3c"
    },
    {
      "slug": "year-8-apl-training-derbyshire-2016",
      "title": "Year 8 APL Training, Derbyshire 2016",
      "albumUrl": "https://photos.google.com/album/AF1QipNYLgLoB4A8cAR5QsLTUEDIe3AD9XObn86ADx5q"
    },
    {
      "slug": "year-8-derbyshire-2011",
      "title": "Year 8 Derbyshire 2011",
      "albumUrl": "https://photos.google.com/album/AF1QipMFlhOY4xQj-LBNOIBrPOQ6LyQsph7nN0seIBD6"
    },
    {
      "slug": "year-8-derbyshire-training-weekend-2017",
      "title": "Year 8 Derbyshire Training Weekend 2017",
      "albumUrl": "https://photos.google.com/album/AF1QipMwpXnfm6EkEz6HFzKdg-_YaBHOcuU14qVQqhxU"
    },
    {
      "slug": "year-8-training-derbyshire-2012",
      "title": "Year 8 Training Derbyshire 2012",
      "albumUrl": "https://photos.google.com/album/AF1QipOn5j6VvhQeuQCpUqaRf913mAK2rMp9NllEZsku"
    },
    {
      "slug": "year-8-training-derbyshire-2018",
      "title": "Year 8 Training - Derbyshire 2018",
      "albumUrl": "https://photos.google.com/album/AF1QipMUnduaKR0P5K0xwLvUCokn5euGpt-y7bsjemW5"
    },
    {
      "slug": "year-8-training-weekend-2019",
      "title": "Year 8 Training Weekend 2019",
      "albumUrl": "https://photos.google.com/album/AF1QipNB0Xy-k7ozcdUGifpXNEOWaO1-nXWWKimDyQ7D"
    },
    {
      "slug": "year-8-training-weekend-2024",
      "title": "Year 8 Training Weekend 2024",
      "albumUrl": "https://photos.google.com/album/AF1QipNWit_eBTQIJUtcwq9bvSFg7V4QSisow5mgD_oF"
    },
    {
      "slug": "year-8-training-weekend-derbyshire-2014",
      "title": "Year 8 Training Weekend - Derbyshire 2014",
      "albumUrl": "https://photos.google.com/album/AF1QipOuYBAbJr3bjtJG29GsC66IyHexNb2sPC4jnRHh"
    },
    {
      "slug": "youlbury-activity-weekend-2012",
      "title": "Youlbury Activity Weekend 2012",
      "albumUrl": "https://photos.google.com/album/AF1QipPwHfny30v2GLhe0XmLApgeGMniRT-FGUnS0UE-"
    }
  ]; // <-- replace [] with contents of private-albums.json

  // ─────────────────────────────────────────────────────────────────────────
  if (!ALBUMS.length) { console.error('❌ Paste the album list first!'); return; }

  // Get session tokens from the page (avoids needing to hardcode them)
  const wiz = window.WIZ_global_data || {};
  const at  = wiz.SNlM0e || '';
  const sid = wiz.FdrFJe || '';
  const bl  = wiz.cfb2h  || '';
  if (!at) { console.error('❌ Could not find XSRF token. Make sure you are on photos.google.com'); return; }
  console.log(`Session tokens: at=${at.slice(0,12)}… sid=${sid} bl=${bl}`);

  // Resume or start fresh
  const KEY = 'gp_share_v5';
  let job = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (!job) {
    const albums = ALBUMS.map(a => ({ slug: a.slug || '', title: a.title || '', albumUrl: a.albumUrl || a.href || '' }))
                         .filter(a => a.albumUrl.includes('/album/'));
    console.log(`Starting: ${albums.length} private albums`);
    job = { albums, done: [], failed: [], i: 0 };
  } else {
    console.log(`Resuming at ${job.i + 1}/${job.albums.length} (done: ${job.done.length} failed: ${job.failed.length})`);
  }
  const save = () => localStorage.setItem(KEY, JSON.stringify(job));

  // Check if an album already has a share link (by fetching its page HTML)
  async function getShareUrl(albumUrl) {
    const r = await fetch(albumUrl, { credentials: 'include' });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const html = await r.text();
    const tok = html.match(/"shareToken":"(AF[\w-]+)"/);
    const key = html.match(/"shareKey":"([\w-]+)"/);
    if (!tok) return null;
    return key ? `https://photos.google.com/share/${tok[1]}?key=${key[1]}`
               : `https://photos.google.com/share/${tok[1]}`;
  }

  // Create a share link via the internal SFKp8c RPC (observed from network traffic)
  async function createShareLink(albumUrl) {
    const albumId = albumUrl.match(/\/album\/([\w-]+)/)?.[1];
    if (!albumId) throw new Error('Cannot parse album ID from: ' + albumUrl);

    const payload = `[null,null,[null,1,null,null,1,null,[[[1,1],1],[[1,2],1],[[2,1],1],[[2,2],1],[[3,1],1]],null,null,null,null,null,null,[1,2]],[1,[["${albumId}"],[1,2,3]],null,null,null,null,[1]],null,null,null,null,[1,2,3,5,6]]`;

    const params = new URLSearchParams({
      rpcids: 'SFKp8c',
      'source-path': `/album/${albumId}`,
      'f.sid': sid, bl, hl: 'en-GB',
      'soc-app': '165', 'soc-platform': '1', 'soc-device': '1',
      _reqid: String(Math.floor(Math.random() * 9000000) + 1000000),
      rt: 'c'
    });

    const body = new URLSearchParams({
      'f.req': JSON.stringify([[['SFKp8c', payload, null, 'generic']]]),
      at,
    });

    const r = await fetch(
      `https://photos.google.com/_/PhotosUi/data/batchexecute?${params}`,
      { method: 'POST', credentials: 'include',
        headers: { 'content-type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: body.toString() }
    );
    if (!r.ok) throw new Error('batchexecute HTTP ' + r.status);

    // Give Google a moment to create the link, then fetch it
    await new Promise(r => setTimeout(r, 2000));
    return getShareUrl(albumUrl);
  }

  // Main loop
  for (; job.i < job.albums.length; job.i++) {
    const album = job.albums[job.i];
    console.log(`[${job.i + 1}/${job.albums.length}] ${album.title}`);
    try {
      let shareUrl = await getShareUrl(album.albumUrl);
      if (!shareUrl) {
        console.log('  → creating share link...');
        shareUrl = await createShareLink(album.albumUrl);
      }
      if (shareUrl) {
        console.log('  ✅', shareUrl);
        job.done.push({ slug: album.slug, title: album.title, shareUrl });
      } else {
        console.log('  ⚠️  share URL not found after creation');
        job.failed.push(album);
      }
    } catch(e) {
      console.log('  ❌', e.message);
      job.failed.push(album);
    }
    save();
    await new Promise(r => setTimeout(r, 600));
  }

  localStorage.removeItem(KEY);
  console.log(`\n✅ Done! Shared: ${job.done.length}  Failed: ${job.failed.length}`);
  if (job.failed.length) {
    console.log('Failed:');
    job.failed.forEach(a => console.log(' -', a.title));
  }
  console.log('\n=== COPY BELOW ===');
  console.log(JSON.stringify({ done: job.done, failed: job.failed }, null, 2));
  console.log('=== COPY ABOVE ===');
})();

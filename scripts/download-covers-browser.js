// Google Photos Cover Image Downloader (Full Resolution)
//
// HOW TO USE:
// 1. Open scripts/exports/albums-export-3.json, copy ALL contents
// 2. Replace the [] on the ALBUMS line below with that JSON
// 3. Go to https://photos.google.com (logged in)
// 4. Open DevTools (Cmd+Option+J), paste the whole script, press Enter
// 5. A folder picker opens — navigate to public/images/albums/ and click Select
// 6. Images download automatically (~3-4 min for 198 albums)
//
// Safe to re-run — skips files that already exist unless you choose to overwrite.

(async () => {

  const ALBUMS = [
    {
      "title": "Youlbury Activity Weekend 2012",
      "href": "https://photos.google.com/share/AF1QipOt25_RCG1VQcqstxGV1lOWwUg27o7JJDgHg147yXmlNFjsrMea04rL1NRug_rR1Q?key=OER5NUFDb1dFUDF4RF9ZSnYyU0FDeDVESVF5YXp3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOxkDeyztKByhTEYI7kwRmsezhaG-W9GqPtrrU0aHoR9rAVOAsN7FMO=s24-p-k-rw-no"
    },
    {
      "title": "Year 8 Training Weekend - Derbyshire 2014",
      "href": "https://photos.google.com/share/AF1QipMVKDnkzZB5h6OxEiWoP-GWQ7r5EIbOWtYUNW22RnPUffXkIqR2RtMUOC2aaNr5aw?key=ZERKRnktNFQ1cVJwR1M3R3hrRVVjZ2w1LWRIMFZ3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPPlP9Q_EA2UJJyOjpiSncoW2NY27sJyXrdL5uhI3NTRCVg1STOuFtH=s24-p-k-rw-no"
    },
    {
      "title": "Year 8 Training Weekend 2024",
      "href": "https://photos.google.com/share/AF1QipMSaTzEWaU7D1XozTXnoygXVD9csxl7fNEHpJrWjUppAnn_o0xRaRy1mNb8CtUCgA?key=bnpHSERJRjM4ejF1aU1hWGx4dlNCSXdKcEVuclhR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMrGbbftac2d5_Timm3w85CHQ-guRYL7L1U5-LVY7q4MsU0JPRdjGBT=s24-p-k-rw-no"
    },
    {
      "title": "Year 8 Training Weekend 2019",
      "href": "https://photos.google.com/share/AF1QipM89n6hMhQPWHTNJ1S8MyDzZTELqQw5vcSXZT1aI_E4g3OGSZxX8xYz9TyaRDMbuQ?key=WVhEVDUxTkRVemo3QXNvRFBreHl5X1ctbmNxenRB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczN2aWoeCelDccx3P3TOii9MasB9E8Y0SgGqAF39_XVpg4T9dDuSD9Et=s24-p-k-rw-no"
    },
    {
      "title": "Year 8 Training - Derbyshire 2018",
      "href": "https://photos.google.com/share/AF1QipPot-SYIk7Q8trd5qco4SPZSo2w7OjafFdFlqc-DpeMQVekzZP_k59H7HSROo2UAA?key=SG9kQ3JUbEh0Yk5JQi13bWVTeVk2MFd2bkFCbGd3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPISrBvqfw7itpWHRe52sQjECywKeBg329N51PuI-g8DH705Xoobz0C=s24-p-k-rw-no"
    },
    {
      "title": "Scouts - Weekly Meetings",
      "href": "https://photos.google.com/share/AF1QipNdzC2KiTXHoHa3PNRhhFF4cMKEaLNuIlLQtqIFQkixYBm9n7KlBFvOuZ5zYw9l3Q?key=V0U4SVoxQktZNE5LVWRrRDhiVE5CM1pXcFhMendR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMzy3Ss4P8mACEyyqgtHC3JmaSmDx1zIENfcbryD-B5-zrqk414k1u3=s144-p-k-no?authuser=0"
    },
    {
      "title": "Christmas Camp ‘25",
      "href": "https://photos.google.com/share/AF1QipODJ1_PwmXrQGXPIDqKGeEgBHzJgqifzGzN5Ga202lJmWV3fBNmI1ABZiI4gRAFng?key=VHN0U0dSWEJuWXE2dG5fMDNwQm9uVVg3RGhGMEpB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczP0O1KW0KYiZ4c4gZY1VyZJQRuwrkjiLkn1p-L-zeYjiClp5ZanWokJ=s144-p-k-no?authuser=0"
    },
    {
      "title": "Investiture 2025",
      "href": "https://photos.google.com/share/AF1QipMAkQ_ETlNcf96hgZ2FbGv2_3oOzQCrbG49xdvkVm0cmzgAwCLGu3XXAWJ2cjvU4g?key=M0MzMjN3cWdKR2MwMUNGVFJtNlJUbTJIUDNZbVNR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMMJoQEwhg-fjyVJOkYB-0Rj5oQpAMAWFiU7wdh6Bry4ppyQfXYQY5J=s144-p-k-no?authuser=0"
    },
    {
      "title": "Denmark Hill Volunteering 2025",
      "href": "https://photos.google.com/share/AF1QipN2Kt6M0tXnjyp5wuYELb9NZQ-4GUbtTlyWxvIXBeSyEvIYjDsj3rRomhIYJPjFrw?key=Y2JqbWtsaUZaUk9UeWRsVG9DRDkyR2lYWmRNRUN3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNj2640geWWEc5oH6yLzWwjoc2ESMZMUSk6uT36DYQX9FPMz7Qh9K9B=s144-p-k-no?authuser=0"
    },
    {
      "title": "Expedition Challenge",
      "href": "https://photos.google.com/share/AF1QipMq2ch7w5LPZwKc3Xgn5GR3reuJnY1OKzch_vFUOCWGD5lJ073U9n4ZwP5dHTVItA?key=ODRfelNXN2RPNG9KMC1UNkdabEZ1YU5ScWFvQzN3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMzB4GduqKHqzLZoYCTOtm3bJPDYWKNIKq1tiHV51fz9QiiCUpwfD3f=s144-p-k-no?authuser=0"
    },
    {
      "title": "Torchlight '25",
      "href": "https://photos.google.com/share/AF1QipMgxGh3pGmbtScXnCV05r02EjkT51SBnERfTMyFLAC8RK6S1lryBS5ihfSaqlP2-A?key=cjlQc1ZFY0VBYnM5LVFtaG1iWVZ0ZTV0SjZFT1ZR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMGDJ4iaEPw5RTAAyCIhoryh_XP-NTwQHcpiYyGi85BCNHqqm1SVQJ1=s144-p-k-no?authuser=0"
    },
    {
      "title": "Parents evening 2025 Slideshow",
      "href": "https://photos.google.com/share/AF1QipOS8RzzSjbctDH8Z6kkfmKS_dMEfLYqbHxjd55fm_-CXDY71S9Z8Ke9KRT140A8Cg?key=aVdXam93YlNvMHQwWk1nVWpiTDNsYm5STVNUUEpR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPv7X0Hng-Pa9fDgxn3xwx52GIglJ8lcA2FGYLfojRI8TEJjkb5mo_B=s144-p-k-no?authuser=0"
    },
    {
      "title": "Scouts PLs Weekend - September 2025",
      "href": "https://photos.google.com/share/AF1QipPKREbCjclf4j4LMs5Alg9G8-7WGVmA05QtphubIElHktGbJ-b2zYqRHuw9aeSsIQ?key=UWNhNVc0aTdFTUM4bExQZEgwUEhiNzI0Q1dEVDdB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczO_v6YBMDTyn-tLVNTMDCf9Rmu0ku1blvAjwE642seU5cnJVWCtm50a=s144-p-k-no?authuser=0"
    },
    {
      "title": "The Sheet 2025 - Scouts Summer Camp",
      "href": "https://photos.google.com/share/AF1QipMHiQQLiw63SUVI5Hxoq2I7sWKwPH7P7349gJlKGoKgUq_e7pNvjKQuvhJXxB4YzA?key=TlM2ZFNiUml3STRGUlg4MWExQXA3cUZvR0piQ2VB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMTBhePhFq735o_3A8p83OTAbmCLJQL1UUbJRBN-josGWL1es6GzA4Y=s144-p-k-no?authuser=0"
    },
    {
      "title": "Broadstone Warren Camp - June 2025",
      "href": "https://photos.google.com/share/AF1QipNa8GkKVIov8PXjKo8fj72DGBx61JQ8Df0II7Nu9u3VGXkjyAX8El42eZROMR52UA?key=RThpQkV4d1pRdFRtRElWRHdfMTJvbFl1OW5sQ0NR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNRmDKT7KJ1DlsreqJRcizLgBFC654RVUX8WQOBzIk1mimaAO8Y265f=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorers Summer Camp 2025",
      "href": "https://photos.google.com/share/AF1QipMjKEu5RoNZ4TREBluhkK_6J7WTnzMFfTLDoYlNy-kcXbthHpQGrXQNN8PTi8m5sA?key=ZXVDUUZES1VoQnQ1aGo2ZWZ5WmM3ZFJHZi1NS0xB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOaPr6WJFKKptkxrHZtPVSIeHCa44S0SPwMzNNC_McMV838d_tgdTAb=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorers Summer Term 2025",
      "href": "https://photos.google.com/share/AF1QipPo1BV-vkANPOSpxevPswMpgHgJ2TDPgczQ2N0E0U8DskM18SWrWUpT1ljCk6FEHA?key=RGNGLUtiV21XQXVORXhtVFA5YmVzWHA4ZFdCSy1n",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNP-Dg3rHx0Vd6aeVMVHOWn1MLpLkUk-TxY6WZflWdJf9gXWOoDUEVW=s144-p-k-no?authuser=0"
    },
    {
      "title": "SCUB Camp 2025",
      "href": "https://photos.google.com/share/AF1QipP3hRlS-zNrpoRcLqwWsoKuM3b877h_Px_tRkRk_NSwRIaqLtBAyhrsCBrYHZtV2g?key=Vlh6U3kwYWxKVW1iQTctdWoxd2VwVTRuODltQXd3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPUZ_MSM3aL9HfVg5snIYx7431D32CEADhGv75HcqaDptAOndCyw81j=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Meetings & Activities Spring Term 2025",
      "href": "https://photos.google.com/share/AF1QipOX8I5SAbZeSvLIT9zYoEqOvC5h-Hw9Qo2UiYHaGWBHtDHyE47yoT8bpOeVFpTyVA?key=cUNhR05xdEltQmpGSHhmUUtLZjNDbHlNWlBJM2N3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPZzqsYkY5OORc_CNfBkcqpMPsw7mj5Tky6SquHT8gqlEkw9qf_TKNJ=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorers - 7 - 9 March 2025 Mystery Weekend",
      "href": "https://photos.google.com/share/AF1QipP9uIGGGgp8BLdIvORQpokJskR4QQ9REqRobOIkua6TMwxWvddbfpGHINg3jA5kmA?key=ZjVkRDFXLThMekYycFVFQzQzbXh1NkZKSzN5WVRB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPJBBhzwWyrKzVriScm-KxCACktIz8PL08AT4gDXqr_k1jUWVs9qGKU=s144-p-k-no?authuser=0"
    },
    {
      "title": "Winter Camp 2025",
      "href": "https://photos.google.com/share/AF1QipMb4Twz3hx2MF2AucNFy_2cENb92gslugKlrBex480qqh-b97rEQZopFYHbDwODzg?key=RkhBM0t1YjVJaUtOVklUVWZCYzhPTVFSQ0cxS0tR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNzcOOtkkIur3EMwUIl3GGJPGutlRjbFAtNszqQxTPPv58c40-ISkCT=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Christmas Camp 2024 - Dorking",
      "href": "https://photos.google.com/share/AF1QipMsZjq5_3gCYqbQZVjQx_rsozjcU4WMQD1RzW0xTDjVhlAX71pgnZhI434ff2v0jA?key=SXhEb0ZrRmtEN2tSc0FxdUpEZC1mbE5zZVBtT29B",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczN3hhEN1iytGf5gKUtKI02y5R87KYDqKNz-hFaU_v0YHHzEXpoUXvPv=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorers Autumn Term 2024",
      "href": "https://photos.google.com/share/AF1QipPVj4UoGipAE_n_W6LZSsWy5DRyMBf9XCceOc8SJvyHUPCE1p1mX4EWw1jzl-QDqw?key=NXNlZ0xvdktMMXFibHFVLXhqdVAzNXdvZVpucXRR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMEscI26Z_HXdI2tWpFS45PEnDIvK9_-9GmlNf_qY-LNkr_0iyLlrxG=s144-p-k-no?authuser=0"
    },
    {
      "title": "Christmas Camp 2024 - Margate",
      "href": "https://photos.google.com/share/AF1QipMlBdKs4H_rJF_O-3BdHl2_ymS8IH8vxJ04eOypENFBLH-uafGPLynikoRWY2lWxw?key=aFF6OW9Fa3Q4dnJJd2JPRmNkNVUyRGliMmVWb3ln",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMLgfpp2Gfqxn3qV6l59GlP07GtWegsSB9aTirMHfB6GPqJ6fUEGZvz=s144-p-k-no?authuser=0"
    },
    {
      "title": "Derbyshire Activity Weekend 2024",
      "href": "https://photos.google.com/share/AF1QipOi8tQRNKK8OSIdj4MV1xYuH8mrQ8iVzF4SXzVsDhJYUU6HIaffoIv922gNX4tkZQ?key=bG9LWVk0ZklOYTZOcjVCQVJNbVpIZGFqUG1mQXF3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNAKfMCKahHBSOM-atPwbzZHzqHcPsXjC_mjDCmCGLDBsZpK4y-n4tC=s144-p-k-no?authuser=0"
    },
    {
      "title": "Torchlight Challenge 2024 - Waylands",
      "href": "https://photos.google.com/share/AF1QipOFi8SKsMy8pTGx2v6f5n-tT2w9TjfTwYqLvwiTBEv2DISa20F0uM5GXylwi1tdmg?key=Rk81eXV3VUJrZlhSUDhWMWdxQ2pHa2lNUHVzZy1R",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNu8-yqKZ8IFl30vkMMuAnXv72lQW5AKC_qKISQxGFDSmUJzkRs4y68=s144-p-k-no?authuser=0"
    },
    {
      "title": "Broadstone Hike Weekend 2024",
      "href": "https://photos.google.com/share/AF1QipPUCsBe4p18MbZwUyKZafosJifFsW8jTF7ztrqH1XV4VQch6efb6thDgVvAIdY0xw?key=U3BkZ295ZEFOZllLYkNVdFluaTRBeUZwQUMxNDVR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPxJcvjamC1MOinkezHhHrAY5qsJ9vx8LJjQoqpt2sPSZgckhRKROHj=s144-p-k-no?authuser=0"
    },
    {
      "title": "Norfolk Water Activities 2024",
      "href": "https://photos.google.com/share/AF1QipMMy2u7oqg-IxGyc4IZVLd_wxktLfIWL6YwPEnXJ6UtoJzzkWe6PzTT-A7UHl63Pw?key=YzBYR05BRTd0TXJKZTJycGJ1Wk9GZ01IaW5QOWpR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOz52mZcDmhPJaBlch_C2ETrcr7kmjzLcw358rX47RzbW8XliIfA03N=s144-p-k-no?authuser=0"
    },
    {
      "title": "PLs weekend Dungeness 2024",
      "href": "https://photos.google.com/share/AF1QipNhZq518U_6dayHHxQI7vBRlJN2plC878AOuMvr8B2Lycm8V6SBd6v70duNMYnVNw?key=Qk9uME9iT3I2ZDcxRVVXaW9nQ3FTYzNHVlRxWk5B",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPukVKqGdTAF60ZhcahEQx15y70nKuPgMca0zHhjjKcKen0e-oCHUqo=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Summer Camp 2024 - The Sheet",
      "href": "https://photos.google.com/share/AF1QipPjUXAZXnF_LL-_ZT4Th21Meq-zKOOGY-HD25_EytAd0wuIu4VIUVYUOjtxxYF6Qw?key=Q3lCaWlqZFhMRWdnVGlVZFR2UGpHWmplMjMxeHpn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPilSqNZBoXAB3lmguZ7bv3FOCElZzoqx1CG2r9sr0MHXollx-gNz3J=s144-p-k-no?authuser=0"
    },
    {
      "title": "Scouts Summer Camp 2024 - Cwmcynwyn",
      "href": "https://photos.google.com/share/AF1QipOTu1ZDf7gtw68iWZaHwBIJhTTjMB-xK9lNyzKH5YSNXo88J4z6uSbGs51IOWUwHw?key=Q2FXTHgzRU01cVFhWHkyY3VYdVUyelZEenJwaEdR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNUwuFDKm4Eu_iBNaZ8LknEOlgJ-0bDLyjGpKTQh5_vIQ4RmIuFlukp=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Hike Camp 2024",
      "href": "https://photos.google.com/share/AF1QipNmP35Dmao9qld-J8JQnv6KvzS6t_Ex2K4qDdsGvlTegG7ZAr14EyaTglk57Hz3LQ?key=Z0dJQnktMzlWdTJOUDFvN0s1NE5BZC1yVTViRi13",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPOOBXKRwNUZczko3eDOiXLnhrcqkPTdBaOH95UrV3HO7vB8ksF7K-M=s144-p-k-no?authuser=0"
    },
    {
      "title": "Expedition Challenge 2024",
      "href": "https://photos.google.com/share/AF1QipOAFHCmzrT2jh_3bEVKZubixY6gNR_aVfWQuEWUMwQj9K6NZ3D4bwc6uRA-slMmGA?key=WU1VQnplU2tzclh1Q1J3S1haLUhwTGJHZnZNTTlB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNT0Y9QV7H8lWa7aZzsFDx0Mn_871lUnInbc8q1rpXvqtU95zMoOGZL=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Canal Boating",
      "href": "https://photos.google.com/share/AF1QipPw3k3eNG7ODBcFZapyYhR4_EFTUwl37tl6_sVfFPB_95eK5NuGZ2wccjf5IDSNbQ?key=UmtNTW81LWdENU04aVkzMWItNGVuOHlCdjI0a0J3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPSzetbKJ8zDLXfSCz4HddwWBRcR7JR-O787C-e6tRiVmlVUCMFVUr4=s144-p-k-no?authuser=0"
    },
    {
      "title": "Cubs Survival Weekend 2024",
      "href": "https://photos.google.com/share/AF1QipMlQui4kUnYBABIVkgVIUVh9EpbXFabfhRfodJPnAa0PFYsIK-y3qPibuDfcum0XA?key=QzY1UHdZMHdtM0FIUS04cGZZQUF3aDA2RlpXMzNn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNEgZEKATE20nv1ZFk000UzmWohGQeCadALIUudk15FwE48wtR9MphI=s144-p-k-no?authuser=0"
    },
    {
      "title": "Godstone Mines 2024",
      "href": "https://photos.google.com/share/AF1QipOxbKfYAdWUoBptB0L2APMszCkl7y1pC-rQqbH-AMQQsxXymF0Tw4kL48vSjy2iUw?key=R3BBdG9qa3VGVzR2R01DVi1JRjZ2dUd3aWRqVVNB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOMPjloVzR16TEOXYsDqwVkfSApgoc-j3UOwt4OiJWRDR8n-EX8Fvqc=s144-p-k-no?authuser=0"
    },
    {
      "title": "Snowdonia Expedition 2024",
      "href": "https://photos.google.com/share/AF1QipMnnGORjHmiDxdbHTVA6fozhP5LFXojhGdwBrFNo7rRBnKO3sUbajMj--nRJhJPuQ?key=MDhKbldJeHUtQ1BtWWpYaG9ueEZtZXBuVDRocFdR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOULKtsw5c_w_wAFxatrL4Cl3__KCdirai7vKeP3fX2UPpbuxeMJwoH=s144-p-k-no?authuser=0"
    },
    {
      "title": "Denmark Hill Volunteering 2024",
      "href": "https://photos.google.com/share/AF1QipOgprnXYUaZAmwfjqqeDTc2ArzSj2DE7-QA2g5pTZL4CU5NqBV58Loil6MM10TSZA?key=RUxpOVZoWnh1R3k5cmJybG9HMDlVX1VGLU5FZlR3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczN5QD2i1Q0OhIxVzEz8nYZ72bZHAfab_GznJtQayo-5W4MDYosi-0XA=s144-p-k-no?authuser=0"
    },
    {
      "title": "SCUB Camp 2024",
      "href": "https://photos.google.com/share/AF1QipMHjP5WorxggjIiIjy2Z5CeLdinF6JKpJCPXEtnifcdVHYEs6UafjGlwbRmx_wHiw?key=SnhhRS1HVlZDNm1TdWF2bjVGV1pOZG5ocWw5dXFR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPEav3g0lixViVwF4lMr0XeBh4Zs8yfZORjzuYEKYJeZFxLdT9k69Kj=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorers Activity Evenings 2024",
      "href": "https://photos.google.com/share/AF1QipMa0PFP1Dl9z6kMi67y8s6QTug3PN5BFBR2Y5juBihDYEa8adt_LRf6U7KctGMCDA?key=TnV0dWplT1Z1QUlkNmVuUmhKa0xlWlViSjhLb3hB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOd0i0d0bk3MEZ7gHyyk4wuAmEsN80jguKMpg_-Qq-h-YJIES9c2O0U=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorers Poland 2024",
      "href": "https://photos.google.com/share/AF1QipM71oJIXEowYYoMze1-fe2bOpU8TdQQadRedeH_flw33AvLnqbdtqnEdQZSmavIZA?key=SVRQZHZmUXpFREc1Sl91NjcwMVJVNDBrT2l0MHZ3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOJkHHMeKar8f6i9kJ9HB_7_9S_qI0aUAa1IEYPodbzFEQwNa49-7dj=s144-p-k-no?authuser=0"
    },
    {
      "title": "Christmas Camp 2023 - Tolmers",
      "href": "https://photos.google.com/share/AF1QipO7HkvUHYKtpV0aRfnxL4WXsddFNIci-IKGGWrN8gGCHEQHcNVIxEa0uU1cS-bFeQ?key=TmpNakNtakxoZlNNck91RkJlbzlMdWJ2N3N2RmJn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMMazeRy3HdGxEV_6sSRnvagANi1KNfDS24ZWfQCySZb-UIrXHVPJG2=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Christmas Camp at Darsham 2023",
      "href": "https://photos.google.com/share/AF1QipMmhzFTMMModLHgC7qJ07ha5kCSZrIYCB67yd_PhG3SYJbsus0KvUuBRySdcXB05Q?key=M0JCa0EtbnFCaUFoWXlRQXFjNnQtSkRXbUpyVkdn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNAC0jNvbA1RfH9xTxgKuyBv63LSGfucx5DiYo6CsSZmdEY6D-VPWbs=s144-p-k-no?authuser=0"
    },
    {
      "title": "Torchlight Challenge, Waylands 2023",
      "href": "https://photos.google.com/share/AF1QipMR78QhzcAmOpYgwia6FYiW6eoauEv7HoFqcDzAYuv7mFF6mHKbmgZXzmWimJM96w?key=UFZVclYzR0FOYTM4bENCWldRZk1rbmNCbVJZOWdn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNWaM7MV3j_5ykrHzuQNIWt3lcmDT4vwJJ0LvttufnuMS3rbqKfTuPc=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorers Ireland Expedition 2023",
      "href": "https://photos.google.com/share/AF1QipNMQ27vZqL7zFDl9f2_yCA7CJ62GYlmOJvZD53KPppP1GBTCgrAM-syohP1SVnMGA?key=bjRaU3RDZ2x1TkozQ09ndGtNLVdKWGltSFlPdkdn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczONgYYETDcmNgaZoOIbSk1u_rkemaaR5NWltNTSDQX3EwoLAOkwMZon=s144-p-k-no?authuser=0"
    },
    {
      "title": "PLs Weekend 2023",
      "href": "https://photos.google.com/share/AF1QipMj0d64UG7LlTCuB2ZOQ_RYGOKlOqnIKkaNdG2zIN3xK7s9p_v0MW6gA9MNfjZrjA?key=M05ZdGduX1oycThfX2tMSDBFWE9qRDdzZTNlQTNn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMD5jRxUJJFrRtb2aQLtJbjRdv4jfXlVb4bcA1twRg74vv6I35yDzpH=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Mystery Activity Weekend 2023",
      "href": "https://photos.google.com/share/AF1QipMA3MgPJXOmvxi8QlPlHwNwj5yfk1AiHkBCh-ODBNRKU-9mYyou0Q2GGaUCfVbw0Q?key=Z25OWWp3SXZ1M1Y0cklPMTdMMnM1aG1rcnVObTJR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMrVqeNxMzyALp-mofL_4uoa6OHs-7aKQMnD_0ww7et3BqkpYDaJ5Ph=s144-p-k-no?authuser=0"
    },
    {
      "title": "Bulgaria Expedition 2023",
      "href": "https://photos.google.com/share/AF1QipNxPtNIrJ_RIohNOqik84COLMBq6Z4NXkN-C4smd1KAMzTfoAjPHsC7oPh1t1tXHA?key=b3M5SUJCYXBCaWxtOFhocnhGcVFIUDR5WWdqZ2tn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMwg9E8S0zfnN8FjKG1MtlNWzEgg5VsmDdIKwGBw5_aN15tyl58-TDo=s144-p-k-no?authuser=0"
    },
    {
      "title": "Summer Camp Tonfanau 2023",
      "href": "https://photos.google.com/share/AF1QipPiSf2KLTa38MoutpL_U2MzD15H2Q2TxgWohq60vKEbX8vNOzRh3FDyRtB_HS_2CA?key=T1VydzVpOUVqRnYySXdyQ2Q2ZFB6a184OGE5NWtn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPzvyUPoedyp20kOBzDjjlpnr3k11lTV1DMKyR3pRzMbsRg9CnJ2j8h=s144-p-k-no?authuser=0"
    },
    {
      "title": "HMS Belfast 2023",
      "href": "https://photos.google.com/share/AF1QipPQuQ22Zpd3rEzKunDPNzqkLw2C_qG7NSB1ks7o5Ehvb721yteG9Qk45v6Ccxg6mQ?key=a2VFQTVfOWdNam83RUREVmJrR2QycGdScmZPaERB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPHuBROuoMfTE5FFzwJlY235dSF7nVzpDJgl0pcu_-pIxqUwwN7A9fK=s144-p-k-no?authuser=0"
    },
    {
      "title": "Norfolk Activity Weekend 2023",
      "href": "https://photos.google.com/share/AF1QipPDvTLA1z_zpghXGg7m5JR0zz2WJXH6OR_VamCkFTjL2ekdoNW8yfDWypq5EeTdtw?key=RXQ2X2swcl9aQVg0ZDAweWcwOWZIWFU1cmtoNS1R",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMFvHf_gP_ZsAOO3lCe0Bo_AFLQ3cy2fKUbJBr4tnrn3degGU4AYT_m=s144-p-k-no?authuser=0"
    },
    {
      "title": "Summer Camp - Great Ayton 2022",
      "href": "https://photos.google.com/share/AF1QipM4hjNmUMhSwJRr147oQS2s_ELLanlZaXLcbcpYR7YHV2vB-QsdogD1OfRuWxymtA?key=ZzhUa1Z2c3oyak4yVWZyN0lTWDNVeEkyb0NZVjB3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMn6ON_fqYBQOowJOvwINsDde5guCfCp50jC0H5KZNvPhe3IlvLCFcs=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer trip to Krakow Poland 2020",
      "href": "https://photos.google.com/share/AF1QipP4TiJ2K3_z_icHyjoLaiTg9PJKsaon-QRjyqse0OX5mv4wBADwPkJJ80gdsSRMbw?key=RUtXQWJDampwM0pBNnR0bUdZTmdIc0lId1lPM1Nn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNeebaejtXNW0c13wztJsJqGE8pQnWv01cSpfzYMb-oBfPVtE0KI4bc=s144-p-k-no?authuser=0"
    },
    {
      "title": "Belchamps Troop II Feb 2020",
      "href": "https://photos.google.com/share/AF1QipONpY35qAo6us_MBaP3M_ld-vApS3k4pZxRqXcQ42clia_YNHxk_W0o8SU9LFYDwA?key=N1RIMmhVZEZKVWhMRnJ0SE5YTmt5c3VpV3FtbElR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMhXDZ7QSXgSY8P6t74cPhSCWTn6JwwJ8NR3b-SADqp_ypRmxT91yAE=s144-p-k-no?authuser=0"
    },
    {
      "title": "Scout Christmas Camp Broadstone 2019",
      "href": "https://photos.google.com/share/AF1QipNdKmhSK6FjiQqqc5EPRWVT_Bsx-w5ZTjdmGetrXIGhmt4TG31zyl1VWC4lr3ad_A?key=RGFiM1BBQW81aF9HdnBnZkpNbUpHMGxPT0VzSWdB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczM2CwRdgv1llwccMrZs66Jpe4iA1HvKAKn3BK94kRZrDmDtxGE1Kpvh=s144-p-k-no?authuser=0"
    },
    {
      "title": "Broadstone Service Team",
      "href": "https://photos.google.com/share/AF1QipMF63zju1wDizXI30HyKxtLBzGMRORsDIeEGuNVVqx1Raa-Nv2tFOWssO35n5Z4wg?key=NTdOZ3hiQjByNmhfLXNub0JBVEpPQUFEeWNZdGZB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNu4gzzqf3lPNjanpBHgQJP_gu-d0H5FVLO2ld4lC7LQUNCQr0NlIiJ=s144-p-k-no?authuser=0"
    },
    {
      "title": "Caving in Somerset 2019",
      "href": "https://photos.google.com/share/AF1QipP_PcxrVX742fKRDpzaLXepO82p7r0ZhLhvGU0FzbhEfcp3eYHLZ1F5l9wQeV1stQ?key=Q1BaWmRoVGg3eVh2dUZ5aFEwdldKU1VxMHF6dGRB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPwaEBWqkt0ywRw_zYyxTxSls7SBeBLR3xKDtaSTtCeK-C4XHlrmx56=s144-p-k-no?authuser=0"
    },
    {
      "title": "Somerset Caving Weekend 2019",
      "href": "https://photos.google.com/share/AF1QipPdCQRQApqXm1vypdku36P4LAmCwVpW7MZ0tbWRd0yQWp46uMawP3yaAuj4koI2kw?key=WmhMbFhDaDUyYS1CaVM5UkhWUnFoZzZjUWFNM2pn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczO52GiMoou-9nCFSx0H-iCukaVFuLEHQejx-lJCmTb2rG5wcuvCeeIX=s144-p-k-no?authuser=0"
    },
    {
      "title": "Cub Camp Downe 2019",
      "href": "https://photos.google.com/share/AF1QipM9OD7UD_EI5qh1tzAGaAkoAk47EqAlWlq5HZpst3odc-7oH5PWdcobH49A4tWUtw?key=NHY4S0xVUGU1dDV3VHJYdXh0NWlYeFIwMDItd0VR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczODsBXYeVkvuJvqR7ALJ7-jlDoKrB6ma4ZgJV-kTCFv0IprNfPpUH8N=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Romania Expedition 2019",
      "href": "https://photos.google.com/share/AF1QipMGTRxu99sWGIdkb1NzcFmb03mf4wfS9lc6LnQnZvEWnOBRD-fjCBen9vLa5t02MA?key=VDI5eHdfRlVDVkNOaGVmVm0xMjlESm5EWFNVb3d3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOOnBMEF0DB6xNuZujudSjge1sJHFaM8tP48DinsFci7pYTaUd2-u37=s144-p-k-no?authuser=0"
    },
    {
      "title": "D of E Bronze Expeditions 2019",
      "href": "https://photos.google.com/share/AF1QipOJ3DqiV3X889seebHZzxSS33ahVj9u2NVDGEuV2kPL3bkVRcqBijoCRru8dNw99w?key=a0hXWmVXQlhWdVdiTHF1MkFKeWJjaGxOVmNzWHpn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNQzoKAypigyrjJKxfuyTsFsEAE7_tNMZqjqrDoVzMm5ax8Zclk8WkI=s144-p-k-no?authuser=0"
    },
    {
      "title": "Troop II Camping - Broadstone Warren 2019",
      "href": "https://photos.google.com/share/AF1QipP1NqCEtWdW_0nXb4pIzKV57D11gqg0BZdxsC44TIY5s5wYEJuDw_RmPbLnhNDhPA?key=SU9yamZZSFJ1WDlUUFNYT0NGUU1jeEhlTjlmWmhR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPfJ1H-5INCJwPiusnXlbtJCQ_n__B16dZFYeIUH4xFYZ5eu-82LU6M=s144-p-k-no?authuser=0"
    },
    {
      "title": "PLs Weekend - Dymchurch 2019",
      "href": "https://photos.google.com/share/AF1QipOMJULRVUC886JKcZxo6Q5nT_nfLfVVOEJqd4TJzvQI7K5Xe8ASKz0R_mLiAUIaLQ?key=WmFNekNYVENqaGZTUDdzU19RWXduYUdwTDZjZl9n",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczP5VRhL108uQlt5fLUjCcr_Fd7TauU6MGn3WxtTBHOJlc-2KCak3i_a=s144-p-k-no?authuser=0"
    },
    {
      "title": "Norfolk Water Activities - Explorers & Scouts 2019",
      "href": "https://photos.google.com/share/AF1QipOSjn9spBLU089En0oOu8a7tbJS4q5kZgzeYNfhEiN3LBFmSesytMpGN5PAgxb13g?key=aGxlNmFMOXd2bUFCOTlEc3VyUmg0RFE3elJfMFlB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOC1RVDC4gPNM3qRrZWiXQw799XBm86VPwvVE2N216xjrIzG9pwQTWY=s144-p-k-no?authuser=0"
    },
    {
      "title": "Woolhanger Joint Troops Summer Camp 2019",
      "href": "https://photos.google.com/share/AF1QipNXd20moQ0BTDECFkbk108gGRgFEA_qc5xUJXYg2BJUtrcNipu6y5yTsGzUcCsifA?key=dHZkTGNRWk12RWhjUkE1QXVmdzFYSDJxRFZsR0Vn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNbrctah5AvzPdnEfm427gf4bCg0H5e9hh4fYikVICHXIkMeFDSjAmw=s144-p-k-no?authuser=0"
    },
    {
      "title": "Eagle Heights Cub Trip 2019",
      "href": "https://photos.google.com/share/AF1QipN7WUEbvqEsxI44cghjLgi0-BHgqDAif9tiq83zcAVQHMOYERPneRrOrRTj-Kar-Q?key=dkJkdG13UEMyeHprZ1JGWG93TkVxOVVBaWU5ZDF3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMW77sAfkfG6nBgP3Bakoah0ZXyWxYfha-sl3lSRb_EPfYHdb2t-pgg=s144-p-k-no?authuser=0"
    },
    {
      "title": "Waylands working weekend Mar 2019",
      "href": "https://photos.google.com/share/AF1QipPi_nEs6zDeyxmG78y4qbClN11GmbYUCCyiSLrN8Oif4i5HPX0u-0FoONFJ9YQ2eg?key=dWtSUEtIU3BKY2hqcjNvSnotYlFYYXh1dXh0MVVR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczO_JydI-3W_LyDC9BHRV_Qos3tqYvpdRdp_PviRE4vRQZWw8IN2ZnVo=s144-p-k-no?authuser=0"
    },
    {
      "title": "Cub LT & IWM Day Trip 2019",
      "href": "https://photos.google.com/share/AF1QipOo2qy5hvKPqlgxBKl9eVJWB03lr_-bpADoWPzICExrk2xlMtMdCu-6WFLSyx6WYw?key=SjNMZ1JkdzhmNUNGQlNKSndzLVozWGVYa1FEVFBn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMS0e0yyKMKP_HyXfk298_uHcjaDtvo1Y8-A35wh2ulMYrKt2Fh6xV3=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Derbyshire 2019",
      "href": "https://photos.google.com/share/AF1QipObwLcYg00qEBMT92NysRTtj6YN-QKr_AzHBcy2BHH5azDHA-Ice6T0lvgVjpZxTQ?key=R01DMHZiV2VXQW9Yek9XdHE0RFY0T2ZMeW1rVk5B",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOSBTjDxKylinVN8D664BkPecyUI9PSGP7OnhR7xxa2D30uMquAZ621=s144-p-k-no?authuser=0"
    },
    {
      "title": "Winter Camp 2019 - Paccar",
      "href": "https://photos.google.com/share/AF1QipN-ul_6ECPmI6GIHejHU4B6s2G6O-9ZnPiSK5c7TQBsncJkJcCNVqnPfTju_QS-xw?key=SjJIcF81bGo4Q0tVWURJUm5xYUpBdFJnUEY3dWxR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMqs3cTh-0wCDw8KzeqYdL7ZfvVn2dSKuffcOPpHJUfPRj56XyP2cWL=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Xmas Camp - Chirk 2018",
      "href": "https://photos.google.com/share/AF1QipPyIYae_eJ8y3_HCA6CcCwpTGot0ZrDsbSKIkleY5zibBaJv7riUXQgb1kvIyiuyQ?key=V19aZHJhenI2VHRtNlZxV0I1X24tNGg5aGJKRkZn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOBZadRIpgCeRr7qMKx_EWoE2RLNOb-Vdob5qAu3vD1pqGvnvhrWwC2=s144-p-k-no?authuser=0"
    },
    {
      "title": "Cub Autumn Camp 2018",
      "href": "https://photos.google.com/share/AF1QipPugwTXm1g2at7qD4X9RpZHhrvBmYTwrk4Ksx3jdm4DHenb15Gv4ejPzhxVJfURiA?key=eG04el9FckVkMml3S2dKOC16UzBDQUtzb3Z2RGZn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNTMxJCoBSD_lR0ZzueYblb18HJoVLaXJTM6quYgx6vTSZ_D3UlnRWJ=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer DofE Bronze Expeditions 2018",
      "href": "https://photos.google.com/share/AF1QipOditSGN54yN3DbItr6kISe9qPVf5Yq3eRvmUhkmHVRUgedYsuocK2FgH7qcA1IqQ?key=bW45U09pbHkwRDdBR052Y3hqMTd4akZ0b0RhN1ZR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMg2WacC0cQRcOSd7maI41oy4d9mogZDDOXjBcq3UL2mcjxSD9dFWxb=s144-p-k-no?authuser=0"
    },
    {
      "title": "Troop II Camping weekend 2018",
      "href": "https://photos.google.com/share/AF1QipPNH5faSOZ6lUcFkQo5pww2V4dYD200RN6l1I9l7uUSFXbSYgxKlVXqQER_qouKBg?key=UFQyS2RkTFNVT0VoYzd3SjNZTmVRRk1IZHRmZnR3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczM01SizqMc2YHuR3lo8BZXA152k1kN9nsIw1Cb4SAz-oHiYa5wWJcyu=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Canal Boating 2018",
      "href": "https://photos.google.com/share/AF1QipOpE0l7L7PNJwheInb9dPFMr7FDtPl53scmluSXknokUgoJ54GPHGJTFA1jTo7SqA?key=ZnJmTm1sRlhuRWFnX25QeWxleXlXRi11UUstRzh3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNeOsabVlYpilOkpzEZeyhkN8K-o0sTcCR6rQopsKI1M-vz4dS_moAQ=s144-p-k-no?authuser=0"
    },
    {
      "title": "Older Scouts Training weekend - Isle of Wight 2018",
      "href": "https://photos.google.com/share/AF1QipPFjZPsrk-wSIYwVV2AzmNlCOjEbVkyKYZZVlUhHZ-AvbhR-iZTn-8nG_ssJJwX4Q?key=ZlFZTWtIVFd4dGR1MXMxREhJS043ZjE0dXZMQUNn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczO56z2NoslCBdhT6vjSj9RtCTTrROdneHNrxB0Z8x-LrtTMHtLF8Z4L=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Scotland Hill Walking 2018",
      "href": "https://photos.google.com/share/AF1QipNcizeKuK7UsLLijqAmGNvyg2YqmYts-tQk11vPuTdXnjLgg7LXg2ZX7O4OmyRzjw?key=OGdlZDNrTWhEZUE2VDVUR1JSYWdlNmlKZGNMWDZB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMwbnxLc3wecbScnJpMkVbX6i6E74r08-bs0wRwpW6af9cDp9eQwyMv=s144-p-k-no?authuser=0"
    },
    {
      "title": "Troops Summer Camp - Tonfanau 2018",
      "href": "https://photos.google.com/share/AF1QipNNYwiRSVmW_9Rw9hU1PwerugBJz6-7RYbNas1mKh0Vq5no_K8cbxhQmzAj6pTn8w?key=RnktTzNkWVJOdXFEVmluQktXanBqU0dOT08zdTdn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNdVBVspcOGxWbH2wv1rqfiQ00wKUSA55phDoVvOiYwXu-U40vtQvyz=s144-p-k-no?authuser=0"
    },
    {
      "title": "Brecon - Explorer DofE Expedition training & Troop II Kayak 2018",
      "href": "https://photos.google.com/share/AF1QipPwzlspkKUouHB7X72jIRPFeWSVtbv1nlPeEhJWvlDt8uN5ZlfxehJty8kWbrU8zA?key=YkhldW0zenFFcHkxRW5rZTYtN2lxNXZpQjNUR0pB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMeIyInYlGH69DfPkyQis4MWU7Uw4upqtbV_AxOTONz6lKO12AImpf5=s144-p-k-no?authuser=0"
    },
    {
      "title": "Cadbury World 2018",
      "href": "https://photos.google.com/share/AF1QipNT8zcOqwQDDTXNGnQxzMSwkfRSq9Fi_JcLKGscA02AlNQXKbIpZskLLAW7zq1dIA?key=YmJCcXh2cmtXQ2F3YWw2NWJMZlRLUEJWMWRPZ2JR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNxB2PlL93yV75NKr7I6DtfivStzoMBYlrvfqUR2KAulY9UyZb_FJHb=s144-p-k-no?authuser=0"
    },
    {
      "title": "Snowdonia 2018",
      "href": "https://photos.google.com/share/AF1QipP350PueKlawK933jRWULaltiqzUEy96xKBiiAgYPcMbQITC2foimgnh63jFuhfJQ?key=Y09hcXkxU2xOZGd0VUtFYV9yTlEzVGFScFQ3dHl3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNNaNApsduKiJCOIOnn2DYRoUcgprcZpjFletStbso8xLQec2Od5S1p=s144-p-k-no?authuser=0"
    },
    {
      "title": "Spring Cub camp 2018",
      "href": "https://photos.google.com/share/AF1QipMMDb8Edx_fszxPig2aTohjdnnc9FKatlec8bqI0z9-jIqhisclw7hCVxUZNptK3w?key=cW9GazBkWWNrdE1mZGxjZFBZdkFwVzZVQmg5OW1R",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOnD8ouwPK1EerZEE-eozmev3GNDVLtTd-MSA6wv6Rm0i9pGI2x4SGH=s144-p-k-no?authuser=0"
    },
    {
      "title": "Winter Camp - Youlbury 2018",
      "href": "https://photos.google.com/share/AF1QipNnrd_QIVBBewrt3oXQx3z4cy-evOUB4kkov_Q8yDpjvIxfsmh8iTHGv453spWpEA?key=SVlFX2Y2UU1XaTZwSHlmNVhxTWRuVlFFVFpwZHF3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOYOeRrFBjzT0_3vtZqPDTzlVDfn8pLo_n38dyf3q34cSqap42i6_wo=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorers South America Expedition 2018",
      "href": "https://photos.google.com/share/AF1QipMIvUMVRSZdRspDxxodFjLZ2-PAGsRm3ADIRJ_38HRN6tB2Hyx-wZETy2uEegmc-g?key=emhPWnE0UTYtYkU0RGRyZXcyaVpwOFhTOGZsUjB3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPqtsQZMSy1OWcrnAv4CGH8yhFVpIP0QA9z6cnCx40Ny97WdrrdGp60=s144-p-k-no?authuser=0"
    },
    {
      "title": "Christmas Camp 2017",
      "href": "https://photos.google.com/share/AF1QipNarZKnXTUDWDntOdP5pQfEXTGDNaClt8dz9xlpG9IUcdlrYRdhDotnxCVa6TZe1w?key=U3NzQUpySFQwd1Btd2N6TWN6WER6X01LaGhNY1hR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNodSyiIIDNI5J6VMSASxFXi9P1SrQNXVbbRXyCZJwE87jp9G4kJ0dm=s144-p-k-no?authuser=0"
    },
    {
      "title": "Troop II Camping Weekend 2017",
      "href": "https://photos.google.com/share/AF1QipN8-ydaige1YH0AHw_c8V8bXIaMdXmYUKL7AjjScPnGtYMU7UopBw2Ej9N7Umq0Sw?key=Qm9UT2t6cUNiTXFPNFBxX3VwRGc3V3VvdG1JdWR3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMVqG9wNOCB9PNJpIx8a3YaLpb2Tn0TkzsMn1vFi-aD9To48UIefD1B=s144-p-k-no?authuser=0"
    },
    {
      "title": "Older Scouts Weekend - Romney Marsh 2017",
      "href": "https://photos.google.com/share/AF1QipPlYp9NieAPfLWlL1Wg5miatdfSxd-GnvWFy3RLl45dk0_L_zkOnEM3oJkA1Zx8Lg?key=T1gwUnByb0UtME9PYmV0MzRfdFNHejQ2VHhjZ0tB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczO6bImYY4zhDoWMHxAZ96qLAlRxL8XxQVpdQENYuMs07RDEaQYOsktN=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Coast to Coast 2017",
      "href": "https://photos.google.com/share/AF1QipPmZNAWvwnkU3joW_8qthAHsnLvLLpMGvKNh-Ufg0gQrjBf-vBNuGxBG41u3qqXWw?key=UmJpRmxiOTNUQ3FNUkpvbUZpUVBHMEVWbVR3bjZB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPGH8eSoJs--uv6gHeNfGryeexkAKxKIkAN1ZqC5CyHksxE2IrwwOmH=s144-p-k-no?authuser=0"
    },
    {
      "title": "Joint Troops Summer Camp at Great Ayton 2017",
      "href": "https://photos.google.com/share/AF1QipPEgs2BR5oDw2GDKQL97bKn8r3DbU1EME6E2ptwfF8du50cdrCr-xyvNUuSgQYUXw?key=ZnlXWjNxdnEwWE1xNFU4cENZTmJIV1BjWGVqSFpR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPzv3oYOMFCb8mpdJMoe0Ce4i3VBzZ5A37GjX_nqDXO1N5cqD_O43FT=s144-p-k-no?authuser=0"
    },
    {
      "title": "Norfolk Water Activities 2017",
      "href": "https://photos.google.com/share/AF1QipO1lxVy9SX71e-L5E8fD8hN8wml7qen9RVO2hYpgNG_UJT9Ny6A2PEO0ZkoJFsAXA?key=akc2LUpUbC11V0ZQbnowMXNTaF9mbVN4UXVXYUZB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPxrPbC679ecfWl5a-8TlOHwHXXCl2UPgFCU5oSAQIm1xsinKQlWNZE=s144-p-k-no?authuser=0"
    },
    {
      "title": "Cub Spring Camp 2017",
      "href": "https://photos.google.com/share/AF1QipOb_ht2_w7yszrnHqFO_IwztivdGEceNUT5RvzoFjDYDfT_rY3avXe2SAhlHk4YEA?key=NFJRMmJDcURqQnhFTUtEZzMtNVU2S0Z4LWg2ZmdR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOu8eehczCfUeVh4ea-chU9YHn_XYFb9AwU24XfQ7FEmEoxvZpKXyp3=s144-p-k-no?authuser=0"
    },
    {
      "title": "Troop II Brecon Activity Weekend 2017",
      "href": "https://photos.google.com/share/AF1QipMfJRfyAkt4DWtM5sxGvM-m0pPnbrwkdyH99mAD_vzCghWt9AuE-RyJ98RERIPh2w?key=NFRjcUpEUDU1TFJ2SVU3Rm1sSzkwLWRjNW1QSmN3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczN6STfB6Oud4IOvTm-kesv9YQzbnU7tMPFBfOEX4fvpiYvrksrj0Btx=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Canal Boating 2017",
      "href": "https://photos.google.com/share/AF1QipOGCrBs7eD0zpGa97bPFCMpC8ZOzv00pDr94zEY-p60h2oNzbOKamphDelG2oDL2w?key=XzV6SUJCNlRrMGpnUS1GZDFXNzZOb2poMkw5NWt3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczP2BhrD6j-TnfsidDDwOnvB1DiVHftpuHXnRfvp04yw6sIN19bJqC_F=s144-p-k-no?authuser=0"
    },
    {
      "title": "Snowdonia 2017",
      "href": "https://photos.google.com/share/AF1QipMml5ft9OzUjtlaGugDivV-WpD6kaMKhuA2V5Dl1S8tpVmHhwSmOXHStwgJcjSyPQ?key=RHdOMEFJMFB4QzVNdlhESnY4aVVPc1hTaThET0xR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczO00Ugn2pjJlFBS1YpM_nBVYKOAlKtOD56ZuMuSjom2OTVxkYMMHnrH=s144-p-k-no?authuser=0"
    },
    {
      "title": "Year 8 Derbyshire Training Weekend 2017",
      "href": "https://photos.google.com/share/AF1QipPFs1W3zjKivdnARqiZSdpm-qSMCWn7w1B8Vvk8fZH0cT94jQ5chc5CWD-8RibqrA?key=VlN3ZFJ0ZnpMX0xHQ3NxWDZvd1BpRjU2SjZKTjd3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOiIC9YAF8VqcWpu2FB9IjBmmnwvhiIbSdneK6120VAr2Hx4LA5-eHa=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Peak District Feb 2017",
      "href": "https://photos.google.com/share/AF1QipO3PSvqqtbUszAhKzwUUCmkgi9IkKSwD8NunjdoA51fd4TDioxfnX0wCUi8aleEJA?key=OUpWb3VlLVE0eFNfdDZNUU1OOV93R21IVUU2YlN3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNNxENmfAqpjXY7PfCYdAuEd0dPRrRzyuRZfhu9TeyAuWp9DRvSJDb9=s144-p-k-no?authuser=0"
    },
    {
      "title": "Christmas Camp at Chellington 2016",
      "href": "https://photos.google.com/share/AF1QipMVsMFJda-3g8vFWu8XLTySHvBQHd0juyVhHOcRAOiWqD77ZgAXvIgr4H3nOv1Wdw?key=Z21teVptTkZGRXZ2RGJVVUtmaVdISThwdHlNYV93",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMfPzfZuAMVFvtRzk06qAAsQBWGaT1j9FbgIFPOT7t6yxkfToAcU7vD=s144-p-k-no?authuser=0"
    },
    {
      "title": "Cubs 100 2016",
      "href": "https://photos.google.com/share/AF1QipMuCr7YT6OJQbZukg6NbJ8LP5f-0L9CcHKVhfaxfLgdqnXfCtrJ8NYlh3bdnuyPTA?key=UGNYWFBBVzBScGVoLW9CVG85cTg4QXA0ZnltTTdn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOeE4pkqs-G5QmnxED6qQSIPQs8aHeL9g-el1B0Io8I76EtU-dcq4-3=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Ireland Expedition 2016",
      "href": "https://photos.google.com/share/AF1QipPk2FMvmzFJAs6U0D4rbrwxQ1PDv6RsQNjX7ipKEAehu1ZCvAOomyqmTSxdXU1mLw?key=Ykw1WHpOaUlPdjV0TjVmOEh5ckRjU2VscEFHb1ZB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMGrwa1iHa70CPqWtdWIOXKhbvU27cZyvz8fEuip6z9WBzR5gdU-6IW=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Water Activities & Troops Older Scouts 2016",
      "href": "https://photos.google.com/share/AF1QipNdeQ5Bat8hRgBNYD0mZRqZpEUU3ooS2Fa6TL9uSMAqgujcr9HgbP-4M9Xr_l5Y7g?key=UHU0TS02cExyUldkVWZobFdwZVZqdkFDTU8zUkpn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPem2ZpzGNQUfNU0S-KzPoGGzzzQlwj67bkedfeBwaYrGGxBhwQC7c5=s144-p-k-no?authuser=0"
    },
    {
      "title": "Joint Troops Summer Camp at Tebay 2016",
      "href": "https://photos.google.com/share/AF1QipNwhXqov0xGlkP6N8iBXU1KWpVPPS96t-xzdIv30GwAxHp_SfO3MCZbTIxNb_tduQ?key=VFZfY2NqMlJicDI1MjJ2bTFJYk93dHhmZ2YtVFZ3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPuOPBe26t3EbXSLW-Ob83AhCSnppZqt282FZsh-hoKuZGjiKOVXCcg=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Canal Boating - Northamptonshire 2016",
      "href": "https://photos.google.com/share/AF1QipNoa1ziKh9nNdZKuhpwO-1Q71ub1OE4m3YK48fO0t8sodflCkD8fT0OnD7f0vvdGg?key=d0E2VXZxcjBsSlpxNkk0YXQtZVEwV296bmVSSzF3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczP0AnvI7ZOznSIS_StxzjFayDVRkVgrq6zIIhVqxkhE75XMZjZJ0KwZ=s144-p-k-no?authuser=0"
    },
    {
      "title": "Cub Camp 2016",
      "href": "https://photos.google.com/share/AF1QipMH9Z6iAxrFRl5W7O-Ef-GbjKDJcILkZyqJvhSmJ2e_SCDZkIdmX758lgZ9dS4Idg?key=ZVRxV29zQ1FFcW1wYUxQaFdueDctUDdaMXRKWHJ3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNXy-7s37cxOOMApugFZQ8XkbpG0B6Mg0ONuIuJWZvQWHZCJ53rBw_R=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Brecon weekend (DofE practice Hill Walking) 2016",
      "href": "https://photos.google.com/share/AF1QipNMEO5lWi-cKaLw6Hr_OrJCD43UAQufV0kBWxr05FLnABh3z4BuvGYcgipf151NjQ?key=eWJBZWUzSUhqT2FLQlVrWXZtUlUzX2RWaFhsVWZR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNbCdarj14ga10-ktoMVSFVteUSaF4BmEw1JssLR380lgjSNNfizPUM=s144-p-k-no?authuser=0"
    },
    {
      "title": "Snowdonia 2016",
      "href": "https://photos.google.com/share/AF1QipMJMhi30XnTdbt7cDEAlBEKNdMhmjQv6j4bhCbbrmZMYQ3F9MPXGEH7WlunRX5EMg?key=a1pQTXp6Zk9CdmxSX21ySkVFeW5DY3dHa2hDYkln",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPppkvf3mvlu-qXIZ5uyWtdQB8UQMa1GXe-ly--9gNomM0GSZcfBCq3=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Hill Walking - Snowdonia 2016",
      "href": "https://photos.google.com/share/AF1QipO-aOly9fIh3qASoMUubIdEE0CvGteQ6yMwWfMn0fmHtGJVRX6iass2Li0OOdbEFw?key=dXVtOC0zVHA3eW5YQXBzb2VlQU93ZVdySE5ueXF3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczM8PxGhkl8DhA0Ljh3D_t8xFIqDaZEGt6L9RR2abj1f080dmFNzZ57V=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Gower Weekend 2016",
      "href": "https://photos.google.com/share/AF1QipNpsxsEHwIwu5BheWDjVKgLEBJ7RQprRZdd2UyBb-nYEQaZtl0WSWV8fedXmwnC7Q?key=aW5keEVFbURhOXdQeTVBZE5LWXdMYW42RkdyMDN3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNFseqPoQ60fZ5DEyDpov2zCncv2x7TOm4Oiq3E-zqzqgb73wOufRKb=s144-p-k-no?authuser=0"
    },
    {
      "title": "Year 8 APL Training, Derbyshire 2016",
      "href": "https://photos.google.com/share/AF1QipOmLaV7ZoWNc8yJGss0aD5h3bF8p_GMaG9o0nn1cHubbAhQVb0Eo6hGjJUPlhmJXw?key=Y0FEenBiNTNwczg5NkRQRDVXWC14cEpBR2F6Tkln",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczO-q2ECGIzJgWYnXY4HibTJ4hx0_PAE-p6KmdmJP_hwodFql3bhUMIM=s144-p-k-no?authuser=0"
    },
    {
      "title": "2016 Winter Camp",
      "href": "https://photos.google.com/share/AF1QipOdR4zcu8UAuRsxyzSIRDdRJq6NVkQPy-t7_tSHKT-OT6eSjT9yeWUG6W76zYxV9w?key=Umk3bF9TT1RLR0NoYm1oaUFBU09RSVhLWDdSc3J3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOJDeXHSuZJgA6JnZa4eM_1DIO7iPR2dBgZYUrKGSw5dPpmGGqD4gCf=s144-p-k-no?authuser=0"
    },
    {
      "title": "Christmas Camp 2015",
      "href": "https://photos.google.com/share/AF1QipMmOk6YjzbJ0Te7SsnL_ZbJz4sOsUdZiJDzN1zAnQDM4ODUFl4RQbtltByn7wE0kg?key=R09lYlZzanVTTGxOWUswU3hLUDBYdFR0aEM3MHl3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMVLlrBcJw9LS2nfGfyRbzdtYCeFToAEg0dv-PIH6JpGGq7T6UaCzv6=s144-p-k-no?authuser=0"
    },
    {
      "title": "Troop II Bushy Wood 2015",
      "href": "https://photos.google.com/share/AF1QipMVoqgp1nIVpSI9ggJ4sMg1g8YumTx7CPe0kmvBeGOR7dirXvsl0VjHpO3GV4u0pw?key=MjdBV00xcWhHTFZCeS1yM2p6UGdDSDl6WW1hb2x3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNQg7kwSnBMQHGhfCH7dgdVt1px0ICRGxXdQ0QN-lnJVV-vUYWxCPb8=s144-p-k-no?authuser=0"
    },
    {
      "title": "Troop I - Walton Firs 2015",
      "href": "https://photos.google.com/share/AF1QipPCXIv2p_UVI6opaaKZ5ne7zNf8dbDYFRWna5kI2Om06XqVskzdTT64aNcvIQ75zQ?key=RHFqQTFTS3R3MEhVWWVNeUhVT1NfQTVZbkxjTzZn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNbMHe5FP8TPCeBggkd_aT9WfBg73741r0lwpR67oGgijChLbOIU1pm=s144-p-k-no?authuser=0"
    },
    {
      "title": "Cub Camp Downe 2015",
      "href": "https://photos.google.com/share/AF1QipOUd_hrjPKhAHxHJfkKhr2ijZtyHzVrUhVCELFTfCc05kheRwvo8Xe8I8_kNeUHhw?key=VlZyekdzZGg5ZHZWUzRNSGd3dVpSbDBQZXFDdEZ3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczN47-bc5jH1Fica1Jr5JDVtufpJIB9Jra5RlIStpUePGJtHQfnxWIT0=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Yorkshire Dales Weekend 2015",
      "href": "https://photos.google.com/share/AF1QipPUa5tpkpc0L0P28MCevEruabzyAnfu1yTLQOTkw6H3qYu2D52Nxyqa6OczL1pbSw?key=NThkRTJYaG1SOUhkZVJNX2w3blIyMEFmMXBKenF3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMjRiTsI4VurkKqROVwtR0UXzhK1_bmEkarshB5cbHNz9N78Gsb4uNB=s144-p-k-no?authuser=0"
    },
    {
      "title": "2015 Cubs",
      "href": "https://photos.google.com/share/AF1QipMn2gwLuJXzj8IvlWJCycshEqKwR-Zx_MOUo2lwem845Y2vFDXB9W2o28Lf5c9NfA?key=dy1PNFNDeFJvNEZLM1lvZnliRjYxamFMcXYxQkVR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOo8PTj2Goka5AdCk7NsRA57tS369-BeEsOaqesoTjCrJzisUQWZmFn=s144-p-k-no?authuser=0"
    },
    {
      "title": "District Young Leader Training",
      "href": "https://photos.google.com/share/AF1QipNgBoX93W1eIIIiGsg9vIqMCuze1Tc2QGLV8DWHveMBdWa1JRSt-6qXIN9aKt_9Tw?key=ejFVLTZXTnd6eU5EeTV0aFQ0QjhQQW5Oblo3N01B",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPbBkcAGaRIOnCs8POx4Z9FsT4oOxMAFHzbIPkKgPMh2jE5jzp2qmaA=s144-p-k-no?authuser=0"
    },
    {
      "title": "PLs Weekend - Romney Marsh 2015",
      "href": "https://photos.google.com/share/AF1QipNG7-dk_SV6g4bNvexWG_CRdBkLKZVb3QBDsD3hDMxIPTXa_uab4AUx6gVTjdOBSw?key=YTJqQWs2VkdLTDJ0N1RZMjB3UE5hWUotVEgzd2pB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNDcCmuEf4MDqfdKaCyQWflHLjYYhq0IIKDxOCH4s4r33zWd-d6TrBY=s144-p-k-no?authuser=0"
    },
    {
      "title": "Cwmcynwyn Summer Camp 2015",
      "href": "https://photos.google.com/share/AF1QipNzoONBBk8o74ByPdADamosjn_mt6Dl76nhhBp6-FD4i0hgUwxFrjl3-Y6SFie7Vg?key=dTcwNng2Z3ZDYzN0bVlVdWFGd1NLSXBQU2hHZklR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOqbwy6LXMIjHdxq_hoNdDgC2633BpcvjyWgkhxWhu6Nzr61TQnDf_E=s144-p-k-no?authuser=0"
    },
    {
      "title": "Norfolk Water Weekend 2015",
      "href": "https://photos.google.com/share/AF1QipOA_5oRe4kAKQ3IB8kJJGOyfdLiP6QLN4xpFF3VKmVWUzdjvtGytw9CDB1CdvhPGQ?key=M3NkOUpYMlB2dzdpbnZKNDhXV2V5ZUNXcHE3YXZn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMHFxCBg4KUa71aJR1KdWz4d9JyCK-avh7hYaRZvsu4QCAfFBrPgH4O=s144-p-k-no?authuser=0"
    },
    {
      "title": "Norfolk Water Activity Weekend 2014",
      "href": "https://photos.google.com/share/AF1QipMgnabdmFsdGneduFm7wcLhUqRxFvQA3dnOLQ3cKts98euA8SzQT9VaFgj-mij6vA?key=bzNWX0M3MmVsNXdQRkRWZ0c2RjBuS0laV3c2WXRB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMKIS0ZTQOD881zg6gTHZeuCMyErhg9ehq0sR5eNLKEW2avEX1shN5U=s144-p-k-no?authuser=0"
    },
    {
      "title": "Dragon Boating 2015",
      "href": "https://photos.google.com/share/AF1QipPFzpEuQDuX30stx6xrVlLqR6xtnr7ZrKnPWtMV8wHfWXC9YbMVVCJfr6kTBlLtzQ?key=Vm41aE9qRk9QdER2VFE1VzRfbHk3ZWQtalZvTlVB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPUn1AWIEta0Inim_hK6aPvdn6z4qkU-hV5M1ZTzxrO4iJ0Sb3w46KF=s144-p-k-no?authuser=0"
    },
    {
      "title": "Lake District Hill Walking 2015",
      "href": "https://photos.google.com/share/AF1QipMGnik2h9-7u3sxAgrpBGcnxVnbbJaVW7_Y_xM78SalcYqkKfyIH9sDnv6YZKy7MA?key=TmlyY1JkYTFLa0RlMVVfQU92X001bDRrWkFxR0R3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMeW4FqwjM2RtPY8QL5vIvF_1HfZY1HVvzIhZlT1EkYod0FqFNKqM7i=s144-p-k-no?authuser=0"
    },
    {
      "title": "Canal Boating on the Grand Union Canal 2015",
      "href": "https://photos.google.com/share/AF1QipNcqzZwdzR6Y6VQzaAbLnUy0lDWEzcxPxHUSPLTEQWE9tysFpIzAcibAA07jso7Xg?key=cXN6NjN5QUFwZ3JIemFxemZiVUFGaS1fQkg4allB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMySkppKvtpiqJNueUzypm9M7-TGz2hBF-vSdKSxBRWSkvCJpKU3eq9=s144-p-k-no?authuser=0"
    },
    {
      "title": "Snowdonia Expedition 2015",
      "href": "https://photos.google.com/share/AF1QipMYX_k9R5pPMfDjJsvQQQWAai32yB7TRpvKkEr4Vg6_WgNCTG9V1N_69SJT9qOxWg?key=UTBXaTA3ZFhITjJCckhacGMyemY4X1BXakc5c1hn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczO7gtKICMpWljhdqM6pPIXVS0vNeZIofRDXhoX9lSFTq08apNjjMEgS=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Overnight camp at Pinewood 2015",
      "href": "https://photos.google.com/share/AF1QipPNyZz4GrVOc4LeBarRhKQoNuD_lcgI0HmOylqFrhJKwEUXtlz5EfJ1GESEcMqCUw?key=eVBBd2ktTGswc2RLUGpMcHdPNVRUblFNT1E5RWxB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMGaE3G6STRRPg6xxbAEqbvsDSis5UcZq7bBZgCjwAw4E8q2wZUDoAq=s144-p-k-no?authuser=0"
    },
    {
      "title": "APL Training - Derbyshire 2015",
      "href": "https://photos.google.com/share/AF1QipPH6yNNx8LLW8GtMJQhxocNPYaNz8hCM5n1_T4Cfzh6ZL8fEGCO3gsdcjGv_r-m6Q?key=TkF0TG1Iak5qc1d2elBXQ1U4NnlQaXR5ZXQ2R2xR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMiNFexk_osF-WTJaP-T3EZ7n7KFBNOzeHXOiYbMRBza6MXqAdSEZhx=s144-p-k-no?authuser=0"
    },
    {
      "title": "Winter Camp - Youlbury 2015",
      "href": "https://photos.google.com/share/AF1QipOj8DnjzAi8lJuliWVZEaCA-v_FQeukbezbocowWVlPVwxAjpOiWqRsX5wYsQMnhw?key=bmRwXzRvSTV1bjZJa1hvbzNjNl9JN3V0S1VBUllR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOMxY_P9f4m7wannSGdYZMxelLz5VJhvgJo5avGx_MDXUdJGd2Ai4v5=s144-p-k-no?authuser=0"
    },
    {
      "title": "Christmas Camp at Stokes Barn 2014",
      "href": "https://photos.google.com/share/AF1QipPkKcodnF_BsLQWSzdVqJl0aH3daIxcTJCfdJT2LTR3g_AvYEuRTyepDlnzyeHwUA?key=LTc5cDdiSElseEh2UHZua0Q0c3IxT012V2xqLU1B",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPhvliY58-xFkuFXbu6FfNp_x6Vp9jv7M8_A2ZgkITOkE_G2gVdaKjR=s144-p-k-no?authuser=0"
    },
    {
      "title": "Troop I Paccar Activity Weekend 2014",
      "href": "https://photos.google.com/share/AF1QipNCkzzeFt-YKOMuuOtzn4XwYFjSnpPJuacRI6gDUb8fjo26TYax4HqhqZIQMhm97g?key=Ung5dnpSalhzN2xLdVdUcEgxUmlZZ1gxNGdmTXVR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNnvNjouImnrakjptGNA0ouk9VbNr7A9MxCLTBeE50VPr301MDBsGzw=s144-p-k-no?authuser=0"
    },
    {
      "title": "Troop II Activity Weekend to Parkwood 2014",
      "href": "https://photos.google.com/share/AF1QipOt_rMMox4XdY7UGJbtBMf27sCwEeNPE55IzjFDNsY6rzPA4bahbgnlyF2ZDG9sjA?key=NDdob1VLTTB0cWp0MXhUN0tRem16TURDT09yb0ZB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMNSOdrIv3QXSZfKNaloK1q0QxfHxrNaGPO_gRIjT5GyE-VZv68UFoa=s144-p-k-no?authuser=0"
    },
    {
      "title": "Tanzania 3 months later 2014",
      "href": "https://photos.google.com/share/AF1QipOzM0BTRKL6HCC00aV7P5VSIzqDDC-0da1iLR-U5PHE2JYYp9is-RwROaaU-5Bkpg?key=Vm9oVUdpcU9tZ3pGd2JLR2NKVGd5Y0lMdHgxd2JB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOpFEN1CjPOtjhb5hyosEfUswfQFJRIpVopPZp-I03hvoaqAGnhM91D=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Weekend to llam, Derbyshire 2014",
      "href": "https://photos.google.com/share/AF1QipMYkfZb5yDRPOD45O_qpPHtcK9__Oi4m7Qp0-dFuPOT3rCClCpKhWYxkLsg-8US_g?key=RV9yZ1dXdFQ0VWg4TWVmckNkS0JFQm5VRm5rR293",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPCMd6Gzs-yP8R7bPuqEUVYZrAI2C5Lizm6VTjJBqB40bGCnQYnNFCJ=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Snowdonia Hill Walking 2014",
      "href": "https://photos.google.com/share/AF1QipNJOFNPKl9HD7Go1H-3PirIO08CgTEX-f9xseFK_yMI8z3_-GGohxAiTuSc3R6GNw?key=R3RpX0VQSEZVQzJ3X19VUTRTWkZ2STM5MUROUEl3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMbbV2PmXnyXXKWbI8cRqX0QHWiLzexJKS_Fnz_tMjw9jRMF772s-MV=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer trip to Hungary 2014",
      "href": "https://photos.google.com/share/AF1QipPnYxPO-mk6A_zg0UDm7y16AfuEhC1IhvAtbriMqAET6PI5pQgH5dGPkqZvVVbIBQ?key=dmY5N090dnBFUnQ3eXBvVTBOX3lIZEJxdHQ0MHBR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczM0t8hg6WlgZx6g0o55aB2Ccz7W2r9Czopsb33DrLaTyjIEbwWgFKLY=s144-p-k-no?authuser=0"
    },
    {
      "title": "Pl's Weekend - Canal Boating on the Grand Union 2014",
      "href": "https://photos.google.com/share/AF1QipPKqT4Hq15ZEICzx0VteVb26gUswye1rQjn1UZINZFADYf-rVegQNJS7PEHcfzB5A?key=WUphbnR6eVhNQ0l2cFhaS0dfWW14M2w5WlBqQTRB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMcCmZdiETpvH4RMGOdWPFe2Hz_x8Msjrti6R2pp45EtcvKZ6j6DHb6=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Tanzania Expedition, Summer 2014",
      "href": "https://photos.google.com/share/AF1QipNEzEeUuZsL86fuJEXdOEnJB_G7h2Pxh70KmrH1TLHJDtDLfTjqFJ_pdCX9-kTi8A?key=aFJ1dmpuMUF2ZzM2cTNoY2xTUnFUS081ZC1ZSHh3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNhbXXWCO6rZ4hIJpJX6dwv7jatt707HYUaNKEjF2T6OKrHo2iQylDi=s144-p-k-no?authuser=0"
    },
    {
      "title": "Summer Camp Bryn Gwian 2014",
      "href": "https://photos.google.com/share/AF1QipPABRAJEz0pTY4idSowP37HSilPPI1zDmiIOQehQyodTuB6yeA81iy0EVMYtwe5Ww?key=SFh4bmZ0RXFvLUdDNnNucFAyT05TSi1mc0JHOXdR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOe9ZiPsLoFNRdt7SSLnzhfUh4aVo3AQWQwWVyI_FyMMNOgOUx0qAW9=s144-p-k-no?authuser=0"
    },
    {
      "title": "Cubs Mystery Weekend 2024",
      "href": "https://photos.google.com/share/AF1QipM1V2tkRsRMzy55deodwS-ibfhQnb9wEtFKf-eME7BT8-OnY8rqHdBA23she6F7sg?key=bWdzRk9kaTk0bEtZNVk3UUZIb0xfSjdEV3I2a2Zn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOE9MbZ3nlBa7WqE-rR_sMF2Ycp9t2oPTTVxfYXGeWH3aXfd_8CGLov=s144-p-k-no?authuser=0"
    },
    {
      "title": "Dragon Boat Racing 2014",
      "href": "https://photos.google.com/share/AF1QipPS6xFBu9kiTp3ElMvUWBm6xGkF1o6F-ZLNVh3z_nGAtJmcDjOo-OCxXudJibp0ZQ?key=R3FaREZqWk00ZEdlclNuUHItVncwYmUwaVVxcnh3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNfXgLFXOmxGJl06dfBCPpmrE-BNe0tdsHK63yZoE4YNtFa2Vcp_EXY=s144-p-k-no?authuser=0"
    },
    {
      "title": "Lake District Hill Walking 2014",
      "href": "https://photos.google.com/share/AF1QipNqVxj314l0nKKLn0nWayMyJUAJNDlz_5FA9EhPHeE3SYTresiuxZLiAwsEBB0IFQ?key=c0JQUjIzTW53Z3c3dVRUZWdpWE8wRFc3WTBfS2RR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPDIAScCIrDqaWlwJxuHOCujV5POLY4_CTJWf0EZ1P6OnjzkPL3hSTG=s144-p-k-no?authuser=0"
    },
    {
      "title": "Snowdonia Expedition 2014",
      "href": "https://photos.google.com/share/AF1QipNxdn7BEJ-z7thu1ZXKxJ5bA1-4vNEo7R6xyV_OqqAuRp4Dw17D2FBHS9_e2_ncMA?key=M1FsTFFGMXhDOTVQQ1d2Nkh1M1BZODlVcnJQZFN3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOnSu0bHonZwwXXwCxMZmBXXjOTI7LBjn7V-vpRjfdHjgY9lGMnyxBH=s144-p-k-no?authuser=0"
    },
    {
      "title": "Caving in the Mendips 2014",
      "href": "https://photos.google.com/share/AF1QipNZulr4sNSbjRmfLTCC33urpXBtrn7ZNx5VEn6lyI8AmTKTWL9wGWf97-FxUKBb7g?key=MmczZGcwMnJhSV9hUTNLZk52ZHB2eXN1LUh5UGtR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczN8hLEs7uVEwkxAvZXnLP5SqzkKGe8uehc36cE9sT9mYbrXhLxPU9IS=s144-p-k-no?authuser=0"
    },
    {
      "title": "Round Snowdon Charity Bike Ride 2014",
      "href": "https://photos.google.com/share/AF1QipNkWaPZquIi0upo9Z5tCDk2sGkEH8QUY0cFXoVD6Ahxkn_AK2iTI9LM3hb_lbaJiw?key=V1picUd6cE41bGdfUFJJQl9mdld1b3AxZmtLblFn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczM2Ou9WDwQSLOVGNi38LJxm6eCLaRfH69YAr9hU-bHxGU6SH0kCzEQI=s144-p-k-no?authuser=0"
    },
    {
      "title": "Winter Camp 2014",
      "href": "https://photos.google.com/share/AF1QipPIE4Zw3q4Ge4CrsWtiOV-LuOMoWNuXkkfNfv8YeYz9OrJqbJR3FAZrZUdCcbQ2ew?key=bE1NdTZuYUs3c0kzXzhEeHQzVnBKSXIzdGVlU3pn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOTzoUxcSTF-DaaSp4oSl-tVlyPAsd59gRtaTvTqxFaebwRzQEwYumZ=s144-p-k-no?authuser=0"
    },
    {
      "title": "Christmas Camp - Chellington 2013",
      "href": "https://photos.google.com/share/AF1QipN0IpNdby98CyiVIM6EbByzirVwlUXAp3gDzHigUWsGCpJTghC4zqGZLc87ZAxw-g?key=Z1A5WEtPU1o1Y19lRDZXRjFfZF84aUk0WmN3aThn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPd7RspBYzfLEExQrj-y8ZEQM5wzng9FH-ZkH02pLwvTKs-GFuR09NR=s144-p-k-no?authuser=0"
    },
    {
      "title": "Troop I Activity Weekend - Downe 2013",
      "href": "https://photos.google.com/share/AF1QipP8tD9jEcoTc69ab61fp5UHOoQVkyQB39Xsu2MBHyozFCiK5rpMFqfftOIf__4Nww?key=ckRWUW5jMXN1c1gya2luM0tFZF9pX3U3X2k5RlB3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMpy3PS9n5k23BLoZhrvb13ilh-23ghto6BmELVvGGUPMVhBcrUdGkO=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorers Snowdonia Hill Walking 2013",
      "href": "https://photos.google.com/share/AF1QipMer7FsMSvYut_kq7xqorNlcz4-NfoIfk4H0s4RdwVHo5fE1azSODJfhONSIDmU5w?key=YjNjUlpOamRYVDA5VUFZN2lkMnpnY2plLU12MjdR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMBKA8hGitVaPUPHoh-2ysYEsuaxiM3HOur_MOyki-T7O1iioRdakHH=s144-p-k-no?authuser=0"
    },
    {
      "title": "Tanzania Expedition selection weekend 2013",
      "href": "https://photos.google.com/share/AF1QipO5EUnFEhLDb0N1aWeFZIgnP-MHUuX6bWgr-ZEJI8h1L9EXm4vN_qz0kywE5gsvRw?key=c2FUTXppNTk3VU9VdGxMQ3BBei0yZ0NOcFBrM0Nn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczP9l0enMGwDTa6KdtQ-5C7LhOtEWtuFfs9reQJx4MykVSu3yFJM8R46=s144-p-k-no?authuser=0"
    },
    {
      "title": "PLs training weekend - Isle of Wight 2013",
      "href": "https://photos.google.com/share/AF1QipPdnQbARy3MxZlItChfyMLnhoDK1n_k3077Uky4tvf6KJg3hsp5xi9y_LQwP_iSXA?key=NmdyTkgwQ1N6U29Vdzc4ZUtLS0VzQ1dXSk5VSDhR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOIBv2DlRj8H17jfBAh1WL60J6M6fsaXFQaBBLvQobAi_uvKJqMy2GN=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorers Coast to coast 2013",
      "href": "https://photos.google.com/share/AF1QipMoVeX6TeNSkD5Y2p_NLm4dzCo6HCyTt_5pzt8VONro3BV28x319nLPeYSoLf9aig?key=dFl1b3gwNVBJbDlIT0xRenplNFlKcGhnMnV4WGhn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczP3mk8mwMVIaXfnJ5GRFJgyLIKlaLxOaxPDNXSuU_LwhSQlck_q5Txx=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorers Ennerdale Base Camp 2013",
      "href": "https://photos.google.com/share/AF1QipOzpax56Aq2N2jMTk-_EI8sGuKH2ZO8AyO2GjZDc8M-_CtkjCDY2VQEMLCiwhZ_Fw?key=UHRuWXlVWFBqRldkdXBYZnVCb1ZsbTVBN0VnNTlR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMs2NbzeE9ac9rs-IHljCMBSM9I6dwmHFn73LydpnaK7u_H9Ea8n6N8=s144-p-k-no?authuser=0"
    },
    {
      "title": "Summer Camp The Sheet 2013",
      "href": "https://photos.google.com/share/AF1QipNA5dF1hEkPu19YHZk6hCQEvlX_qgtnc_g9uPFRNmas3lt-yFuNNllnrWFb4RFPBQ?key=NDlWWUphd1VISF9TVERyRzE3WkJnendmRVdQeFBB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOLP3zMrIe44bAZkVR4dRVaGg0ZCYyyWQ0cocXFfKkqlqKelYGxwJ1k=s144-p-k-no?authuser=0"
    },
    {
      "title": "Norfolk - Water Activities & D oF E Bronze Expeditions 2013",
      "href": "https://photos.google.com/share/AF1QipMVCPZGbxYyyX837eguxR06MpFe34WTe6rgCLMyxiYB-xIRMc_cm0vYMDSVlu05kw?key=MGtybnVlNWFxeERlZUc0TzdpNkpWZG5GbHVyNzFn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczONllZNIhvD3jKB6XABU_9pbRBb--HGOIOUxXfhTePmd7GGwstVM3Ax=s144-p-k-no?authuser=0"
    },
    {
      "title": "Lake District Hill Walking & D of E Practice 2013",
      "href": "https://photos.google.com/share/AF1QipNfktWDoZKZNTG8l__o2TNGpmRvlVcynOexDdCLkHwDMivAQTj3k-1dS9LjcQE7uA?key=eFlhWXJHS2FZUVpNRzdfOU5mVW4yWUxUVjlaSUpR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMkKGvo0OnxonGeqLxSJ4yKfKfX0fnpucaB3IENxgDpEjCYAF7FFcQl=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorers Meetings 2013",
      "href": "https://photos.google.com/share/AF1QipO34o4rs0CJ9mhuQ_kYmls3QdTfXAPH5jPwPOyDjwpD0EBPy73xCPdDV3ivQd4K9Q?key=aXROcTR5Y1oxSmR2TzVkVzZMc3lFRURCdTJNZzBB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOUd4woFkqPt6P1048u0aj5owCJJ6G0h5zoDcf1X1DUlEzuB3a24wVe=s144-p-k-no?authuser=0"
    },
    {
      "title": "Snowdonia 2013",
      "href": "https://photos.google.com/share/AF1QipO7Fs7TIc7UPA0Maz-TuA8Przxh8iLKjU2mjgRERMqlVP2QWacRMWtkeFNxOUKF6Q?key=T196R1JobTNPbjU1QVkycTFqLU5BdGJGZ0UxMThn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPXRXA7eLBqTDV1d4YsxeVdghK-pyDV9YBqTyNh_fIx-NIcNUwT74nG=s144-p-k-no?authuser=0"
    },
    {
      "title": "Caving in Somerset 2013",
      "href": "https://photos.google.com/share/AF1QipONbd3reCRLLM9pYJWigC_gJ2YlI_MktCcruzBokhK_jqDBmYbLgr1yCNGJmpHPlw?key=SXhPTlUyeVMxRGlKM3ZGYTdoZlQ5S1psMl9PTTB3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOcy3cA23T9ZSVPMoNTwizKr8mo_7CYH8xTIR9GfNq62BtmH5_OHXVd=s144-p-k-no?authuser=0"
    },
    {
      "title": "Snowdon Charity Bike Ride 2013",
      "href": "https://photos.google.com/share/AF1QipNsmwdXaNP6kREVE9NxqHcG0giE6aq5RilI6NXXaw4ieUu5XMUlEexzWLD-zFKy9w?key=QmFIaDFvcmgxMzR3eUNHVHFVRGhxS04wckxQeWNB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNiMzIrhOU_MJK0yRFRfZG9V9mXELhSmDkpKT0H8d1GdLuyVJUWnUdM=s144-p-k-no?authuser=0"
    },
    {
      "title": "Derbyshire 2013",
      "href": "https://photos.google.com/share/AF1QipPJa8Hnz0sjf0wf3iAXI5G8LzWP8DqGJ0xFZOhp09rmvo4qk33rWNnV2yur9xnbJQ?key=VS1ZSzNmekFyY25GTkhLX0Vnczd5S01sS2ZaSEln",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOj6SsltTygMZ8vhA4ngykChWid3NVAIVRVWUt10OF2l6CqlGeS7DPo=s144-p-k-no?authuser=0"
    },
    {
      "title": "Winter Camp at Paccar 2013",
      "href": "https://photos.google.com/share/AF1QipP5Fzk0kkp4Yzizdj81GkHchFwrS75uGNlj_MTTp1i1Du-BOqtMiF-KS4hisykLBg?key=ZXpjclEtd1FldWJpdmpmanUwM3FzT193VlptdndR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNnvNVI6Zbuwj3vKOOuByU5yWbwI4sed7Kvyawpw4M0x9W4cwHhgslg=s144-p-k-no?authuser=0"
    },
    {
      "title": "Christmas Camp 2012",
      "href": "https://photos.google.com/share/AF1QipOfh-WMsuEWRcOEfBkLiNHoPL13sD3rGcV6A0eJwSv7cI5886UHwZaNC3qCa1J2zg?key=LW51T3FWTjRrTDNBRkFQNDdJM19QSURYcENWOUVB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczN5r7Sf4a2CNMC2qEwARq6eojrukxT0Mx1DCDfcNwaltlaY9W5sdgkf=s144-p-k-no?authuser=0"
    },
    {
      "title": "Troop I - Belchamps Activity 2012",
      "href": "https://photos.google.com/share/AF1QipO21q4nyswvAy_xNaLhLXJpPMNq_GEdTyoHLN39RsPl8_hyNAZx5CbKEOh-x0gKLg?key=ci1zNlh4eFlSN0RMd3VDbE1ueHBVN0s2RktQcHh3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOBzWpiDBihDnGJtl7VW85JYWRbtfG3su36oRZh4T1qDjnaJYwDnap3=s144-p-k-no?authuser=0"
    },
    {
      "title": "Troop II - Bushy Wood Activity Weekend 2012",
      "href": "https://photos.google.com/share/AF1QipOPN1EXzDe8JcodFIdsVTXg4ITfUJr2tDMIU7-e27L_aszqA1dTz1DJ-H6eybj4gA?key=WEo2cFhJZ1cxZXp2cFd1WmcwUnpLdmMzSUxCdU93",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNGVcoGjyV11XTpW9RyzdG4sL_2o9MjBNH5OJr-1dz7IJ9XHq2faS9e=s144-p-k-no?authuser=0"
    },
    {
      "title": "PLs Weekend - Romney Marsh 2012",
      "href": "https://photos.google.com/share/AF1QipMeg4yBIHcFHR02ZTzeKH3w5BeOzk-ANjO2gyByy7boY5mkjOFPS6SWYdVBKjydrg?key=WGI1Z0lpYnZsekpaZFV2QWV3TExBeHFIcC10WlZR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPgu1Z3hoM9wXF1ukETgy5M3Euk8DWxIInxcZIsGoPQ_finS0rtG-sb=s144-p-k-no?authuser=0"
    },
    {
      "title": "Lake District Hill Walking August 2012",
      "href": "https://photos.google.com/share/AF1QipNsp6QPdShpx-YTDmoqYOxDWkPfdvxqSN-n5tWEX7VAYqwXQHorzQHh0KFwjOuURA?key=TTc3VDh1VzNKd1JqdGpOVlprUUtzZUZQc2VWOHVB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczO3vV9VlSVh1eTGyXAsJQ00af9-lUnh0F3KTm-rJYinyEFAxyWRqUVi=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorers Snowdonia Scrambling 2012",
      "href": "https://photos.google.com/share/AF1QipN9Y28LYkfC21RPvYvN5OUrv85wfFRJCh25DxeL6_wOs0gjQGsl2lhdBjrCr7Zv7Q?key=SjFrRUkxSmFvcy11Z19lVWl4eUZncHRYLVdYMTFn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPyjgd3a5Z5H9t1PS-c7Q8qeYVcWTPJf4oMByONngVwDWlOm0xtkEqj=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorers Summer Trip 2012",
      "href": "https://photos.google.com/share/AF1QipMVeeo8RdZHfawbrVd8HvwRLaOBiae05tCeEYbx5DMrwqEBUcaCFQanizHvIXGTiw?key=RHBPaXVubEVSdHh0OERaQ3U5TVNZMlljWUp2NHB3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOMvmVZQ09ukB0e1VGVOPKqKbUqZg9gicVV9FCc6tJUwSJ2y52vcF64=s144-p-k-no?authuser=0"
    },
    {
      "title": "New Scout HQ 2012",
      "href": "https://photos.google.com/share/AF1QipNZyWp-742_kaUjYaDyhoU1qKh2FRPi0swQ9CC5bLrxz1vssqzj9RNK4VL8-TriVA?key=a0pKNmpBVlVmSU9jWFktTFN0Xy1xU3dkWi03VURn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPpZB4JIyuYKImRI4pyjiMLSgTDcYZmJLjE-I7cN22Yb4WgTXWkdnj7=s144-p-k-no?authuser=0"
    },
    {
      "title": "Norfolk Water Activities 2012",
      "href": "https://photos.google.com/share/AF1QipMZ6UTC11DMsOuDoIvaAJBlJ-EgxkLpK12LDCT_jIKmPPz2irXZybu6cUX3nm7mNA?key=WTBrOTVXbkk0UWlXN2M3ZmsyZ2JoaVJaZm5EU3BR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPUxqmhLdv4Sjl5dZThlBKGIWpANhsBCpA4BVSaBlRhXQNmdku_lWKH=s144-p-k-no?authuser=0"
    },
    {
      "title": "Survival Skills 2012",
      "href": "https://photos.google.com/share/AF1QipM5IjoRMEA-x85GiPwXRN8ukzbyk0oLTGkGHMQnhVPosgJjNA3wp47uTEpqy15Ccw?key=eUpWOU9UZUxxR1NtVGhXbHU4VGVGMmNadC1SMC1n",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPJxXnJ0obSyemLNXnZ5q47LJH6TMsVQ577-TQIS7Z7pPi5z0-TC2Oi=s144-p-k-no?authuser=0"
    },
    {
      "title": "Snowdonia 2012",
      "href": "https://photos.google.com/share/AF1QipPegViHb98ZxT17bHx3xqrz3LzFMJ9qjDTS5-XonXdN2u62tGwg-9tV9Rg3UcBG8A?key=VUw3bjBxNEFkYVlvenRCZ2F1UmNBeGtKZk83eW53",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNuWn2XIT92WmtkUKSdY9Kn1FJzTDKFSBdCi_CAHZhY8mAO31JZl-4X=s144-p-k-no?authuser=0"
    },
    {
      "title": "Broadstone Activity Weekend, March 2012",
      "href": "https://photos.google.com/share/AF1QipNr5M_dd60eh8Yx3fxB-AO0zwc0S7NybNUca2h9FNy1PN9Pb2T7oYXQiBRHAPL4qQ?key=NVRITkh1UW00X25DM1BPRlJCdkI4RXNlRGdlTmVn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMUAjgAlootAfOpBRpl3S4yhg3h3D7aUqGSUnVzXDqdfQ3b6mPIocOy=s144-p-k-no?authuser=0"
    },
    {
      "title": "New Patrol Tables taking shape",
      "href": "https://photos.google.com/share/AF1QipPR2UzmwhSvDR1YcfaUKhkK_FQY5qATCMIMHYBqVT2NzbvwC9PsvTCF4MAbVbeAgA?key=emtEX1ktellFekt5TEdCSVJxeHBhVG9hdFRRUHpB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPL_zFpGu2HobVQQg_6xlqgjDPGiGQodi8mOn5o6WWRVm_EGfqwZ94F=s144-p-k-no?authuser=0"
    },
    {
      "title": "Snowdon Charity Bike Ride 2012",
      "href": "https://photos.google.com/share/AF1QipMgFeeaTJG4VDWoaywV2OKHeR9gKX4MjnwwxgnTXsx-w1f8f--CS0NgHb2M_eYcwg?key=VzFKT0NSdEhqc2pRTkN6ZlE5eWxzbl8wWnFGMUl3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPvPgyoxmVVuzfYnJgzAoYKN7moDaInU26sOcbLskNtyM0dYABvvvYH=s144-p-k-no?authuser=0"
    },
    {
      "title": "Older Scout Derbyshire 2012",
      "href": "https://photos.google.com/share/AF1QipP-m9Ui7703eRKa9SjSac7b5BJYLZ8d0gQ_YkKlBAcbGUmlzw198lB1gVxGAKI7Bg?key=YnBTUTN3MXYzX1pDUVRsODhweUZFU0UyYTZkclJ3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPr5PulSZxaarBz9xFslM_yFLQDtIZ_LMk1HWg9CSkt4RGE8WelWQiN=s144-p-k-no?authuser=0"
    },
    {
      "title": "Year 8 Training Derbyshire 2012",
      "href": "https://photos.google.com/share/AF1QipPjnJnT80sOOMyrdLzNndJhh4FvB6WDBlV2pPNHNUMuy7ftXenPum0jWFDlfwRxQQ?key=QVVMY3ViVUFETTNmQWh0WW8xVU9wbV9tVFh2ajRn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPD-RzdGDZbhj9iY-Tj-Iq2Bo9ENcQGKjcdpz-rVU8TdQCXHbJ_e7e3=s144-p-k-no?authuser=0"
    },
    {
      "title": "Woolhanger Summer Camp 2012",
      "href": "https://photos.google.com/share/AF1QipOtgAuuKxI-90d40eNq5ytwXRsgxBeK0QbRUUpWrj030JJYxEf8kybTxSeEvmdx_w?key=QzgySlRpX05FanhHQ2dwYWFRak92ZVY3MW85Slhn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczObt7_FHtDH4U1xO7dHoPVyOQJkisf23Kz1-vFG1Rdu5he_bQfNyk4i=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorers Yorkshire Dales 2012",
      "href": "https://photos.google.com/share/AF1QipNT0GPwlD7Zj4DFEj37GNUj25yoiacPybIXcg4-OB9gpQsxHZZT2dJI7N4mR1mlcA?key=eS0wSEJqczUtNTBzcGJyRDBpSy1JNzZyYnFiMHNn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPF2ipeBPq6OLyJrFJL8k4qvCvR6KZaWK8MWUddq204afrmq3wWMcmt=s144-p-k-no?authuser=0"
    },
    {
      "title": "Christmas Camp 2011",
      "href": "https://photos.google.com/share/AF1QipMFZuwOjzSm8eF9NeRh7O04Ntx7TLksPcjeFXwCCn5dJLqz-qZaSaLJlJxAhXRn8Q?key=TGotcGM1SEtSSGF1UzFUT1B4UHhVX1B3SWRWTm1n",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPL94gm31NdtF8ILrBcBr823ZCdS63_HmNcxvN0MXx31Zz_2yIfkqLL=s144-p-k-no?authuser=0"
    },
    {
      "title": "Argentina Expedition 2011",
      "href": "https://photos.google.com/share/AF1QipPBSuSp-7sqlB0y4Dd3DCNU4bN14-GhPbQqlCi-ITB_8BJMscM9pHm2DMZ8Lana1w?key=WWZpVTYySWxvMXZtVzNFVkdNNWdubnNsMUc2a1VR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMAPhvRwJbCAMoVKVAWzBEgC2XHxfLc92CGZjgtDL8mCJGh6uk0l8_1=s144-p-k-no?authuser=0"
    },
    {
      "title": "Caving Somerset 2011",
      "href": "https://photos.google.com/share/AF1QipOHm96kk82x2gumbGZe5IEvWdgUbPr17x8oMMQBGqWLJC_w9w0tvocHMabhem8c0g?key=cnc5dExPeDV0ZXBFZ3hUU0dJN25lN0VxcUJxVmZB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMiycc3DRi5ssjYvEh0sSS_tQe1vYZaIcsd7NJYp-Ix0iSyBoGYVW5k=s144-p-k-no?authuser=0"
    },
    {
      "title": "Investiture Evening 2011",
      "href": "https://photos.google.com/share/AF1QipMAvcSMEHk-TGLex5U9grdKBTgGfYakdvs7khuTMKv40ciXqUGtWq4O-55uO4znUA?key=cGRVbmtHbmd1SDlhWS1QUk13ODctRjlEZDYyZGVn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczO8GqvTHiIV19yZ-yzAubLG5_P_BYJhb-5emQp_JSQnuxTzrc7d7AP1=s144-p-k-no?authuser=0"
    },
    {
      "title": "Remembrance Day 2011",
      "href": "https://photos.google.com/share/AF1QipOgLJ7RBs2Z8_V54CVimbjjjYql0WCUs3sEcBcKNCrSX9jeEG25mQhN4cm9F7E9_Q?key=YUlZZU51UEI3YlJpRHlKSFhYeEx5ZEZ3azh5TUZ3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNETaO76rPBCAIkgd4TCM-S3ERKo9y8DUfJ81FgVQ7EA23_bH1PT4M4=s144-p-k-no?authuser=0"
    },
    {
      "title": "Waylands Weekend October 2011",
      "href": "https://photos.google.com/share/AF1QipPG9F2U1FaQvtTga9hstVQYfjhqvCxtGS0TqiFsHVblDE2ja4SuutopN8RxWgfQ6A?key=c1RDeElmZDRLZ3NVUnR0cnlOMDgtdGRCWlFJR2NB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPzhBso1nHy-KL5pj1IgmX7uYujhw4QZLIPl5eU1sN04PnpRe1EKe6D=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorers Trek Cart Racing 2011",
      "href": "https://photos.google.com/share/AF1QipMF8a3P5s718DTBEQDKT5G2ffo1CKDpgeyiTUbR7AEK0-eUJh5cr_Et-N9rIiFbeQ?key=UFZPbkdidFJnTzc5bVg5aGdKT2lhWlhDbWNScm13",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNThlASsYNRbr4TfUnaJpQl7s_AkINZ5Nymg3rlGZd7qqBsYSTPZCHE=s144-p-k-no?authuser=0"
    },
    {
      "title": "Expedition Weekend Sussex 2011",
      "href": "https://photos.google.com/share/AF1QipPn3f0wlBUVRNdFbPy0Mbetm4SDe8OPeg7Pdvwtm3OM7eCx9YEZhpIoSf_kvlBPKw?key=a1p2WWtTcEprb01xMmZqWTAwalRjSERHYnR5bHRR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMREGKO8jFaP0t8Haas1p1EISgD1ncl4qMHfSNvQFRYHChBrbHaY8LK=s144-p-k-no?authuser=0"
    },
    {
      "title": "PLs planning weekend 2011",
      "href": "https://photos.google.com/share/AF1QipOZ2M6sU_LDn1DPBQxF7LrfjX_Pk7-1iX4LyMfPohgAvBkTUqTAuDO5YFNfD4fYbA?key=OGJXdmVhOE5pOWNHcWt3ZElHLVhXZk5lMUsxaHpR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczO_4UJooyhNK8PCwbUh-_XaSfjk2bL-BIlbHfzSC9DJnWpPKAubofPH=s144-p-k-no?authuser=0"
    },
    {
      "title": "Lake District Hill Walking & Expedition Training",
      "href": "https://photos.google.com/share/AF1QipPzN9rKu6nOs1v0ruckp-evxwo8M8OEGcrI7YElx0eqEASl3DYoGxk8Deu3w7gKZw?key=d3BPQWhWa0JlUFhHUUtIR1ZSWktTUGJUMVptaWtR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPG3UNgNzklPZP40AAWIc5vOTzdi2fx4vd0wNLffCR3isPalLdpjVI4=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer Hill Walking in Knoydart & Loch Quoich",
      "href": "https://photos.google.com/share/AF1QipOFZ5SlJAu8iTCqfBQfMy36-9KbPbs9eTjqudS3P6wLDC5aXma8ephkrZamPuZDjg?key=ekVxYXo2clZtSHRIYzdxLVhWRUR2cGxwYVptZG9n",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOkmf6sVcZQeLFrmlhtyxV8X7iTVs808T1eXf6NxGvg4gQdCqH-dTMO=s144-p-k-no?authuser=0"
    },
    {
      "title": "Summer Camp Tebay 2011",
      "href": "https://photos.google.com/share/AF1QipOk1GoX5WD5Psis_J7guAoCXqFM45iIHryAHS6IeSy0YvI2SHjMN_z82U5cX8MbbA?key=QUNiSlM2V25XWTFQczRaeHlHZllFVlYyVWJzRjhB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPm590ZHlCbXL2d9KzGc3XIi_TE07SHfxfsONbWvKfp8fkUepaOqpuB=s144-p-k-no?authuser=0"
    },
    {
      "title": "Founders Day 2011",
      "href": "https://photos.google.com/share/AF1QipMO8C2FMSlj40LI8QowdVV2SKkr9_nLTpdPzjy3jmBl2gVup-ds-oJr9ufkUkKH_g?key=RTVzOF9Db3pyNHRlczVEWTA5MUJFNmlFMlFGZkh3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNA4TCLwFcUuLELxhuLXR8gupLq1nScUY-vB5wHUyBvReVeo44RhQlg=s144-p-k-no?authuser=0"
    },
    {
      "title": "Frylands Wood Weekend 2011",
      "href": "https://photos.google.com/share/AF1QipOxToD5qoB-7c69QOskWRxwSqR-viatY_4WIydjfm6RcS1_ZZyIrhcIYw2uBd8q7A?key=SXI5ZFhaVi1OdGpzdExoUW9EbWJWMlJpb3REemhR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOwFaDkDhUVRtlpxSNmO9KJv_cLwRaJmRD6x-ndCTXVxRGrNe3EGd7S=s144-p-k-no?authuser=0"
    },
    {
      "title": "Snowdonia 2011",
      "href": "https://photos.google.com/share/AF1QipN3MswW11pMjNYaEWm5LN_GmGA4xUg2yBADFitK7h6c4I95DPqWumQ7cqTacugCVw?key=SEk2WnZMbWlLeWdYaDJTSkE4UzNtdy15Y0xEdmhB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNHVx8JdCTHQg-rFXwE2ya9rbXDgANTPgFJ2eUtsqPMWXa7oRWJ1v64=s144-p-k-no?authuser=0"
    },
    {
      "title": "PLs Derbyshire 2011",
      "href": "https://photos.google.com/share/AF1QipNMLfL46ZENFaah6U39bBjRqgkCuMEp4M10airj92lYnlDoESpczgVbMwz_Lbcj3Q?key=UHU5d2QyR3pCbjB1OGZDaXZ2RUpISGpOWXFpUW1n",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOD0bQn8XXUz6KX7Q40zvbRN91FmEcEPRe6XTamIt_9AKLoGH5yL7T6=s144-p-k-no?authuser=0"
    },
    {
      "title": "Explorer's Bruges 2011",
      "href": "https://photos.google.com/share/AF1QipNHYJCJeoQuKP7c6wsePHXO40fmDqbys7pu1MqX2zhyvftRBpexsji2GrM0Scb6nQ?key=VEI0aG4wVHZBVWgwd2s5SGl4S0lGSE90cWlMX3Jn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPYr69rOigOL9ne5ytTw83VdeNGeGUj7-5QE7JNeGXHR27heSdnXLig=s144-p-k-no?authuser=0"
    },
    {
      "title": "Year 8 Derbyshire 2011",
      "href": "https://photos.google.com/share/AF1QipOUCX4hlZwncWaj4xDZ7xU-jRTP9Z0dmnnY5dN-uRcSpuVVrh387EnjrwKcM8Iseg?key=QVJDekI5Wk9lN3FiSzZIU1JabDFEUWZNeWtfYndn",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczOljjZrZwQzSaLXDr6LdiG-O7s6NxiAnBdnQvuS6GaFQ0Alv3AuZuvF=s144-p-k-no?authuser=0"
    },
    {
      "title": "1990s",
      "href": "https://photos.google.com/share/AF1QipO2WQ8LQZJXzR3IrOWn66BedU3Hnh3p3whFRBbvEm-rPd9OMkjHxkYVFbAJ2mGEjw?key=SFdRa1N4dlUtSG1NSW1TV0JNckptTHlpQnc2RW13",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPvqevclabVKRhko7EWtCM9sF4-eVIa5cfFsRXul0F1Y2CcFxWZ0Wyy=s144-p-k-no?authuser=0"
    },
    {
      "title": "1980s",
      "href": "https://photos.google.com/share/AF1QipPgUpNagEfpeq9mjV98JvPo33u9kDw0ipHpWGbI8gO0DZOaD2owDSyWVuObZt5-ig?key=Qk5UUnc1V0RhZ19FcmdZZGJwbGNIdGx0ZURXTzhB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczO7LEOKved_SpY-dSUy9_aLXuTV4RRyiQDUJx-cm-W-AH_5LFClKhCG=s144-p-k-no?authuser=0"
    }
  ]; // <-- replace [] with contents of albums-export-3.json

  // ─────────────────────────────────────────────────────────────────────────
  if (!ALBUMS.length) { console.error('❌ Paste the album list first!'); return; }

  // Ask user to pick the public/images/albums/ folder
  let dir;
  try {
    dir = await window.showDirectoryPicker({ mode: 'readwrite' });
  } catch(e) {
    console.error('❌ Folder picker cancelled or not supported:', e.message);
    return;
  }
  console.log(`📁 Saving to: ${dir.name}`);

  function slugify(title) {
    return title.toLowerCase()
      .replace(/['']/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

  function bigUrl(coverUrl) {
    // Replace any size suffix (=s24-..., =w400, etc.) with =w800
    return coverUrl.replace(/=[swh]\d+[^"]*$/, '=w800');
  }

  let saved = 0, skipped = 0, failed = 0;

  for (let i = 0; i < ALBUMS.length; i++) {
    const album = ALBUMS[i];
    if (!album.coverUrl) { skipped++; continue; }

    const slug = slugify(album.title);
    const filename = `${slug}.jpg`;

    // Check if file already exists
    try {
      await dir.getFileHandle(filename);
      console.log(`[${i+1}/${ALBUMS.length}] skip (exists): ${filename}`);
      skipped++;
      continue;
    } catch {}

    const url = bigUrl(album.coverUrl);
    try {
      const res = await fetch(url, { credentials: 'include' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const blob = await res.blob();
      if (blob.size < 5000) throw new Error(`Suspiciously small (${blob.size} bytes) — likely an error response`);
      const fh = await dir.getFileHandle(filename, { create: true });
      const w = await fh.createWritable();
      await w.write(blob);
      await w.close();
      console.log(`[${i+1}/${ALBUMS.length}] ✅ ${filename} (${Math.round(blob.size/1024)}KB)`);
      saved++;
    } catch(e) {
      console.log(`[${i+1}/${ALBUMS.length}] ❌ ${filename}: ${e.message}`);
      failed++;
    }

    await new Promise(r => setTimeout(r, 200));
  }

  console.log(`\nDone! Saved: ${saved}  Skipped: ${skipped}  Failed: ${failed}`);
})();

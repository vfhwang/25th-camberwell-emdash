// Google Photos Cover Image Downloader
//
// HOW TO USE:
// 1. Open the file scripts/albums-export.json, select all, copy
// 2. Replace PASTE_JSON_HERE below with the copied content
// 3. Make sure you're on https://photos.google.com (logged in)
// 4. Open DevTools (Cmd+Option+J) and paste this script into the Console
// 5. A folder picker will open — navigate to your project's public/images/albums/ folder and select it
// 6. Images will be written directly into that folder

(async () => {
  // ---- PASTE YOUR albums-export.json content here ----
  const albums = [
    {
      "title": "Scouts - Weekly Meetings",
      "href": "https://photos.google.com/share/AF1QipNdzC2KiTXHoHa3PNRhhFF4cMKEaLNuIlLQtqIFQkixYBm9n7KlBFvOuZ5zYw9l3Q?key=V0U4SVoxQktZNE5LVWRrRDhiVE5CM1pXcFhMendR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMzy3Ss4P8mACEyyqgtHC3JmaSmDx1zIENfcbryD-B5-zrqk414k1u3=s24-p-k-rw-no"
    },
    {
      "title": "Christmas Camp ‘25",
      "href": "https://photos.google.com/share/AF1QipODJ1_PwmXrQGXPIDqKGeEgBHzJgqifzGzN5Ga202lJmWV3fBNmI1ABZiI4gRAFng?key=VHN0U0dSWEJuWXE2dG5fMDNwQm9uVVg3RGhGMEpB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczP0O1KW0KYiZ4c4gZY1VyZJQRuwrkjiLkn1p-L-zeYjiClp5ZanWokJ=s176-p-k-no?authuser=0"
    },
    {
      "title": "Investiture 2025",
      "href": "https://photos.google.com/share/AF1QipMAkQ_ETlNcf96hgZ2FbGv2_3oOzQCrbG49xdvkVm0cmzgAwCLGu3XXAWJ2cjvU4g?key=M0MzMjN3cWdKR2MwMUNGVFJtNlJUbTJIUDNZbVNR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMMJoQEwhg-fjyVJOkYB-0Rj5oQpAMAWFiU7wdh6Bry4ppyQfXYQY5J=s176-p-k-no?authuser=0"
    },
    {
      "title": "Denmark Hill Volunteering 2025",
      "href": "https://photos.google.com/share/AF1QipN2Kt6M0tXnjyp5wuYELb9NZQ-4GUbtTlyWxvIXBeSyEvIYjDsj3rRomhIYJPjFrw?key=Y2JqbWtsaUZaUk9UeWRsVG9DRDkyR2lYWmRNRUN3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNj2640geWWEc5oH6yLzWwjoc2ESMZMUSk6uT36DYQX9FPMz7Qh9K9B=s176-p-k-no?authuser=0"
    },
    {
      "title": "Torchlight '25",
      "href": "https://photos.google.com/share/AF1QipMgxGh3pGmbtScXnCV05r02EjkT51SBnERfTMyFLAC8RK6S1lryBS5ihfSaqlP2-A?key=cjlQc1ZFY0VBYnM5LVFtaG1iWVZ0ZTV0SjZFT1ZR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMGDJ4iaEPw5RTAAyCIhoryh_XP-NTwQHcpiYyGi85BCNHqqm1SVQJ1=s176-p-k-no?authuser=0"
    },
    {
      "title": "Scouts PLs Weekend - September 2025",
      "href": "https://photos.google.com/share/AF1QipPKREbCjclf4j4LMs5Alg9G8-7WGVmA05QtphubIElHktGbJ-b2zYqRHuw9aeSsIQ?key=UWNhNVc0aTdFTUM4bExQZEgwUEhiNzI0Q1dEVDdB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczO_v6YBMDTyn-tLVNTMDCf9Rmu0ku1blvAjwE642seU5cnJVWCtm50a=s176-p-k-no?authuser=0"
    },
    {
      "title": "The Sheet 2025 - Scouts Summer Camp",
      "href": "https://photos.google.com/share/AF1QipMHiQQLiw63SUVI5Hxoq2I7sWKwPH7P7349gJlKGoKgUq_e7pNvjKQuvhJXxB4YzA?key=TlM2ZFNiUml3STRGUlg4MWExQXA3cUZvR0piQ2VB",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMTBhePhFq735o_3A8p83OTAbmCLJQL1UUbJRBN-josGWL1es6GzA4Y=s176-p-k-no?authuser=0"
    },
    {
      "title": "Broadstone Warren Camp - June 2025",
      "href": "https://photos.google.com/share/AF1QipNa8GkKVIov8PXjKo8fj72DGBx61JQ8Df0II7Nu9u3VGXkjyAX8El42eZROMR52UA?key=RThpQkV4d1pRdFRtRElWRHdfMTJvbFl1OW5sQ0NR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNRmDKT7KJ1DlsreqJRcizLgBFC654RVUX8WQOBzIk1mimaAO8Y265f=s176-p-k-no?authuser=0"
    },
    {
      "title": "SCUB Camp 2025",
      "href": "https://photos.google.com/share/AF1QipP3hRlS-zNrpoRcLqwWsoKuM3b877h_Px_tRkRk_NSwRIaqLtBAyhrsCBrYHZtV2g?key=Vlh6U3kwYWxKVW1iQTctdWoxd2VwVTRuODltQXd3",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczPUZ_MSM3aL9HfVg5snIYx7431D32CEADhGv75HcqaDptAOndCyw81j=s176-p-k-no?authuser=0"
    },
    {
      "title": "Winter Camp 2025",
      "href": "https://photos.google.com/share/AF1QipMb4Twz3hx2MF2AucNFy_2cENb92gslugKlrBex480qqh-b97rEQZopFYHbDwODzg?key=RkhBM0t1YjVJaUtOVklUVWZCYzhPTVFSQ0cxS0tR",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczNzcOOtkkIur3EMwUIl3GGJPGutlRjbFAtNszqQxTPPv58c40-ISkCT=s176-p-k-no?authuser=0"
    },
    {
      "title": "Christmas Camp 2024 - Margate",
      "href": "https://photos.google.com/share/AF1QipMlBdKs4H_rJF_O-3BdHl2_ymS8IH8vxJ04eOypENFBLH-uafGPLynikoRWY2lWxw?key=aFF6OW9Fa3Q4dnJJd2JPRmNkNVUyRGliMmVWb3ln",
      "coverUrl": "https://photos.fife.usercontent.google.com/pw/AP1GczMLgfpp2Gfqxn3qV6l59GlP07GtWegsSB9aTirMHfB6GPqJ6fUEGZvz=s176-p-k-no?authuser=0"
    }
  ];
  // ----------------------------------------------------

  function slugify(title) {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  let dirHandle;
  try {
    dirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
  } catch (e) {
    console.error('Folder picker cancelled or not supported:', e.message);
    return;
  }
  console.log('Writing to folder: ' + dirHandle.name);

  let ok = 0, fail = 0;

  for (const album of albums) {
    if (!album.coverUrl) { fail++; continue; }

    const slug = slugify(album.title);
    const url = album.coverUrl.replace(/=[^=]+$/, '=w800');

    try {
      const res = await fetch(url, { credentials: 'include' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const blob = await res.blob();
      const ext = blob.type === 'image/png' ? 'png' : 'jpg';
      const filename = slug + '.' + ext;

      const fileHandle = await dirHandle.getFileHandle(filename, { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(blob);
      await writable.close();

      ok++;
      if (ok % 10 === 0) console.log('  ' + ok + '/' + albums.length + ' saved...');
    } catch (e) {
      console.warn('  x ' + album.title + ': ' + e.message);
      fail++;
    }
  }

  console.log('\nDone - ' + ok + ' saved, ' + fail + ' failed');
})();

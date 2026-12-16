Pooja weds Guruprasad – Wedding Invitation (v2)

Deploy on Vercel:
1. vercel.com > Add New > Project.
2. Drag this folder onto the page (or push it to GitHub and import it).
3. Framework preset: "Other". No build command. Click Deploy.
hiii
Adding the song later:
- Put the song file in this folder named song.mp3. The music button appears by itself and the song starts when a guest opens the scroll.

Adding photos later:
- Put photos in the photos folder (1.jpg, 2.jpg, ...).
- In index.html, find  const PHOTOS=[];  and change it to
  const PHOTOS=['photos/1.jpg','photos/2.jpg','photos/3.jpg'];

RSVP to one number:
- In index.html, set  const RSVP_PHONE='';  to the family's WhatsApp number with country code, e.g. '919876543210'.

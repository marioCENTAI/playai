// The Movies section reads everything from this file. The newest series goes first.
//
// {
//   id: 'my-series',                      short name for links: letters, numbers and dashes
//   title: 'My Series',
//   about: 'One or two sentences.',
//   episodes: [
//     { title: 'Pilot', about: 'One sentence.', length: '3 min',
//       youtube: 'dQw4w9WgXcQ',           the part after v= in the YouTube address
//       date: '2027-01-15',               the day it comes out
//       picture: '/movies/my-series-1.jpg' }   optional, 16:9; YouTube's picture is used without it
//   ]
// }
//
// An episode with no youtube value, or with a later date, shows as coming soon.
// Use `file: '/movies/x.mp4'` instead of `youtube` to play a video from this site.
window.PLAYAI_SERIES = [];

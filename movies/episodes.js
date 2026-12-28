// The Movies section reads everything from this file. The newest series goes first.
//
// {
//   id: 'my-series',                      short name for links: letters, numbers and dashes
//   title: 'My Series',
//   about: 'One or two sentences.',
//   continues: true,                      more episodes are being made
//   episodes: [
//     { title: 'Pilot', about: 'One sentence.', length: '3 min',
//       youtube: 'dQw4w9WgXcQ',           the part after v= in the YouTube address
//       date: '2027-01-15',               the day it comes out
//       picture: '/movies/my-series-1.jpg' }   optional, 16:9; YouTube's picture is used without it
//   ]
// }
//
// An episode with no youtube value, or with a later date, shows as coming soon.
// `file: '/movies/x.mp4'` is a copy on this site. It plays when there is no youtube value or YouTube fails,
// with `subtitles: '/movies/x.en.vtt'`. `credit` is a line shown under the episode.
window.PLAYAI_SERIES = [
  {
    id: 'the-singulars',
    title: 'The Singulars: The Last Choice',
    about: 'Seven strangers have seven nights to decide whether AI goes on. The only witness is the machine they are about to say yes to.',
    continues: true,
    episodes: [
      {
        title: 'The Witness',
        about: 'On Christmas Eve 2026, a robot from the year 2100 arrives in the rain to be put on trial. If he wins, he was never built.',
        length: '4 min',
        youtube: 'Jjn5zs1aihI',
        file: '/movies/the-singulars/1-the-witness.mp4',
        subtitles: '/movies/the-singulars/1-the-witness.en.vtt',
        picture: '/movies/the-singulars/1-the-witness.jpg',
        credit: 'Voices made with Kyutai Pocket TTS (CC BY 4.0).'
      }
    ]
  }
];

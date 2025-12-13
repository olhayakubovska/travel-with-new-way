// import { CollectionConfig } from 'payload/types'

// export const Media: CollectionConfig = {
//   slug: 'media',
//   admin: {
//     group: 'Media',
//   },
//   access: {
//     read: () => true,
//   },
//   upload: {
//     staticDir: 'media',
//     imageSizes: [
//       {
//         name: 'thumbnail',
//         width: 400,
//         height: 300,
//         position: 'centre',
//       },
//       {
//         name: 'card',
//         width: 800,
//         height: 600,
//         position: 'centre',
//       },
//       {
//         name: 'hero',
//         width: 1920,
//         height: 1080,
//         position: 'centre',
//       },
//     ],
//     adminThumbnail: 'thumbnail',
//     mimeTypes: ['image/*', 'video/*'],
//   },
//   fields: [
//     {
//       name: 'alt',
//       type: 'text',
//       required: true,
//       localized: true,
//     },
//     {
//       name: 'caption',
//       type: 'text',
//       localized: true,
//     },
//   ],
// }

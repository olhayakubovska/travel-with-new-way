// import { CollectionConfig } from 'payload/types'

// export const Destinations: CollectionConfig = {
//   slug: 'destinations',
//   admin: {
//     useAsTitle: 'name',
//     group: 'Taxonomy',
//   },
//   access: {
//     read: () => true,
//   },
//   fields: [
//     {
//       name: 'name',
//       type: 'text',
//       required: true,
//       localized: true,
//     },
//     {
//       name: 'slug',
//       type: 'text',
//       required: true,
//       unique: true,
//     },
//     {
//       name: 'country',
//       type: 'text',
//       required: true,
//       localized: true,
//     },
//     {
//       name: 'region',
//       type: 'text',
//       localized: true,
//     },
//     {
//       name: 'description',
//       type: 'richText',
//       localized: true,
//     },
//     {
//       name: 'image',
//       type: 'upload',
//       relationTo: 'media',
//     },
//     {
//       name: 'coordinates',
//       type: 'group',
//       fields: [
//         {
//           name: 'latitude',
//           type: 'number',
//         },
//         {
//           name: 'longitude',
//           type: 'number',
//         },
//       ],
//     },
//   ],
// }

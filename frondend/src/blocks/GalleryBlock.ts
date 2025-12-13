// import { Block } from 'payload/types'

// export const GalleryBlock: Block = {
//   slug: 'gallery',
//   labels: {
//     singular: 'Gallery',
//     plural: 'Galleries',
//   },
//   fields: [
//     {
//       name: 'title',
//       type: 'text',
//       localized: true,
//     },
//     {
//       name: 'images',
//       type: 'array',
//       required: true,
//       minRows: 1,
//       fields: [
//         {
//           name: 'image',
//           type: 'upload',
//           relationTo: 'media',
//           required: true,
//         },
//         {
//           name: 'caption',
//           type: 'text',
//           localized: true,
//         },
//       ],
//     },
//     {
//       name: 'columns',
//       type: 'select',
//       defaultValue: '3',
//       options: [
//         { label: '2 Columns', value: '2' },
//         { label: '3 Columns', value: '3' },
//         { label: '4 Columns', value: '4' },
//       ],
//     },
//   ],
// }

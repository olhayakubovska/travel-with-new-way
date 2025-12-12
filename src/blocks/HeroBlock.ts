// import { Block } from 'payload/types'

// export const HeroBlock: Block = {
//   slug: 'hero',
//   labels: {
//     singular: 'Hero Section',
//     plural: 'Hero Sections',
//   },
//   fields: [
//     {
//       name: 'type',
//       type: 'select',
//       required: true,
//       defaultValue: 'slider',
//       options: [
//         { label: 'Slider', value: 'slider' },
//         { label: 'Single Image', value: 'single' },
//         { label: 'Video', value: 'video' },
//       ],
//     },
//     {
//       name: 'slides',
//       type: 'array',
//       minRows: 1,
//       admin: {
//         condition: (data, siblingData) => siblingData?.type === 'slider',
//       },
//       fields: [
//         {
//           name: 'image',
//           type: 'upload',
//           relationTo: 'media',
//           required: true,
//         },
//         {
//           name: 'title',
//           type: 'text',
//           required: true,
//           localized: true,
//         },
//         {
//           name: 'subtitle',
//           type: 'text',
//           localized: true,
//         },
//         {
//           name: 'cta',
//           type: 'group',
//           fields: [
//             {
//               name: 'label',
//               type: 'text',
//               localized: true,
//             },
//             {
//               name: 'url',
//               type: 'text',
//             },
//           ],
//         },
//       ],
//     },
//     {
//       name: 'singleImage',
//       type: 'upload',
//       relationTo: 'media',
//       admin: {
//         condition: (data, siblingData) => siblingData?.type === 'single',
//       },
//     },
//     {
//       name: 'video',
//       type: 'upload',
//       relationTo: 'media',
//       admin: {
//         condition: (data, siblingData) => siblingData?.type === 'video',
//       },
//     },
//     {
//       name: 'overlay',
//       type: 'checkbox',
//       defaultValue: true,
//     },
//     {
//       name: 'height',
//       type: 'select',
//       defaultValue: 'full',
//       options: [
//         { label: 'Full Screen', value: 'full' },
//         { label: 'Large', value: 'large' },
//         { label: 'Medium', value: 'medium' },
//       ],
//     },
//   ],
// }

// import { Block } from 'payload/types'

// export const CTABlock: Block = {
//   slug: 'cta',
//   labels: {
//     singular: 'Call to Action',
//     plural: 'Call to Actions',
//   },
//   fields: [
//     {
//       name: 'title',
//       type: 'text',
//       required: true,
//       localized: true,
//     },
//     {
//       name: 'description',
//       type: 'textarea',
//       localized: true,
//     },
//     {
//       name: 'buttons',
//       type: 'array',
//       minRows: 1,
//       maxRows: 2,
//       fields: [
//         {
//           name: 'label',
//           type: 'text',
//           required: true,
//           localized: true,
//         },
//         {
//           name: 'url',
//           type: 'text',
//           required: true,
//         },
//         {
//           name: 'style',
//           type: 'select',
//           defaultValue: 'primary',
//           options: [
//             { label: 'Primary', value: 'primary' },
//             { label: 'Secondary', value: 'secondary' },
//             { label: 'Outline', value: 'outline' },
//           ],
//         },
//       ],
//     },
//     {
//       name: 'backgroundImage',
//       type: 'upload',
//       relationTo: 'media',
//     },
//   ],
// }
